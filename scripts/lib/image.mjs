// Shared helper: turn a local image path into a data: URI Replicate can
// accept as input, or pass an http(s) URL through untouched.

import {readFile} from 'node:fs/promises';
import {resolve, extname} from 'node:path';
import {projectRoot} from './env.mjs';

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

export async function resolveImageInput(imagePath) {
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
