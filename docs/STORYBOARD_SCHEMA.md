# Storyboard schema v1

The executable contract lives in [schema.ts](../src/storyboard/schema.ts). A props file wraps the storyboard in `storyboard`.

```json
{
  "storyboard": {
    "version": 1,
    "theme": "minimal-editorial",
    "locale": "vi-VN",
    "scenes": [
      {
        "id": "opening",
        "type": "title",
        "durationInFrames": 90,
        "title": "Mưa rơi về đâu?",
        "layout": "center",
        "animation": { "entrance": "spring", "frames": 22 }
      },
      {
        "id": "answer",
        "type": "conclusion",
        "durationInFrames": 90,
        "title": "Từ mái xuống bể",
        "takeaway": "1 mm mưa trên 1 m² tương đương 1 lít.",
        "transition": { "kind": "dip", "frames": 10 }
      }
    ]
  }
}
```

Use 1–200 scenes. Unknown fields are rejected. Themes are `dark-educational`, `historical-illustration` and `minimal-editorial`. The optional locale controls numeric formatting and accepts `vi-VN` (default) or `en-US`.

## Common scene fields

| Field                        | Meaning                                                                                                                                                                                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                         | Unique lowercase ID, beginning with a letter and followed by letters, digits or hyphens. Maximum 64 characters.                                                                                                                                                              |
| `type`                       | Scene discriminator from the table below.                                                                                                                                                                                                                                    |
| `durationInFrames`           | Integer from 1 to 108,000. At 30 FPS, 90 frames is 3 seconds.                                                                                                                                                                                                                |
| `title`, `eyebrow?`, `body?` | Required heading up to 72 characters, optional eyebrow up to 44 and optional supporting text up to 210.                                                                                                                                                                      |
| `layout?`                    | `editorial` is top-aligned. `center` centers the content block.                                                                                                                                                                                                              |
| `colors?`                    | Optional theme overrides for `background`, `foreground`, `muted`, `accent`, `secondary` and `surface`. Use three- or six-digit hex colors.                                                                                                                                   |
| `animation?`                 | `entrance` can be `none`, `fade`, `slide`, `scale`, `spring` or `reveal`. `exit` can be `none`, `fade` or `slide`. Defaults to slide in and no exit effect. `frames` defaults to 22 and accepts 1–90, capped at half the scene duration rounded down, with a minimum of one. |
| `transition?`                | An incoming `cut` (default) or `dip`. For a dip, `frames` defaults to 10 per side and accepts 1–45, capped by half of each adjacent scene. The first scene has no incoming transition.                                                                                       |
| `camera?`                    | Used by illustrated and cinematic image scenes. Supply `from` and `to` poses with `x` (−120 to 120), `y` (−160 to 160) and `zoom` (1 to 1.6). Optional `parallax` (0 to 1, default 0) varies motion by depth in illustrated scenes.                                          |
| `narration?`                 | Optional `script`, audio `assetId`, `volume` from 0 to 1 and `from` frame offset. A script alone is a placeholder.                                                                                                                                                           |
| `subtitles?`                 | Ordered array of up to 100 `{ from, to, text }` cues. Ranges use local frames and are end-exclusive. Cues must fit inside the scene and cannot overlap.                                                                                                                      |

## Scene-specific fields

| `type`            | Extra fields                                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`           | Optional `motif` of `orbit` (default), `rings` or `none`.                                                                                                                                      |
| `question`        | Optional `prompt`.                                                                                                                                                                             |
| `statistic`       | `value`, optional `unit`, optional `decimals` (0–2, default 0) and optional `bars` with 1–4 metrics.                                                                                           |
| `comparison`      | `items` with exactly two metrics, optional `unit` and optional `decimals` (0–2, default 0).                                                                                                    |
| `timeline`        | `events` with 1–4 `{ time, label }` objects displayed in array order.                                                                                                                          |
| `explanation`     | `points` with 1–3 short strings.                                                                                                                                                               |
| `character`       | `setting` and `character` with `motion` (`idle` or `walk`), `fromX`, optional `toX` and optional hex `outfit`. X coordinates are normalized (0.12–0.88). Omit `toX` for a walk cycle in place. |
| `environment`     | `setting` of `dawn`, `day` or `dusk`, also used by character scenes.                                                                                                                           |
| `image-cinematic` | Image `assetId`, `alt` text and optional `fit` of `cover` (default) or `contain`.                                                                                                              |
| `conclusion`      | Optional `takeaway`.                                                                                                                                                                           |

A metric is `{ "label": "Example", "value": 120 }`. Chart and comparison metrics are non-negative. Standalone counters also accept signed values. Inspect the preview when combining long headings, body text, lists and subtitles so the copy stays inside the vertical safe area.

## Asset manifest

`assets` optionally maps an ID to `{ "kind": "image" | "audio", "path": "folder/file.ext" }`. Paths are relative to `public/` and use forward slashes, ASCII letters, numbers, underscores and hyphens, plus dot-separated file extensions. The validator checks ID and kind. File existence and decoding are checked when Remotion loads the media. Audio begins at the scene’s `narration.from` (default 0) and is clipped at the scene boundary.
