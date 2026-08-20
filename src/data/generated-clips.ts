// Structural mapping only — no composition is built from this yet.
//
// Pipeline:
//   1. scripts/generate-replicate-shot.mjs / generate-all-shots.mjs write raw
//      9:16 clips to generated/raw-clips/ (gitignored, local only).
//   2. Copy (or symlink) the clips you want Remotion to see into
//      public/video/raw/ under the same filename — Remotion's staticFile()
//      only serves files under public/.
//   3. Reference them here by shot id so future compositions can pull a
//      clip without hardcoding paths.
//
// A single 9:16 master clip is the source of truth; 4:5 and 1:1 versions are
// derived inside Remotion compositions (crop/position, not separate
// generations) — see HojaWinterAdV02's `layout` prop in
// src/compositions/HojaWinterAdV02.tsx for the existing pattern this will
// follow, and package.json's render:winter-ad:* scripts for how each aspect
// ratio is already rendered from one composition today.

import {staticFile} from 'remotion';

export type ShotCategory =
  | 'establishing'
  | 'leafy-greens-herbs'
  | 'root-crops-brassicas'
  | 'fruiting-plants-peas'
  | 'winter-flowers'
  | 'final-mixed-garden';

export interface GeneratedClip {
  id: string;
  category: ShotCategory;
  /** Relative to public/video/raw/ — copy the generated file here to activate. */
  filename: string;
  /** Resolved Remotion src, only valid once the file exists under public/. */
  src: string;
}

const RAW_CLIP_DIR = 'video/raw';

function clip(id: string, category: ShotCategory, filename: string): GeneratedClip {
  return {
    id,
    category,
    filename,
    src: staticFile(`${RAW_CLIP_DIR}/${filename}`),
  };
}

// Mirrors data/shots.json — keep ids and filenames in sync with that manifest.
export const GENERATED_CLIPS: GeneratedClip[] = [
  clip('shot-01-establishing-garden', 'establishing', 'establishing-garden.mp4'),
  clip('shot-02-leafy-greens-herbs', 'leafy-greens-herbs', 'leafy-greens-herbs.mp4'),
  clip('shot-03-root-crops-brassicas', 'root-crops-brassicas', 'root-crops-brassicas.mp4'),
  clip('shot-04-fruiting-plants-peas', 'fruiting-plants-peas', 'fruiting-plants-peas.mp4'),
  clip('shot-05-winter-flowers', 'winter-flowers', 'winter-flowers.mp4'),
  clip('shot-06-final-mixed-garden', 'final-mixed-garden', 'final-mixed-garden.mp4'),
];

export function getGeneratedClip(id: string): GeneratedClip | undefined {
  return GENERATED_CLIPS.find((c) => c.id === id);
}
