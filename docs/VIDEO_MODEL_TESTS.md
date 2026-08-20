# Video Model Tests — Motion Quality Comparison

Verified live against Replicate's model API (`GET /v1/models/{owner}/{name}`,
`latest_version.openapi_schema`) and each model's public page (embedded
billing JSON) on 2026-08-20. Do not treat these numbers as permanent —
Replicate pricing and schemas can change; re-verify before future runs.

## 1. Model findings

### wan-video/wan-2.2-5b-fast

| | |
| --- | --- |
| Billing | Per-output-video, tiered by resolution (equivalent rate: $0.001525/sec) |
| Price | 480p: **$0.0125/video** · 720p: **$0.025/video** (at default `num_frames=121` @ 16fps ≈ 7.56s) |
| Resolutions | 480p, 720p |
| Duration control | `num_frames` 81–121 (81 = "best results" per schema), `frames_per_second` 5–30. Pricing is normalized to duration-at-16fps regardless of chosen playback fps. |
| Aspect ratio | Explicit `aspect_ratio` field: 16:9 or 9:16 |
| Image-to-video | Yes — `image` field, optional (also supports text-to-video with no image) |
| First-frame support | Yes (`image`) |
| Last-frame support | No |

### wan-video/wan-2.2-i2v-fast

| | |
| --- | --- |
| Billing | Per-output-video, tiered by resolution **and** variant (base vs. `interpolate_output`) |
| Price | 480p base: **$0.05/video** · 480p interpolated: $0.065/video · 720p base: **$0.11/video** · 720p interpolated: $0.145/video |
| Resolutions | 480p, 720p |
| Duration control | `num_frames` 81–121 (default 81), `frames_per_second` 5–30 (default 16) |
| Aspect ratio | No explicit field — determined by the input image's own aspect ratio |
| Image-to-video | Yes — `image` is **required** (this model has no text-to-video mode) |
| First-frame support | Yes (`image`, required) |
| Last-frame support | **Yes** — `last_image` (optional, "creates smoother transitions") |
| Note | Matches the task's expected pricing ($0.05/video 480p, $0.11/video 720p base) — confirmed accurate against live data. |

### minimax/hailuo-02-fast

| | |
| --- | --- |
| Billing | Per-output-video, tiered by duration only (one resolution) |
| Price | 512P, 6s: **$0.10/video** · 512P, 10s: **$0.15/video** |
| Resolutions | 512P only (schema enum has a single value) |
| Duration | 6 or 10 seconds (enum) |
| Image-to-video | Yes — `first_frame_image` is **required** |
| First-frame support | Yes (required) |
| Last-frame support | Yes — `last_frame_image` (optional) |
| Prompt optimizer | Yes — `prompt_optimizer`, default `true` |

### minimax/hailuo-02

| | |
| --- | --- |
| Billing | Per-output-video, tiered by resolution + duration |
| Price | 512P 6s: $0.10 · 512P 10s: $0.15 · 768P 6s: $0.27 · 768P 10s: $0.45 · 1080P 6s: $0.48 · 1080P 10s: **not offered** |
| Resolutions | 512p, 768p, 1080p |
| Duration | 6 or 10 seconds |
| Image-to-video | Yes — `first_frame_image`, optional (also supports text-to-video) |
| First-frame support | Yes |
| Last-frame support | Yes — `last_frame_image` (optional) |
| **Documentation discrepancy found** | The schema's own field description says *"10 seconds is only available for 768p resolution"* — but the live pricing table prices a 512P/10s tier at $0.15, proving 10s **is** available at 512p too. Only 1080p is actually restricted to 6s. Don't trust the schema description text alone; the pricing tiers are the ground truth. |

## 2. Fixed-price candidates investigated (not generated)

### minimax/hailuo-2.3

