# Hoja Seeds Ads

Local Remotion workspace for future vertical Hoja Seeds videos. This repository currently contains setup validation only; it contains no advertisement, imagery, scripts, product data, or social-media integration.

## Defaults

- Brand: Hoja Seeds
- Website: [www.hojaseeds.pk](https://www.hojaseeds.pk)
- Output: 1080 x 1920, 9:16, 30 FPS, MP4
- Platforms: Meta Reels, Instagram Reels, TikTok

## Commands

```bash
npm run studio
npm run render:test
npm run typecheck
```

See `docs/SETUP.md` for environment versions, folder purposes, and setup details.

## AI video generation (Phase 3)

Raw garden/plant video clips can be generated via Replicate
(`wan-video/wan-2.2-5b-fast`) and later composited in Remotion. See
`docs/REPLICATE_SETUP.md` for environment setup, script usage, and safety
rules. Scope and limits are defined in `RULES.md` → "Phase 3 — AI Video
Generation (Authorized)".
