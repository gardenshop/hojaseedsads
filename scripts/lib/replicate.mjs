// Minimal Replicate REST client — deliberately dependency-free.
// Docs: https://replicate.com/docs/reference/http
//
// NOTE ON INPUT SCHEMA: Replicate model input fields can change without
// notice. Before running a real generation, confirm the current input
// field names for wan-video/wan-2.2-5b-fast at:
//   https://replicate.com/wan-video/wan-2.2-5b-fast/api
// and adjust buildShotInput() in generate-replicate-shot.mjs if needed.

import {writeFile, mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';

const API_BASE = 'https://api.replicate.com/v1';
export const MODEL_OWNER = 'wan-video';
export const MODEL_NAME = 'wan-2.2-5b-fast';

export function getToken() {
  const token = process.env.REPLICATE_API_TOKEN;
  if (!token) {
    throw new Error(
      'REPLICATE_API_TOKEN is not set. Add it to .env.local (see .env.example) ' +
        'or export it in your shell before running this script.'
    );
  }
  return token;
}

/**
 * Create a prediction against ANY model's latest version
 * (no version id required — Replicate resolves "latest" for us).
 */
export async function createPredictionForModel(owner, name, input, {token = getToken()} = {}) {
  const res = await fetch(`${API_BASE}/models/${owner}/${name}/predictions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Prefer: 'wait=1', // ask Replicate to hold the connection briefly; we still poll below
    },
    body: JSON.stringify({input}),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Replicate createPrediction failed: ${res.status} ${res.statusText}\n${text}`);
  }

  return res.json();
}

/** Convenience wrapper for the default model (wan-2.2-5b-fast) used elsewhere in this repo. */
export async function createPrediction(input, opts = {}) {
  return createPredictionForModel(MODEL_OWNER, MODEL_NAME, input, opts);
}

/**
 * Poll a prediction until it reaches a terminal state.
 */
export async function waitForPrediction(prediction, {token = getToken(), intervalMs = 3000, timeoutMs = 10 * 60 * 1000} = {}) {
  const start = Date.now();
  let current = prediction;

  while (current.status === 'starting' || current.status === 'processing') {
    if (Date.now() - start > timeoutMs) {
      throw new Error(`Timed out waiting for prediction ${current.id} (last status: ${current.status})`);
    }
    await sleep(intervalMs);

    const res = await fetch(`${API_BASE}/predictions/${current.id}`, {
      headers: {Authorization: `Bearer ${token}`},
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Replicate poll failed: ${res.status} ${res.statusText}\n${text}`);
    }
    current = await res.json();
    console.log(`  [replicate] prediction ${current.id}: ${current.status}`);
  }

  if (current.status !== 'succeeded') {
    throw new Error(
      `Prediction ${current.id} ended with status "${current.status}": ${JSON.stringify(current.error ?? current.logs ?? '')}`
    );
  }

  return current;
}

/** Extract the first output URL, however the model shapes its `output`. */
export function firstOutputUrl(prediction) {
  const {output} = prediction;
  if (typeof output === 'string') return output;
  if (Array.isArray(output) && output.length > 0) return output[0];
  if (output && typeof output === 'object' && typeof output.video === 'string') return output.video;
  throw new Error(`Could not find an output URL on prediction ${prediction.id}: ${JSON.stringify(output)}`);
}

export async function downloadToFile(url, destPath) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Download failed: ${res.status} ${res.statusText} (${url})`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  await mkdir(dirname(destPath), {recursive: true});
  await writeFile(destPath, buffer);
  return destPath;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
