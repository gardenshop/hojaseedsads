#!/usr/bin/env node
// Download a Replicate output URL to generated/raw-clips/ with a predictable name.
// Useful for re-downloading a clip from a prediction you already ran (e.g. from
// the Replicate dashboard) without generating it again.
//
// Usage:
//   node scripts/download-replicate-output.mjs <url> <outputFilename>

import {resolve} from 'node:path';
import {loadEnv, projectRoot} from './lib/env.mjs';
import {downloadToFile} from './lib/replicate.mjs';

loadEnv();

async function main() {
  const [url, outputFilename] = process.argv.slice(2);
  if (!url || !outputFilename) {
    console.error('Usage: node scripts/download-replicate-output.mjs <url> <outputFilename>');
    process.exit(1);
  }

  const destPath = resolve(projectRoot, 'generated', 'raw-clips', outputFilename);
  await downloadToFile(url, destPath);
  console.log(`[download] saved: ${destPath}`);
}

main().catch((err) => {
  console.error('[download] failed:', err.message);
  process.exit(1);
});
