#!/usr/bin/env node
// Quality comparison test for minimax/hailuo-02-fast.
// See docs/VIDEO_MODEL_TESTS.md for the live-verified schema/pricing this
// script's parameters are based on, and for the comparison against Test A
// (scripts/tests/run-wan5b-final-test.mjs).
//
// Exactly one paid request. Do not re-run automatically.
// Live schema (verified 2026-08-20): duration enum [6, 10], resolution
// enum ["512P"] only — 10s @ 512P is supported and priced at $0.15/video,
// at the task's $0.15 ceiling.

import {writeFile, mkdir} from 'node:fs/promises';
import {resolve, basename} from 'node:path';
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

const MODEL_OWNER = 'minimax';
const MODEL_NAME = 'hailuo-02-fast';
const SOURCE_IMAGE = 'input/source-images/shot-01-rooftop-garden.png';
const OUTPUT_FILENAME = 'test-hailuo02fast-512p-10s-v01.mp4';
const REVIEW_ID = 'hailuo02fast';
const REVIEW_FRACTIONS = [0.1, 0.3, 0.5, 0.7, 0.9];

const PROMPT = `Create a realistic 10-second video from this exact rooftop winter kitchen garden image.

Preserve the source composition, plants, vegetables, flowers, pots, trellis, soil, brick walls, and rooftop environment.

The scene must look like real camera footage taken in a successful Pakistani home winter garden.

Plants remain rooted and structurally stable.

Natural motion:

- flowers gently sway independently in a light breeze
- small petals move naturally
- coriander and fine herbs flutter softly
- pea vines move gently against their trellis
- chilli and pepper leaves move naturally
- lettuce and Swiss chard show subtle independent leaf movement
- larger cabbage, broccoli, and cauliflower plants move very little

Use realistic plant physics.

Add a slow professional camera movement through the garden: gentle forward push with subtle sideways movement and real foreground/background parallax.

The garden must feel alive but calm.

Do not create plant growth.
Do not create time-lapse.
Do not change crop species.
Do not add or remove plants.
Do not rearrange pots.
Do not enlarge vegetables.
Do not make vegetables float or wobble.
Do not create strong wind.
Do not synchronize all leaves.
Do not distort the rooftop.
No fantasy effects.
No obvious AI appearance.`;

async function main() {
  const token = getToken();
  const imageInput = await resolveImageInput(SOURCE_IMAGE);

  const input = {
    prompt: PROMPT,
    first_frame_image: imageInput,
    duration: 10,
    resolution: '512P',
    prompt_optimizer: true,
  };

  console.log('=== TEST B: minimax/hailuo-02-fast ===');
  console.log(`model: ${MODEL_OWNER}/${MODEL_NAME}`);
  console.log(`resolution: ${input.resolution}`);
  console.log(`duration: ${input.duration}s`);
  console.log(`prompt_optimizer: ${input.prompt_optimizer}`);
  console.log(`source image: ${SOURCE_IMAGE} (first_frame_image)`);
  console.log(`output filename: ${OUTPUT_FILENAME}`);
  console.log(`expected price: $0.15/video (512P, 10s tier, verified live 2026-08-20)`);
  console.log(`request type: POST /v1/models/${MODEL_OWNER}/${MODEL_NAME}/predictions (image-to-video, 1 request)`);

  const startedAt = Date.now();
  const prediction = await createPredictionForModel(MODEL_OWNER, MODEL_NAME, input, {token});
  const finished = await waitForPrediction(prediction, {token});
  const wallClockMs = Date.now() - startedAt;

  const url = firstOutputUrl(finished);
  const destPath = resolve(projectRoot, 'generated', 'raw-clips', OUTPUT_FILENAME);
  await downloadToFile(url, destPath);
  console.log(`[hailuo-test] saved: ${destPath}`);

  const videoInfo = await getVideoInfo(destPath);
  console.log(
    `[hailuo-test] validated: ${videoInfo.width}x${videoInfo.height}, ${videoInfo.durationSec.toFixed(2)}s, ${videoInfo.fps.toFixed(2)}fps, ${videoInfo.sizeBytes} bytes`
  );
  console.log(`[hailuo-test] wall-clock generation time: ${(wallClockMs / 1000).toFixed(1)}s`);

  const reviewDir = resolve(projectRoot, 'generated', 'review', REVIEW_ID);
  const reviewFrames = await extractReviewFrames(destPath, videoInfo.durationSec, reviewDir, REVIEW_FRACTIONS);
  console.log(`[hailuo-test] review frames: ${reviewFrames.length} saved to ${reviewDir}`);

  const metadataPath = resolve(projectRoot, 'generated', 'metadata', `${basename(OUTPUT_FILENAME, '.mp4')}.json`);
  const metadata = {
    model: `${MODEL_OWNER}/${MODEL_NAME}`,
    generatedAt: new Date().toISOString(),
    sourceImageFilename: SOURCE_IMAGE,
    promptId: 'test-b-hailuo02fast',
    inputParams: {...input, first_frame_image: '(base64 data URI omitted from metadata)'},
    replicatePredictionId: finished.id,
    status: finished.status,
    outputFilename: OUTPUT_FILENAME,
    wallClockMs,
    videoInfo,
    billing: {
      note: 'Per-output-video, tiered by duration (512P is the only resolution). See docs/VIDEO_MODEL_TESTS.md.',
      expectedPricePerVideo: '$0.15 (512P, 10s tier, per live pricing verified 2026-08-20)',
      predictionMetrics: finished.metrics ?? null,
    },
    reviewFrames: reviewFrames.map((p) => p.replace(projectRoot + '\\', '').replace(/\\/g, '/')),
  };
  await mkdir(resolve(projectRoot, 'generated', 'metadata'), {recursive: true});
  await writeFile(metadataPath, JSON.stringify(metadata, null, 2));
  console.log(`[hailuo-test] metadata saved: ${metadataPath}`);
  console.log(`[hailuo-test] prediction id: ${finished.id}`);
}

main().catch((err) => {
  console.error('[hailuo-test] failed:', err.message);
  process.exit(1);
});
