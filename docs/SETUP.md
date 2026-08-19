# Setup

## Installed Versions

- Node.js: v24.15.0 (LTS)
- npm: 11.12.1
- Git: 2.54.0.windows.1
- Remotion: 4.0.513

## Setup Commands

```bash
npm install
npx remotion skills add
```

The current Windows CLI can report `spawn EINVAL` for the second command. The installed equivalent is:

```bash
npx --loglevel=error skills@1.5.20 add remotion-dev/skills --yes
```

## Run Locally

Start Remotion Studio:

```bash
npm run studio
```

Render the minimal validation composition:

```bash
npm run render:test
```

The test video is written to `renders/preview/remotion-test.mp4`.

## Folder Purpose

- `public`: brand, product, plant, lifestyle, video, audio, and font source assets.
- `src`: Remotion compositions, shared components, templates, data, styles, and utilities.
- `data`: future product information and approved video scripts.
- `renders`: local preview and final render output.
- `reference`: approved reference material.
- `docs`: concise project documentation.

## Status

The project is initialized for future 1080 x 1920, 30 FPS MP4 videos for Meta Reels, Instagram Reels, and TikTok. Remotion Studio, TypeScript checks, composition discovery, and a local test render have passed. The official Remotion Agent Skills are installed. Only a blank Remotion validation composition exists; no Hoja Seeds advertisement has been created.
