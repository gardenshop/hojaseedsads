# Asset Manifest — Seed-to-Harvest Winter Transformation (V01)

Verified: 2026-08-20. Media binaries are stored locally and excluded from Git; this file records provenance only.

## Genuine Hoja Seeds Assets

The live site (`https://www.hojaseeds.pk`) and its live product API
(`https://script.google.com/macros/s/AKfycbz2OLBzz6igtHiGlVmC3b4ANqmjikDbninRqYlTqiUC9a6PtnZD23bdwsWmMGd4pK0/exec?action=products`)
were both re-inspected for this task. The API currently lists 40 live products
(vegetables, flowers, mixes, fertilizers) and **every `image_url` field is
`null`** — there is no individual genuine packet photograph published for any
Hoja Seeds product, including none of the 69 winter items in this brief. Only
five genuine, non-fabricated Hoja visuals exist anywhere on the public site:

| Local file | Original source URL | Use in V01 |
| --- | --- | --- |
| `public/web-assets/original/hoja-seeds-logo.png` | `https://www.hojaseeds.pk/assets/logo/hoja-seeds-logo.png` | Opening and closing logo |
| `public/web-assets/original/vegetable-seeds.webp` | `https://images.hojaseeds.pk/categories/vegetable-seeds.webp` | "Packet" card on hero vegetable beats + CTA collection |
| `public/web-assets/original/flower-seeds.webp` | `https://images.hojaseeds.pk/categories/flower-seeds.webp` | "Packet" card on hero flower beats + CTA collection |
| `public/web-assets/original/mix-seeds.webp` | `https://images.hojaseeds.pk/categories/mix-seeds.webp` | CTA collection |
| `public/web-assets/original/winter-seeds.webp` | `https://images.hojaseeds.pk/categories/winter-seeds.webp` | Not used in V01 |

Per RULES.md and this brief's Section 3, no individual Hoja packet was
fabricated, relabelled, or invented for any of the 69 products. Where a rule
calls for "the genuine seed packet" to appear at the start of a product's
transformation, hero-product beats use the genuine **category** collection
image above (the only authentic packet-adjacent asset that exists), corner-
framed and clearly a real photograph — never a synthesized individual packet.

## Real Plant Photography (Pixabay, direct CDN download)

