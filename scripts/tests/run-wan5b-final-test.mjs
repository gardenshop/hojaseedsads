#!/usr/bin/env node
// Final authorized validation test for wan-video/wan-2.2-5b-fast.
// See docs/VIDEO_MODEL_TESTS.md for the live-verified schema/pricing this
// script's parameters are based on, and for the comparison against Test B
// (scripts/tests/run-hailuo02fast-test.mjs).
//
// Exactly one paid request. Do not re-run automatically.

import {writeFile, mkdir} from 'node:fs/promises';
import {resolve, basename} from 'node:path';
import {randomInt} from 'node:crypto';
import {loadEnv, projectRoot} from '../lib/env.mjs';
import {resolveImageInput} from '../lib/image.mjs';
import {
  createPredictionForModel,
  waitForPrediction,
  firstOutputUrl,
  downloadToFile,
  getToken,
} from '../lib/replicate.mjs';
import {getVideoInfo, extractReviewFrames} from '../lib/media.mjs';

loadEnv();

const MODEL_OWNER = 'wan-video';
const MODEL_NAME = 'wan-2.2-5b-fast';
const SOURCE_IMAGE = 'input/source-images/shot-01-rooftop-garden.png';
const OUTPUT_FILENAME = 'test-wan5b-720p-121f-16fps-v01.mp4';
const REVIEW_ID = 'wan5b-final';
const REVIEW_FRACTIONS = [0.1, 0.3, 0.5, 0.7, 0.9];

const PROMPT = `Animate this exact rooftop winter kitchen garden as real natural video footage.

Preserve the garden structure and all recognizable plants, pots, vegetables, flowers, brick walls, trellis, soil, and rooftop surroundings.

The scene must have visible but realistic natural motion.

Do not make it look like a still photograph with only a digital zoom.

Required motion:

- several flower stems move independently in a very light natural breeze
- flower petals move gently
- thin coriander and herb leaves flutter slightly
- pea vines and small pea leaves move softly
- chilli leaves move independently and naturally
- bell pepper leaves move gently
- small lettuce leaves show limited natural movement
- Swiss chard leaves move slightly

Heavy plants remain stable:

- cabbage
- cauliflower
- broccoli
- pots
- soil
- walls
- planters

Use a real-camera movement: slow forward dolly with slight left-to-right parallax.

Foreground objects should shift slightly faster than background objects to create real depth.

Do not animate the entire image as one flat surface.

Natural Pakistani rooftop garden.
Natural winter daylight.
Realistic plant physics.
Realistic camera footage.

Do not create plant growth.
Do not morph vegetables.
Do not add or remove crops.
Do not rearrange pots.
Do not create strong wind.
Do not create synchronized leaf movement.
Do not make vegetables wobble.
Do not create time-lapse.
Do not create artificial zoom-only movement.
No obvious AI appearance.`;

async function main() {
  const token = getToken();
  const imageInput = await resolveImageInput(SOURCE_IMAGE);
  const seed = randomInt(0, 2 ** 31 - 1); // random, deliberately NOT the previous 424242

  const input = {
    prompt: PROMPT,
    image: imageInput,
    resolution: '720p',
    aspect_ratio: '9:16',
    num_frames: 121,
    frames_per_second: 16,
    go_fast: false, // live schema accepts this field; using higher-quality path for the final test
    seed,
  };

  console.log('=== TEST A: wan-video/wan-2.2-5b-fast (final authorized test) ===');
  console.log(`model: ${MODEL_OWNER}/${MODEL_NAME}`);
  console.log(`resolution: ${input.resolution}`);
  console.log(`aspect_ratio: ${input.aspect_ratio}`);
  console.log(`num_frames: ${input.num_frames} (~${(input.num_frames / input.frames_per_second).toFixed(2)}s @ ${input.frames_per_second}fps)`);
  console.log(`go_fast: ${input.go_fast}`);
  console.log(`seed: ${seed} (random, recorded for reproducibility)`);
  console.log(`source image: ${SOURCE_IMAGE}`);
  console.log(`output filename: ${OUTPUT_FILENAME}`);
  console.log(`request type: POST /v1/models/${MODEL_OWNER}/${MODEL_NAME}/predictions (image-to-video, 1 request)`);

  const startedAt = Date.now();
  const prediction = await createPredictionForModel(MODEL_OWNER, MODEL_NAME, input, {token});
  const finished = await waitForPrediction(prediction, {token});
  const wallClockMs = Date.now() - startedAt;

  const url = firstOutputUrl(finished);
  const destPath = resolve(projectRoot, 'generated', 'raw-clips', OUTPUT_FILENAME);
  await downloadToFile(url, destPath);
  console.log(`[wan5b-test] saved: ${destPath}`);

  const videoInfo = await getVideoInfo(destPath);
  console.log(
    `[wan5b-test] validated: ${videoInfo.width}x${videoInfo.height}, ${videoInfo.durationSec.toFixed(2)}s, ${videoInfo.fps.toFixed(2)}fps, ${videoInfo.sizeBytes} bytes`
  );
  console.log(`[wan5b-test] wall-clock generation time: ${(wallClockMs / 1000).toFixed(1)}s`);

  const reviewDir = resolve(projectRoot, 'generated', 'review', REVIEW_ID);
  const reviewFrames = await extractReviewFrames(destPath, videoInfo.durationSec, reviewDir, REVIEW_FRACTIONS);
  console.log(`[wan5b-test] review frames: ${reviewFrames.length} saved to ${reviewDir}`);

  const metadataPath = resolve(projectRoot, 'generated', 'metadata', `${basename(OUTPUT_FILENAME, '.mp4')}.json`);
  const metadata = {
    model: `${MODEL_OWNER}/${MODEL_NAME}`,
    generatedAt: new Date().toISOString(),
    sourceImageFilename: SOURCE_IMAGE,
    promptId: 'test-a-wan5b-final',
    inputParams: {...input, image: '(base64 data URI omitted from metadata)'},
    replicatePredictionId: finished.id,
    status: finished.status,
    outputFilename: OUTPUT_FILENAME,
    seed,
    wallClockMs,
    videoInfo,
    billing: {
      note: 'Per-output-video, tiered by resolution. See docs/VIDEO_MODEL_TESTS.md.',
      expectedPricePerVideo: '$0.025 (720p tier, per live pricing verified 2026-08-20)',
      predictionMetrics: finished.metrics ?? null,
    },
    reviewFrames: reviewFrames.map((p) => p.replace(projectRoot + '\\', '').replace(/\\/g, '/')),
  };
  await mkdir(resolve(projectRoot, 'generated', 'metadata'), {recursive: true});
  await writeFile(metadataPath, JSON.stringify(metadata, null, 2));
  console.log(`[wan5b-test] metadata saved: ${metadataPath}`);
  console.log(`[wan5b-test] prediction id: ${finished.id}`);
}

main().catch((err) => {
  console.error('[wan5b-test] failed:', err.message);
  process.exit(1);
});
