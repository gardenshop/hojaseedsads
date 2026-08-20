// Local video validation + frame extraction using the ffmpeg/ffprobe
// binaries Remotion already bundles — no extra install needed.

import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {existsSync, mkdirSync, statSync} from 'node:fs';
import {resolve} from 'node:path';
import {projectRoot} from './env.mjs';

const execFileAsync = promisify(execFile);

function bundledBinary(name) {
  // @remotion/compositor-<platform> ships ffmpeg.exe / ffprobe.exe.
  const candidates = [
    resolve(projectRoot, 'node_modules', '@remotion', 'compositor-win32-x64-msvc', `${name}.exe`),
    resolve(projectRoot, 'node_modules', '@remotion', 'compositor-linux-x64-gnu', name),
    resolve(projectRoot, 'node_modules', '@remotion', 'compositor-darwin-x64', name),
    resolve(projectRoot, 'node_modules', '@remotion', 'compositor-darwin-arm64', name),
  ];
  const found = candidates.find((p) => existsSync(p));
  if (!found) {
    throw new Error(`Could not find bundled ${name} under node_modules/@remotion/compositor-*/`);
  }
  return found;
}

export async function getVideoInfo(filePath) {
  const stat = statSync(filePath);
  if (stat.size === 0) {
    throw new Error(`File is zero bytes: ${filePath}`);
  }

  const ffprobe = bundledBinary('ffprobe');
  const {stdout} = await execFileAsync(ffprobe, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ]);
  const probe = JSON.parse(stdout);
  const videoStream = probe.streams.find((s) => s.codec_type === 'video');
  if (!videoStream) {
    throw new Error(`No video stream found in ${filePath}`);
  }

  const durationSec = Number(probe.format?.duration ?? videoStream.duration);
  const [fpsNum, fpsDen] = (videoStream.r_frame_rate ?? '0/1').split('/').map(Number);

  return {
    sizeBytes: stat.size,
    durationSec,
    width: videoStream.width,
    height: videoStream.height,
    fps: fpsDen ? fpsNum / fpsDen : fpsNum,
  };
}

export async function extractFrame(filePath, atSeconds, destPath) {
  const ffmpeg = bundledBinary('ffmpeg');
  mkdirSync(resolve(destPath, '..'), {recursive: true});
  await execFileAsync(ffmpeg, [
    '-y',
    '-ss', String(atSeconds),
    '-i', filePath,
    '-frames:v', '1',
    destPath,
  ]);
  return destPath;
}

export async function extractReviewFrames(filePath, durationSec, destDir) {
  const fractions = [0.2, 0.5, 0.8];
  const results = [];
  for (const fraction of fractions) {
    const atSeconds = Math.max(0, Math.min(durationSec - 0.05, durationSec * fraction));
    const destPath = resolve(destDir, `frame-${Math.round(fraction * 100)}pct.jpg`);
    await extractFrame(filePath, atSeconds, destPath);
    results.push(destPath);
  }
  return results;
}
