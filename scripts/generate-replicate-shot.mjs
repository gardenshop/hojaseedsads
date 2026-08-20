#!/usr/bin/env node
// Generate ONE image-to-video clip with Replicate's wan-video/wan-2.2-5b-fast.
//
// Usage:
//   node scripts/generate-replicate-shot.mjs \
//     --image reference/establishing-garden.jpg \
//     --prompt "slow camera push over a lush winter kitchen garden, natural light" \
//     --aspect 9:16 \
//     --out establishing-garden.mp4
//
// Output is saved to generated/raw-clips/<outputFilename>.
// This script does one shot only — see generate-all-shots.mjs to run a manifest.

import {readFile} from 'node:fs/promises';
import {resolve, extname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadEnv, projectRoot} from './lib/env.mjs';
import {createPrediction, waitForPrediction, firstOutputUrl, downloadToFile, getToken} from './lib/replicate.mjs';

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
 *
 * NOTE: verify these field names against the live schema at
 * https://replicate.com/wan-video/wan-2.2-5b-fast/api before a real run —
 * Replicate model input fields can change between versions.
 */
function buildShotInput({imageInput, prompt, aspectRatio}) {
  return {
    image: imageInput,
    prompt,
    aspect_ratio: aspectRatio, // e.g. "9:16", "4:5", "1:1"
    go_fast: true,
  };
}

export async function generateShot({image, prompt, aspectRatio = '9:16', outputFilename}) {
  if (!image) throw new Error('generateShot: "image" is required');
  if (!prompt) throw new Error('generateShot: "prompt" is required');
  if (!outputFilename) throw new Error('generateShot: "outputFilename" is required');

  const token = getToken();
  const imageInput = await resolveImageInput(image);
  const input = buildShotInput({imageInput, prompt, aspectRatio});

  console.log(`[generate-shot] creating prediction for ${outputFilename} (aspect ${aspectRatio})`);
  const prediction = await createPrediction(input, {token});
  const finished = await waitForPrediction(prediction, {token});
  const url = firstOutputUrl(finished);

  const destPath = resolve(projectRoot, 'generated', 'raw-clips', outputFilename);
  await downloadToFile(url, destPath);
  console.log(`[generate-shot] saved: ${destPath}`);
  return destPath;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.image || !args.prompt || !args.out) {
    console.error(
      'Usage: node scripts/generate-replicate-shot.mjs --image <path|url> --prompt "<text>" --out <filename.mp4> [--aspect 9:16]'
    );
    process.exit(1);
  }

  await generateShot({
    image: args.image,
    prompt: args.prompt,
    aspectRatio: args.aspect ?? '9:16',
    outputFilename: args.out,
  });
}

// Only run when invoked directly (not when imported by generate-all-shots.mjs)
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error('[generate-shot] failed:', err.message);
    process.exit(1);
  });
}
