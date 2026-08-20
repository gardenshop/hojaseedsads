# Hoja Seeds Video Production Rules

## Scope and Safety

- Work only inside `D:\Hoja-Seeds-Ads`.
- Git commits and pushes are permitted only for this project and only to `https://github.com/gardenshop/hojaseedsads.git` on branch `main`.
- Before every push, verify the working directory is `D:\Hoja-Seeds-Ads`, the repository is Hoja Seeds Ads, the remote URL exactly matches the approved repository, no unrelated project files are staged, and no secrets are staged.
- Never force push or push another project.
- Do not configure deployment, access production systems, or connect to social media APIs.
- Do not create a backend, database, dashboard, cloud deployment, or other unnecessary system.

## Project Purpose

- This project produces short vertical videos with Remotion for Meta Reels, Instagram Reels, and TikTok.
- Future video defaults: 1080 x 1920, 9:16, 30 FPS, MP4.
- Brand: Hoja Seeds.
- Website: www.hojaseeds.pk.

## Design and Content

- All future images and videos must appear close to natural photography and natural video, without an obvious AI-generated appearance.
- Never regenerate or visually alter authentic Hoja Seeds product packaging with AI when an authentic product image is available.
- Do not improvise agricultural information.
- Do not redesign approved templates unless explicitly requested.

## Current Stage

- Preliminary setup is complete.
- Phase 2 is authorized for website asset inspection, downloading genuine public website assets, Remotion composition development, local preview and final rendering, Git commits, and Git pushes to the approved repository.
- Meta, TikTok, Instagram, and YouTube publishing, social API setup, databases, cloud deployment, and unnecessary backend systems remain prohibited.
- Do not generate AI images or AI product packets. Prefer genuine website assets.

## Phase 3 — AI Video Generation (Authorized)

- Phase 3 is authorized for AI-generated video clips using Replicate, model `wan-video/wan-2.2-5b-fast`, strictly for non-product garden/plant/scenery shots (e.g. establishing garden shots, foliage, soil, seasonal scenery).
- The rule against regenerating or visually altering authentic Hoja Seeds product packaging with AI still applies without exception — real product photography must be used for packaging/product shots.
- AI-generated clips must still be composited, captioned, and finished in Remotion so the final ad reads as natural as possible; do not present raw AI clips as finished ads.
- API tokens (`REPLICATE_API_TOKEN`) must be stored only in environment variables / GitHub Actions secrets, never committed to the repository.
- This phase covers workspace setup, scripts, and limited validation generation only — it does not authorize building or publishing final ads.
- A one-time model comparison test is authorized against `minimax/hailuo-02-fast` (image-to-video, fixed-price ≤ $0.15/video) alongside `wan-video/wan-2.2-5b-fast`, strictly to evaluate motion quality on the same non-product garden reference image — exactly two paid generations, no retries, no other vendors generated without a separate explicit authorization.