| | |
| --- | --- |
| Billing | Per-output-video, tiered by resolution + duration |
| Price | 768P 6s: $0.28 · 768P 10s: $0.56 · 1080P 6s: $0.49 · 1080P 10s: not offered |
| Resolutions | 768p, 1080p — **no 512p option** (unlike hailuo-02) |
| Duration | 6 or 10s; 1080p restricted to 6s only (consistent with schema note, unlike hailuo-02's stale note) |
| Image-to-video | Yes — `first_frame_image`, optional |
| Last-frame support | **No** — no `last_frame_image` field in this model's schema (hailuo-02 has it, hailuo-2.3 does not) |
| Relevance | More expensive than hailuo-02/02-fast at every matching tier; no cost advantage found for this brief. |

### leonardoai/motion-2.0

| | |
| --- | --- |
| Billing | Flat fixed price, no tiering (`criteria: []`) |
| Price | **$0.30/video** flat |
| Resolution / duration | Fixed — "Create 5s 480p videos" (no resolution/duration input fields exist; not configurable) |
| Image-to-video | Yes — `image` field, optional ("first frame of the video"); several style presets (`vibe_style`, `lighting_style`, `shot_type_style`, `color_theme_style`) are explicitly ignored when an image is provided |
| Last-frame support | No |
| Relevance to Hoja garden footage | Style-preset oriented, not preservation-oriented — the model's own presets are designed for stylized looks, which cuts against RULES.md's "no obvious AI appearance / natural photography" requirement. At $0.30/video flat for only 5s/480p, it's also more expensive than every other 480p/512p option here for less control. **Not recommended** for this brief without further evidence. |

## 3. Test A vs Test B — objective motion comparison

Run 2026-08-20. Same source image for both:
`input/source-images/shot-01-rooftop-garden.png`. Review frames at
10/30/50/70/90% in `generated/review/wan5b-final/` and
`generated/review/hailuo02fast/` (gitignored, local only).

| | Test A: wan-video/wan-2.2-5b-fast | Test B: minimax/hailuo-02-fast |
| --- | --- | --- |
| Prediction ID | `6d7n7f888srne0d04208s7rp2m` | `n1wfbg2pmdrmy0d0420tmpvwym` |
| Cost (expected, per live pricing) | $0.025/video (720p tier) | $0.15/video (512P/10s tier) |
| Duration | 7.50s (121 frames @ 16fps) | 10.13s |
| Resolution | 704×1248 | 512×910 |
| Model compute time (`predict_time`) | 22.6s | 113.8s |
| Camera movement | Almost none — frames at 10/50/90% are nearly indistinguishable from the source image and each other; reads closer to a static photo than the requested "slow forward dolly with parallax." | Strong and clearly visible — real forward movement through the garden with foreground/background parallax, matching the "gentle forward push with parallax" request. |
| Independent leaf movement | Present but very subtle; hard to confirm at frame level, consistent with a low-motion result overall. | Present and more visible in-motion (per full clip playback), though not independently confirmable from still frames alone. |
| Flower movement | Minimal — flower position/shape essentially unchanged across frames. | Visible — flower clusters shift position and framing across the sequence. |
| Plant preservation | **Excellent** — species, pot layout, colors, and composition are preserved almost exactly frame to frame. | **Weaker** — by the 90% frame the framing has moved far enough into the scene that the visible plant arrangement, additional pots, and background elements differ substantially from the source composition; harder to confirm nothing was added/rearranged since so much of the frame has changed. |
| Depth / parallax | Effectively flat — no meaningful foreground/background separation visible. | Strong — clear parallax between foreground pots and background rooftop/skyline. |
| AI artifacts | None obvious — but the near-total lack of motion itself reads as unnatural for a "real camera footage" brief. | None obvious in individual frames; the large camera excursion over 10s is the main realism risk (a real handheld/dolly shot rarely travels this far through a static rooftop garden in one continuous take). |
| **Overall suitability for Hoja Ads** | Good for a subtle, safe establishing shot where scene fidelity matters most, but under-delivers on the brief's explicit request for visible natural motion. | Better delivers the requested cinematic camera movement and depth, at 6× the cost, but the scene drifts enough by the end of the clip to need closer human review before treating it as "the same garden" throughout. |

**Priority-ordered read (per Hoja Seeds' stated priorities — motion, stability, flowers/leaves, preservation, cost, resolution):** Hailuo 02 Fast wins on natural motion and depth (priority 1), while Wan 5B wins on plant/scene stability and preservation (priorities 2 and 4). Neither is a clean winner — Wan 5B is arguably too static to read as real camera footage, while Hailuo's stronger motion comes with more scene drift to verify. Cost favors Wan 5B by a wide margin (6×). Recommend human video (not just frame) review of both before deciding, ideally testing a shorter/gentler Hailuo camera move if that model is chosen.
