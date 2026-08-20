#!/usr/bin/env node
// Delete generated AI outputs only. Never touches source code, docs,
// configs, manifests, or RULES.md. Folders are kept (via .gitkeep).
//
// Usage:
//   node scripts/cleanup-media.mjs             # clean generated/raw-clips and generated/derived
//   node scripts/cleanup-media.mjs --include-renders-preview   # also clear renders/preview

import {readdir, unlink, mkdir} from 'node:fs/promises';
import {resolve, join} from 'node:path';
import {projectRoot} from './lib/env.mjs';

const TARGET_DIRS = ['generated/raw-clips', 'generated/derived'];

async function cleanDir(relDir) {
  const absDir = resolve(projectRoot, relDir);
  await mkdir(absDir, {recursive: true});
  const entries = await readdir(absDir, {withFileTypes: true});
  let deleted = 0;

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (entry.name === '.gitkeep') continue;
    await unlink(join(absDir, entry.name));
    deleted += 1;
  }

  console.log(`[cleanup-media] ${relDir}: deleted ${deleted} file(s), folder preserved`);
  return deleted;
}

async function main() {
  const args = process.argv.slice(2);
  const dirs = [...TARGET_DIRS];
  if (args.includes('--include-renders-preview')) {
    dirs.push('renders/preview');
  }

  let total = 0;
  for (const dir of dirs) {
    total += await cleanDir(dir);
  }
  console.log(`[cleanup-media] done. total deleted: ${total}`);
}

main().catch((err) => {
  console.error('[cleanup-media] failed:', err.message);
  process.exit(1);
});
