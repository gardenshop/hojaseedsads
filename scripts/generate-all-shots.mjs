#!/usr/bin/env node
// Loop through data/shots.json and generate every shot, one at a time.
// Sequential on purpose — simpler to reason about and gentler on rate limits.
//
// Usage:
//   node scripts/generate-all-shots.mjs
//   node scripts/generate-all-shots.mjs --only shot-01-establishing-garden

import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {loadEnv, projectRoot} from './lib/env.mjs';
import {generateShot} from './generate-replicate-shot.mjs';

loadEnv();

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

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const manifestPath = resolve(projectRoot, 'data', 'shots.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

  const shots = args.only ? manifest.shots.filter((s) => s.id === args.only) : manifest.shots;

  if (shots.length === 0) {
    console.error(`No shots matched. --only "${args.only}" not found in ${manifestPath}`);
    process.exit(1);
  }

  console.log(`[generate-all] running ${shots.length} shot(s) sequentially`);

  const results = [];
  for (const shot of shots) {
    console.log(`\n[generate-all] === ${shot.id}: ${shot.title} ===`);
    try {
      const destPath = await generateShot({
        image: shot.sourceImage,
        prompt: shot.prompt,
        aspectRatio: shot.aspectRatio,
        outputFilename: shot.outputFilename,
      });
      results.push({id: shot.id, status: 'ok', destPath});
    } catch (err) {
      console.error(`[generate-all] shot "${shot.id}" failed: ${err.message}`);
      results.push({id: shot.id, status: 'failed', error: err.message});
    }
  }

  console.log('\n[generate-all] summary:');
  for (const r of results) {
    console.log(`  - ${r.id}: ${r.status}${r.error ? ` (${r.error})` : ''}`);
  }

  if (results.some((r) => r.status === 'failed')) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[generate-all] failed:', err.message);
  process.exit(1);
});
