#!/usr/bin/env node
// Generate ONE image-to-video clip with Replicate's wan-video/wan-2.2-5b-fast.
//
// Usage:
//   node scripts/generate-replicate-shot.mjs \
//     --image reference/establishing-garden.jpg \
//     --prompt "slow camera push over a lush winter kitchen garden, natural light" \
//     --aspect 9:16 \
//     --resolution 720p \
//     --out establishing-garden.mp4
//
// Output is saved to generated/raw-clips/<outputFilename>.
// Metadata (prediction id, params, status, seed) is saved to
// generated/metadata/<outputFilename-without-ext>.json.
// Three review frames (20/50/80%) are saved to generated/review/<shot-id>/.
//
// This script does one shot only — see generate-all-shots.mjs to run a manifest.

import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {resolve, extname, basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadEnv, projectRoot} from './lib/env.mjs';
import {
  createPrediction,
  waitForPrediction,
  firstOutputUrl,
  downloadToFile,
  getToken,
  MODEL_OWNER,
  MODEL_NAME,
} from './lib/replicate.mjs';
import {getVideoInfo, extractReviewFrames} from './lib/media.mjs';

loadEnv();

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const value = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : 'true';
      args[key] = value;
      if (value !== 'true') i += 1;
    }
  }
  return args;
}

/** Turn a local image path into a data: URI, or pass an http(s) URL through untouched. */
async function resolveImageInput(imagePath) {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;

  const absPath = resolve(projectRoot, imagePath);
  const ext = extname(absPath).toLowerCase();
  const mime = MIME_BY_EXT[ext];
  if (!mime) {
    throw new Error(`Unsupported image type "${ext}" for ${imagePath}. Use jpg, png, or webp.`);
  }
  const buffer = await readFile(absPath);
  return `data:${mime};base64,${buffer.toString('base64')}`;
}

/**
 * Build the Replicate input payload.
 * Field names verified live against the model's OpenAPI schema on 2026-08-20:
 * GET https://api.replicate.com/v1/models/wan-video/wan-2.2-5b-fast
 * -> latest_version.openapi_schema.components.schemas.Input
 *
 * Known fields: prompt (required), image, go_fast, num_frames (81-121,
 * default 121), resolution ("480p"|"720p", default "720p"), aspect_ratio
 * ("16:9"|"9:16", default "16:9"), sample_shift, frames_per_second (5-30,
 * default 24), disable_safety_checker, seed.
 */
function buildShotInput({imageInput, prompt, aspectRatio, resolution, numFrames, framesPerSecond, seed}) {
  const input = {
    prompt,
    image: imageInput,
    aspect_ratio: aspectRatio,
    resolution,
    num_frames: numFrames,
    frames_per_second: framesPerSecond,
    go_fast: true,
  };
  if (seed !== undefined && seed !== null) {
    input.seed = seed;
  }
  return input;
}

export async function generateShot({
  image,
  prompt,
  aspectRatio = '9:16',
  resolution = '720p',
  numFrames = 97, // 97 frames / 24fps ≈ 4.04s — shortest duration in the 4-5s target range
  framesPerSecond = 24,
  seed,
  outputFilename,
  shotId,
}) {
  if (!image) throw new Error('generateShot: "image" is required');
  if (!prompt) throw new Error('generateShot: "prompt" is required');
  if (!outputFilename) throw new Error('generateShot: "outputFilename" is required');

  const token = getToken();
  const imageInput = await resolveImageInput(image);
  const input = buildShotInput({
    imageInput,
    prompt,
    aspectRatio,
    resolution,
    numFrames,
    framesPerSecond,
    seed,
  });

  // Safe pre-flight summary — never logs the token or the raw base64 image data.
  console.log('[generate-shot] request summary:');
  console.log(`  model: ${MODEL_OWNER}/${MODEL_NAME}`);
  console.log(`  resolution: ${resolution}`);
  console.log(`  aspect_ratio: ${aspectRatio}`);
  console.log(`  num_frames: ${numFrames}`);
  console.log(`  frames_per_second: ${framesPerSecond}`);
  console.log(`  seed: ${seed ?? '(random — not fixed)'}`);
  console.log(`  source image: ${image}`);
  console.log(`  output filename: ${outputFilename}`);
  console.log(`  request type: POST /v1/models/${MODEL_OWNER}/${MODEL_NAME}/predictions (image-to-video)`);

  const prediction = await createPrediction(input, {token});
  const finished = await waitForPrediction(prediction, {token});
  const url = firstOutputUrl(finished);

  const destPath = resolve(projectRoot, 'generated', 'raw-clips', outputFilename);
  await downloadToFile(url, destPath);
  console.log(`[generate-shot] saved: ${destPath}`);

  // Validate the download.
  const videoInfo = await getVideoInfo(destPath);
  console.log(
    `[generate-shot] validated: ${videoInfo.width}x${videoInfo.height}, ${videoInfo.durationSec.toFixed(2)}s, ${videoInfo.fps.toFixed(2)}fps, ${videoInfo.sizeBytes} bytes`
  );

  // Review frames.
  const reviewId = shotId ?? basename(outputFilename, extname(outputFilename));
  const reviewDir = resolve(projectRoot, 'generated', 'review', reviewId);
  const reviewFrames = await extractReviewFrames(destPath, videoInfo.durationSec, reviewDir);
  console.log(`[generate-shot] review frames: ${reviewFrames.length} saved to ${reviewDir}`);

  // Metadata (never includes the API token).
  const metadataPath = resolve(
    projectRoot,
    'generated',
    'metadata',
    `${basename(outputFilename, extname(outputFilename))}.json`
  );
  const metadata = {
    model: `${MODEL_OWNER}/${MODEL_NAME}`,
    generatedAt: new Date().toISOString(),
    sourceImageFilename: image,
    promptId: reviewId,
    resolution,
    aspectRatio,
    inputParams: input,
    replicatePredictionId: finished.id,
    status: finished.status,
    outputFilename,
    seed: input.seed ?? null, // null means we left it random; Replicate doesn't echo the resolved seed back
    videoInfo,
    reviewFrames: reviewFrames.map((p) => p.replace(projectRoot + '\\', '').replace(/\\/g, '/')),
  };
  await mkdir(resolve(projectRoot, 'generated', 'metadata'), {recursive: true});
  await writeFile(metadataPath, JSON.stringify(metadata, null, 2));
  console.log(`[generate-shot] metadata saved: ${metadataPath}`);

  return {destPath, metadataPath, videoInfo, prediction: finished, reviewFrames};
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.image || !args.prompt || !args.out) {
    console.error(
      'Usage: node scripts/generate-replicate-shot.mjs --image <path|url> --prompt "<text>" --out <filename.mp4> ' +
        '[--aspect 9:16] [--resolution 720p] [--frames 97] [--fps 24] [--seed 12345] [--shot-id shot-01-...]'
    );
    process.exit(1);
  }

  await generateShot({
    image: args.image,
    prompt: args.prompt,
    aspectRatio: args.aspect ?? '9:16',
    resolution: args.resolution ?? '720p',
    numFrames: args.frames ? Number(args.frames) : undefined,
    framesPerSecond: args.fps ? Number(args.fps) : undefined,
    seed: args.seed ? Number(args.seed) : undefined,
    outputFilename: args.out,
    shotId: args['shot-id'],
  });
}

// Only run when invoked directly (not when imported by generate-all-shots.mjs)
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error('[generate-shot] failed:', err.message);
    process.exit(1);
  });
}
