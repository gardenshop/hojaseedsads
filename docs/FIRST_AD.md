# First Ad

## V01 Status

**REJECTED**

Reason: `Too static and presentation-like. Insufficient natural motion and gardening storytelling.`

The rejected `HojaFirstAd` composition remains only as project history. It is not the approved campaign direction.

## V02 Concept

**Hoja Seeds Winter Garden** follows one continuous emotional idea: seeds become home-grown vegetables, flowers, herbs, and a fresh harvest. Real camera footage carries the story; genuine Hoja collection imagery connects the result to the product.

Audience: home gardeners in Pakistan. The selected settings emphasize hand gardening, seed trays, small pots, practical watering, natural sunlight, and close crop detail rather than industrial or luxury gardens.

## Adaptive Compositions

| ID | Size | Use |
| --- | --- | --- |
| `HojaWinterAdV02-Vertical` | 1080x1920 | Reels, Stories, TikTok; source of truth |
| `HojaWinterAdV02-Portrait` | 1080x1350 | Instagram and Facebook feed |
| `HojaWinterAdV02-Square` | 1080x1080 | Square Meta feed placements |

All variants are 30 FPS and 450 frames / 15 seconds. They share one timeline and adapt crop focus, typography, collection overlays, and CTA placement by layout.

## V02 Storyboard

| Time | Moving visual story | Copy |
| --- | --- | --- |
| 0.0-1.2s | Hand sowing a seed tray, then germination macro | `This Winter...` / `Grow Something Fresh` |
| 1.2-3.3s | Hands with a small pot and practical watering | `Right at Home` |
| 3.3-6.0s | Carrots, leafy winter vegetables, and carrot growth; genuine Hoja vegetable collection enters over motion | `WINTER VEGETABLES` |
| 6.0-8.2s | Dense tulips and moving flower clusters; genuine Hoja flower collection enters over motion | `COLOUR YOUR GARDEN` / `FLOWER SEEDS` |
| 8.2-10.2s | Mint and parsley/celery moving in sunlight | `FRESH HERBS` / `JUST STEPS FROM YOUR KITCHEN` |
| 10.2-12.3s | Seed-tray action, germination, and fresh harvest produce in rapid succession | `Sow.` / `Grow.` / `Harvest.` |
| 12.3-15.0s | Moving garden background with genuine Hoja vegetable, flower, and mix collections, logo, and CTA | `Grow Your Winter Garden` / `Vegetables • Flowers • Herbs` / `Shop Now` / `www.hojaseeds.pk` |

The vertical edit contains 15 moving shots and 14 hard editorial cuts. Still Hoja collections appear only as short overlays over moving footage or within the final moving-background CTA.

## Assets And Audio

- Genuine Hoja logo and category collections: `www.hojaseeds.pk` and `images.hojaseeds.pk`.
- Real footage: one Pexels seed-tray clip and eleven Pixabay gardening/crop clips.
- Music: `Upbeat Acoustic` by JonasBlakewood on Pixabay, mixed under the full edit with short head and tail fades.
- Source URLs, creators, license pages, and local paths are recorded in `docs/WEB_ASSET_MANIFEST.md`.
- Media binaries and renders remain local and Git ignored.

## Render Commands

```powershell
npm run render:winter-ad:vertical
npm run render:winter-ad:portrait
npm run render:winter-ad:square
```

Outputs:

```text
renders/preview/hoja-winter-ad-v02-9x16.mp4
renders/preview/hoja-winter-ad-v02-4x5.mp4
renders/preview/hoja-winter-ad-v02-1x1.mp4
```

Review frames are generated under `renders/preview/review-v02/`. All generated media remains excluded from Git.
