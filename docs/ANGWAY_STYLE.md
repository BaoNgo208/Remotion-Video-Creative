# Angway styles

Angway can have several styles. Each one is third person and covers the same three content pillars; styles differ in how people and places look. The first style is **paper-cut**.

## Folders

```text
src/style/angway/
  core/          shared by every style: pillars, the Shot (backdrop, characters, foreground)
  paper-cut/     one style: PaperShot, paper kit, caption, variants/<pillar>
src/creative/angway/
  paper-cut/     example videos, one folder per pillar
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
- One caption line at a time on a paper tag (`lines` of `PaperShot`). Keep people's faces and hands above it.
- Motion comes from the character engine (`docs/CHARACTER_ANIMATION.md`).
- Use `lens()` from `src/style/museum` with `variant.eye`. Objects in `held` and `worn` must be created once (`useMemo`). For several shots, put each in its own `<Sequence>`.

| | `doiSong` | `dinhHuong` | `thienNguyen` |
|---|---|---|---|
| Palette | Night blue, warm lamp | Bright cream, one orange accent | Daylight, earth and leaf |
| Signature | `Recall`: a ring calls the key object back | `ChoiceCard`: two options side by side | `EmptySpot`: a gap that someone fills |
| Example | `AngwayFishMarket` | `AngwayOrientation` | `AngwayCrowd` |

## Not built yet

- The `AngwayFishMarket` example does not use `Recall` yet.
- No logo, sound or voice.
