#!/usr/bin/env node
// Resume-and-finish an ALREADY-CREATED prediction for Test B
// (minimax/hailuo-02-fast). Used when the create-prediction request itself
// hit a client-side error (e.g. 504 Gateway Timeout on our end) but the
// prediction was actually created server-side — confirmed via
// GET /v1/predictions before running this, to avoid a duplicate paid
// request. Does not create a new prediction.

import {writeFile, mkdir} from 'node:fs/promises';
import {resolve, basename} from 'node:path';
import {loadEnv, projectRoot} from '../lib/env.mjs';
import {waitForPrediction, firstOutputUrl, downloadToFile, getToken} from '../lib/replicate.mjs';
import {getVideoInfo, extractReviewFrames} from '../lib/media.mjs';

loadEnv();

const PREDICTION_ID = process.argv[2];
if (!PREDICTION_ID) {
  console.error('Usage: node scripts/tests/resume-hailuo02fast-test.mjs <prediction-id>');
  process.exit(1);
}

const MODEL_OWNER = 'minimax';
const MODEL_NAME = 'hailuo-02-fast';
const SOURCE_IMAGE = 'input/source-images/shot-01-rooftop-garden.png';
const OUTPUT_FILENAME = 'test-hailuo02fast-512p-10s-v01.mp4';
const REVIEW_ID = 'hailuo02fast';
const REVIEW_FRACTIONS = [0.1, 0.3, 0.5, 0.7, 0.9];

async function main() {
  const token = getToken();

  console.log(`[hailuo-resume] resuming existing prediction ${PREDICTION_ID} (no new request created)`);
  const startedAt = Date.now();
  const finished = await waitForPrediction({id: PREDICTION_ID, status: 'processing'}, {token});
  const wallClockMs = Date.now() - startedAt;

  const url = firstOutputUrl(finished);
  const destPath = resolve(projectRoot, 'generated', 'raw-clips', OUTPUT_FILENAME);
  await downloadToFile(url, destPath);
  console.log(`[hailuo-resume] saved: ${destPath}`);

  const videoInfo = await getVideoInfo(destPath);
  console.log(
    `[hailuo-resume] validated: ${videoInfo.width}x${videoInfo.height}, ${videoInfo.durationSec.toFixed(2)}s, ${videoInfo.fps.toFixed(2)}fps, ${videoInfo.sizeBytes} bytes`
  );

  const reviewDir = resolve(projectRoot, 'generated', 'review', REVIEW_ID);
  const reviewFrames = await extractReviewFrames(destPath, videoInfo.durationSec, reviewDir, REVIEW_FRACTIONS);
  console.log(`[hailuo-resume] review frames: ${reviewFrames.length} saved to ${reviewDir}`);

  const metadataPath = resolve(projectRoot, 'generated', 'metadata', `${basename(OUTPUT_FILENAME, '.mp4')}.json`);
  const metadata = {
    model: `${MODEL_OWNER}/${MODEL_NAME}`,
    generatedAt: new Date().toISOString(),
    sourceImageFilename: SOURCE_IMAGE,
    promptId: 'test-b-hailuo02fast',
    replicatePredictionId: finished.id,
    status: finished.status,
    outputFilename: OUTPUT_FILENAME,
    wallClockMsAfterResume: wallClockMs,
    note: 'The original create-prediction request returned a client-side 504 Gateway Timeout, but the prediction was actually created server-side. Confirmed via GET /v1/predictions before resuming, to avoid a duplicate paid request. This script only polled/downloaded an existing prediction.',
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
  console.log(`[hailuo-resume] metadata saved: ${metadataPath}`);
  console.log(`[hailuo-resume] prediction id: ${finished.id}`);
}

main().catch((err) => {
  console.error('[hailuo-resume] failed:', err.message);
  process.exit(1);
});
