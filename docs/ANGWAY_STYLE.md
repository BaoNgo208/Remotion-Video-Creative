# Angway styles

Angway can have several styles. Each one is third person and covers the same three content pillars; styles differ in how people and places look. There are two: **paper-cut** and **pen-and-wash**.

## Folders

```text
src/style/angway/
  core/          shared by every style: pillars, the Shot (backdrop, characters, foreground)
  paper-cut/     one style: PaperShot, paper kit, caption, variants/<pillar>
  pen-wash/      one style: WashShot, wash kit, own people (rig, hands, body), captions, variants
src/creative/angway/
  paper-cut/     example videos, one folder per pillar
  pen-wash/      example videos, one folder per pillar
src/crowd/       crowd generator, not tied to a style
```

A style never imports from another style. Move something to `core/` only when a second style really needs it.

## Adding a style

1. Create `src/style/angway/<style>/` with its own setting kit, caption, one variant per pillar (extend `PILLARS`) and an `index.ts`.
2. Wrap `Shot` from `../core` with the style's colours, finish and captions, as `PaperShot` does.
3. Put videos in `src/creative/angway/<style>/<pillar>/` and register them in a `<Folder>` under `Angway` in `src/Root.tsx`. Composition ids must be unique across styles.

Clothes, faces, hair and headwear can differ per style through `Look`, `worn` and `held`. A different way of *drawing* people needs its own renderer or an engine option: `CharacterStage` has one ink-and-toon drawing layer.

## Pillars

| | `doiSong` | `dinhHuong` | `thienNguyen` |
|---|---|---|---|
| Pillar | Đời sống | Định hướng | Thiện nguyện |
| Viewer feels | Giống mình quá | Mình thử được | Mình góp được một tay |
| Lens height | 1.34 m, eye level | 1.45 m | 1.5 m, wide framing |

## Paper-cut style

- Vertical 720 x 1280, 30 FPS.
- People use the museum drawing and `dress()`. Only the setting and props are cut paper.
- Setting in `Paper` layers with `cut()` outlines, placed on depth planes with `p.plane(z)`.
- Captions sit on a paper tag: `lines` of `PaperShot` for a single shot, or `PaperCaptions` once above all shots for a narrated video. Keep people's faces and hands above it.
- Motion comes from the character engine (`docs/CHARACTER_ANIMATION.md`).
- Use `lens()` from `src/style/museum` with `variant.eye`. Objects in `held` and `worn` must be created once (`useMemo`). For several shots, put each in its own `<Sequence>`.

| | `doiSong` | `dinhHuong` | `thienNguyen` |
|---|---|---|---|
| Palette | Night blue, warm lamp | Bright cream, one orange accent | Daylight, earth and leaf |
| Signature | `Recall`: a ring calls the key object back | `ChoiceCard`: two options side by side | `EmptySpot`: a gap that someone fills |
| Example | `AngwayFishMarket` | `AngwayOrientation` | `AngwayCrowd` |

## Pen-and-wash style

Clean brown ink on cream paper. Watercolour spreads from one small action and leaves the edges as plain line drawing.

- Vertical 720 x 1280, 30 FPS, drawn in page pixels with `WashShot`.
- Draws its own people instead of using the character engine: pale even skin, thin lines, large low eyes, small nose and mouth, slim bodies, slender hands. Lines never wobble; only the washes have rough edges.
- People stand behind a table, waist up. `act()` solves the whole body from the hands: fixed bone lengths, elbows and wrists within human limits, shoulders, back and head answering a moment later. Arm, wrist and palm are one outline, and sleeves grow out of the chest without a seam. Shoulders are one even slope, the same on both sides, and a thing in the hand stays in sight through the whole movement.
- Captions are written on the bare paper: `lines` of `WashShot`, or `WashCaptions` for a narrated video.
- Bright and hopeful in all pillars. No pity, no promises of success.

| | `doiSong` | `dinhHuong` | `thienNguyen` |
|---|---|---|---|
| Colour spreads from | What joins the people | The step being tried | The newcomer's hands |
| Stays ink | Edges of the room | The other option | The newcomer, until they help |
| Example | `AngwayVideoCall` | `AngwayWeekendStall` | `AngwaySharedKitchen` |

`docs/PEN_WASH_KIT.md` has every part and the rules for acting. Check movement with `node scripts/check-wash.mjs <cast.ts>`.

## Not built yet

- The `AngwayFishMarket` example does not use `Recall` yet.
- No logo yet.

## In the video workflow

Paper-cut is the style `paper-cut` in `scripts/styles.mjs`, with a `pillar` of `doiSong`, `dinhHuong` or `thienNguyen`. `workflows/Remotion_V7_PC_D_Drive.json` offers it. Claude receives `docs/PAPER_CUT_KIT.md` and the example of that pillar, so keep both in step with the code.

Pen-and-wash is registered as `pen-wash` with the same three pillars, its own kit and references, and a movement check in `scripts/job-check.mjs`. The n8n workflows do not offer it yet: `Normalize Input` and `Prepare Claude Job` still need its name and prompts.