All images below were located via Pixabay's own site search and downloaded
directly from `cdn.pixabay.com` (Pixabay's asset CDN, not a mirror). Every
file was visually inspected after download; four initial search results were
rejected and re-sourced because they turned out to be a mismatched species,
an illustration, or a stock 3-D render (see "Rejected candidates" below).
Pixabay Content License: free for commercial use, no attribution required,
modification permitted (`https://pixabay.com/service/license-summary/`).

| Local file | Crop shown | Source page |
| --- | --- | --- |
| `plants/cauliflower.jpg` | Cauliflower, mature white head | pixabay.com/photos/cauliflower-4621686/ |
| `plants/broccoli.jpg` | Broccoli, mature head | pixabay.com/photos/broccoli-2510968/ |
| `plants/chilli.jpg` | Chilli plant with red/green pods | pixabay.com/photos/chilli-2693677/ |
| `plants/bell-pepper.jpg` | Bell peppers on the plant | pixabay.com/photos/farm-fresh-bell-peppers-3896465/ |
| `plants/cabbage-red.jpg` | Purple/red cabbage head, growing | pixabay.com/photos/red-cabbage-413561/ |
| `plants/eggplant.jpg` | Purple eggplant, on the plant | pixabay.com/photos/ripe-eggplant-2759947/ |
| `plants/eggplant-white.jpg` | White/pale striated eggplant | pixabay.com/photos/eggplant-4689894/ |
| `plants/tomato.jpg` | Tomato vine, ripe and green fruit | pixabay.com/photos/tomatoes-4474174/ |
| `plants/peas.jpg` | Pea pods on the vine | pixabay.com/photos/pea-6003632/ |
| `plants/radish.jpg` | Round red radishes, harvested | pixabay.com/photos/radish-6650846/ |
| `plants/radish-white.jpg` | Round white radishes, harvested | pixabay.com/photos/harvest-white-radishes-3857355/ |
| `plants/romanesco.jpg` | Romanesco broccoli head | pixabay.com/photos/romanesco-broccoli-1741633/ |
| `plants/calendula.jpg` | Calendula flowers, garden bed | pixabay.com/photos/calendula-officinalis-3481685/ |
| `plants/nasturtium.jpg` | Nasturtium flowers and leaves | pixabay.com/photos/orange-flower-3492274/ |
| `plants/garlic.jpg` | Garlic bulbs, harvested | pixabay.com/photos/garlic-84691/ |
| `plants/onion.jpg` | Onions, harvested | pixabay.com/photos/onion-1507519/ |
| `plants/turnip.jpg` | White turnips with greens | pixabay.com/photos/turnip-5231857/ |
| `plants/turnip-white.jpg` | Round white turnips, harvested | pixabay.com/photos/root-vegetable-3129065/ |
| `plants/beetroot.jpg` | Red and golden beetroot | pixabay.com/photos/beetroot-3440339/ |
| `plants/spinach.jpg` | Spinach rows, growing | pixabay.com/photos/spinach-4062500/ |
| `plants/coriander.jpg` | Coriander in flower | pixabay.com/photos/coriander-2453385/ |
| `plants/lettuce-purple.jpg` | Red/purple lettuce leaves | pixabay.com/photos/lollo-rosso-cut-salad-salad-crisp-3484159/ |
| `plants/lettuce-green.jpg` | Green lettuce head | pixabay.com/photos/salad-3480649/ |
| `plants/lettuce-iceberg.jpg` | Young lettuce transplant, soil | pixabay.com/photos/iceberg-lettuce-3684936/ |
| `plants/kale.jpg` | Kale, growing | pixabay.com/photos/kale-523889/ |
| `plants/cucumber.jpg` | Cucumber on the vine | pixabay.com/photos/cucumbers-87837/ |
| `plants/fenugreek.jpg` | Fenugreek (methi) leaves | pixabay.com/photos/fenugreek-2932921/ |
| `plants/mustard-greens.jpg` | Red/purple mustard leaves | pixabay.com/photos/mustard-7486519/ |
| `plants/brussels-sprouts.jpg` | Brussels sprouts field | pixabay.com/photos/brussels-sprouts-3733289/ |
| `plants/cabbage-green.jpg` | Green cabbage head | pixabay.com/photos/cabbage-3722498/ |
| `plants/leek.jpg` | Leek field | pixabay.com/photos/leek-field-694206/ |
| `plants/swiss-chard.jpg` | Rainbow/red chard | pixabay.com/photos/chard-7432533/ |
| `plants/rocket.jpg` | Rocket (arugula) in flower | pixabay.com/photos/salad-4098814/ |
| `plants/artichoke.jpg` | Artichoke buds | pixabay.com/photos/artichokes-6593764/ |
| `plants/kohlrabi-purple.jpg` | Purple kohlrabi bulb | pixabay.com/photos/kohlrabi-2715251/ |
| `plants/ornamental-kale.jpg` | Ornamental flowering kale | pixabay.com/photos/ornamental-cabbage-779944/ |
| `plants/borage.jpg` | Borage flower | pixabay.com/photos/borage-3560211/ |
| `plants/celery.jpg` | Celeriac (celery root), harvested | pixabay.com/photos/celery-4637439/ |
| `plants/fennel.jpg` | Fennel/dill-type herb foliage | pixabay.com/photos/fennel-7281226/ |
| `plants/spring-onion.jpg` | Onion with green shoots | pixabay.com/photos/onion-1415814/ |
| `plants/seedling-soil.jpg` | Generic seedling sprouting in soil | pixabay.com/photos/plant-2551467/ |
| `plants/seedling-tomato.jpg` | Tomato seedling, transplant | pixabay.com/photos/seedling-4933588/ |
| `plants/seedling-germ.jpg` | Germinating seedling macro | pixabay.com/photos/germ-2871773/ |
| `plants/seedling-brassica.jpg` | Brassica-family seedlings in soil | pixabay.com/photos/radish-... (search result, exact photo id not re-verified after download; used as a generic unlabelled brassica seedling only, never captioned with a specific crop name) |

### Rejected candidates (downloaded, then discarded)

- A Pixabay result titled "cauliflower" was actually a close-up of **broccoli**
  florets; re-sourced from a second search that visually confirmed a white
  cauliflower head.
- A Pixabay result titled "purple cabbage garden" was actually **ornamental
  flowering kale** (loose ruffled leaves, not a compact cabbage head); kept
  and reassigned honestly to the Ornamental Kale entry instead of Purple
  Cabbage, and a true round red-cabbage head was re-sourced separately.
- A Pixabay result titled "white eggplant" was a 3-D rendered cartoon
  character, not a photograph; re-sourced to a real photo of a striped
  white/purple eggplant variety.
- A Pixabay result for "fennel" was a black-and-white line illustration, not
  a photograph; re-sourced to a real photo of fennel/dill-type foliage.

## Production Footage (carried over from the approved V02 sourcing pass)

The same 12 Pexels/Pixabay video clips already vetted and recorded for
`HojaWinterAdV02` (see `docs/WEB_ASSET_MANIFEST.md` for full creator/license
detail) are reused here as the continuous-motion **chapter environments**
behind each product category — real footage, licensed for commercial ad use,
no re-download needed. Category → environment mapping:

| Category | Environment clip |
| --- | --- |
| Leafy Greens | `stock/v02/leafy-vegetables.mp4` |
| Roots and Bulbs | `stock/v02/carrot-growth.mp4` |
| Brassicas | `stock/v02/vegetable-harvest.mp4` |
| Peas and Pods | `stock/v02/seedling-germination.mp4` |
| Chillies and Peppers | `stock/v02/watering-plant.mp4` |
| Eggplants and Tomato | `stock/v02/hands-potting.mp4` |
| Herbs and Specialty Greens | `stock/v02/fresh-mint.mp4` |
| Premium and Exotic Winter Collection | `stock/v02/colorful-tulips.mp4` |
| Edible Winter Flowers | `stock/v02/flower-garden.mp4` |
| Ending montage | `stock/v02/vegetable-harvest.mp4` |

These clips show generic gardening/crop motion, not any single named
product, so pairing them with several product name-cards in the same
chapter never claims a species match the footage doesn't have.

## Audio

| Local file | Source and creator | License | Use |
| --- | --- | --- | --- |
| `public/audio/v02/upbeat-acoustic.mp3` | [Upbeat Acoustic](https://pixabay.com/music/folk-upbeat-acoustic-573461/) by JonasBlakewood | Pixabay Content License | Looped under the full 90-second edit |

## Why per-product packets and per-variety photography are incomplete

This brief asks for 69 distinct products with packet → seedling → young →
mature → harvest coverage. Two hard facts bound what is achievable honestly:

1. **Hoja Seeds has not published any individual product photography.** The
   live catalog API confirms 0/40 live products have an image, and the
   public site exposes only 5 category-level collection images plus the
   logo. No individual packet exists to photograph, and RULES.md/this brief
   both forbid fabricating one.
2. Many of the 69 entries are **named varieties of the same species**
   (11 chilli cultivars, 4 eggplant colors/shapes, 4 cabbage colors, 3
   lettuce types, etc.). Stock libraries do not sell variety-labelled stock
   photography ("Tatapuri chilli" or "Gola Peshawari chilli" specifically).
   Per Section 20 of this brief, those entries honestly reuse a same-species
   photograph (marked `assetStatus: "shared"` in `src/data/winter-products.ts`)
   rather than inventing a distinguishing image or borrowing a different
   vegetable's photo.

See `docs/TRANSFORMATION_ASSET_STATUS.md` for the per-product breakdown.
