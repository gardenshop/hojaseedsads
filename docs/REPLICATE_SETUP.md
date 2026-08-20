# Replicate Video Generation Setup

Phase 3 workspace setup for AI-generated video clips via
[Replicate](https://replicate.com), model `wan-video/wan-2.2-5b-fast`.
See `RULES.md` → "Phase 3 — AI Video Generation (Authorized)" for the scope
and limits this workflow must respect: AI generation is for non-product
garden/plant/scenery shots only, never for product packaging, and raw clips
are not finished ads — they're composited and captioned in Remotion.

## Required environment variable

| Variable | Purpose |
| --- | --- |
| `REPLICATE_API_TOKEN` | Your Replicate API token, used by all `scripts/*.mjs` to authenticate. Never hardcode it anywhere in the repo. |

Get a token at <https://replicate.com/account/api-tokens>.

## Local setup

1. Copy the example file:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and paste your token:
   ```
   REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. `.env.local` and `.env` are both gitignored — they never get committed.

## GitHub Actions secret

If you plan to run generation from a GitHub Actions workflow later, the
token must be stored as a repository secret, never as a plain workflow
variable.

**Automatic (requires an authenticated `gh` CLI with repo access):**
```bash
gh secret set REPLICATE_API_TOKEN --repo gardenshop/hojaseedsads
```
You'll be prompted to paste the token value interactively (or pipe it in,
e.g. `echo $env:REPLICATE_API_TOKEN | gh secret set REPLICATE_API_TOKEN --repo gardenshop/hojaseedsads`).
This does not print or store the token anywhere in the repo.

**Manual (if `gh` isn't authenticated or lacks access):**
1. Go to `https://github.com/gardenshop/hojaseedsads/settings/secrets/actions`
2. Click **New repository secret**
3. Name: `REPLICATE_API_TOKEN`
4. Value: paste your token
5. Save

## Running one shot

```bash
node scripts/generate-replicate-shot.mjs \
  --image reference/establishing-garden.jpg \
  --prompt "slow camera push over a lush winter kitchen garden, natural light" \
  --aspect 9:16 \
  --out establishing-garden.mp4
```

Output is written to `generated/raw-clips/establishing-garden.mp4`.

## Running all shots in the manifest

```bash
node scripts/generate-all-shots.mjs
```

Reads `data/shots.json` and generates each shot sequentially (one at a
time — simpler to reason about, gentler on rate limits). Use
`--only <shot-id>` to run a single manifest entry by id.

## Downloading a Replicate output manually

If you already have an output URL (e.g. from the Replicate dashboard) and
just want it saved locally with a predictable name:

```bash
node scripts/download-replicate-output.mjs <url> <outputFilename>
```

## Cleaning up generated media

```bash
node scripts/cleanup-media.mjs
```

Deletes files inside `generated/raw-clips/` and `generated/derived/` only
(keeps the folders via `.gitkeep`). Never touches source code, docs,
configs, or manifests. Pass `--include-renders-preview` to also clear
`renders/preview/`.

## Where outputs are stored

| Folder | Purpose |
| --- | --- |
| `generated/raw-clips/` | Raw clips downloaded straight from Replicate (gitignored). |
| `generated/derived/` | Reserved for any locally-derived variants (gitignored). |
| `public/video/raw/` | Staging folder — copy a clip here (same filename) so Remotion's `staticFile()` can serve it. |

## How Remotion will use the generated clips

- **Raw clips should be generated primarily in 9:16** (1080×1920) — that's
  the master aspect ratio this project renders first.
- Remotion will later **derive 4:5 and 1:1** outputs from the same 9:16
  clip via composition-level cropping/positioning, not separate
  generations — see `src/compositions/HojaWinterAdV02.tsx`'s `layout` prop
  and the matching `render:winter-ad:vertical` / `:portrait` / `:square`
  scripts in `package.json` for the existing pattern this will follow.
- `src/data/generated-clips.ts` is the structural mapping from shot id →
  staged file in `public/video/raw/` → Remotion `src`. It does not build a
  composition yet — that's a later step.
- **Text, logo, and CTA overlays are added in the Remotion stage**, not
  baked into the AI-generated clip. Keep prompts free of any text/logo
  requests.

## Safety rules for media cleanup

- Only `generated/raw-clips/`, `generated/derived/`, and (opt-in)
  `renders/preview/` are ever cleaned by `scripts/cleanup-media.mjs`.
- Source code, docs, configs, manifests, `RULES.md`, `README.md`,
  `package.json`/lockfiles, and `.gitignore` are never touched by cleanup.
- Folders that must persist stay via `.gitkeep`, even when empty.
- Genuine downloaded website assets (`public/web-assets/original/`) are
  source assets, not generated output — cleanup scripts never target them.

## Verifying the input schema before a real run

The exact input field names for `wan-video/wan-2.2-5b-fast` (image, prompt,
aspect_ratio, etc.) can change on Replicate's side. Before running a real
generation, confirm the current schema at
<https://replicate.com/wan-video/wan-2.2-5b-fast/api> and adjust
`buildShotInput()` in `scripts/generate-replicate-shot.mjs` if field names
differ from what's currently there.
