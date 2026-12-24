# Wool kit reference

Everything a job needs from `src/style/wool`. From `creative/<job>/`, import it from `../../src/style/wool`, and the pictures with `import { ART } from "./art"`. The frame is 720 x 1280, Y down. Frames are local to the shot.

An `Art` is `{ src, width, height, box, blink? }`. `box` is the visible wool inside the transparent picture. The kit places by that box, so you never deal with empty margins.

## Parts

- `WoolShot { camera?, dust?, children }`: `camera={(f) => ({ x, y, zoom })}` in pixels from the middle, by default `{ x: 0, y: 0, zoom: 1 }`. Keep `x` and `y` within 40 and `zoom` between 1 and 1.15. `dust` is 0 to 1; use 0 indoors at night or in clean places.
- `Plate { art, depth = 0.35, zoom = 1, focus = [0.5, 0.5], blur = 0, mirror? }`: the place, filling the frame. For a second framing of the same place use `zoom` up to 1.6 with another `focus`. `blur` 2 to 4 keeps attention on a doll.
- `Doll { poses, x, y, height, life = 1, turn?, depth = 1, mirror?, grounded?, blur? }`: a person. `x, y` is the bottom centre of the visible wool and `height` its height in pixels. `x`, `y` and `turn` (degrees) may be `(f) => number`. Breathing, swaying and blinking are built in.
  - `poses={[[0, ART.lan], [48, ART.lan_wave]]}` cuts to a new picture at that frame with a small settle.
  - A third value corrects a pose whose doll is larger, smaller or shifted: `[48, ART.lan_wave, { scale: 1.06, dx: -18 }]`. Compare head size and head position between poses in a preview.
- `Prop { art, x, y, height, sway?, turn?, depth = 1, mirror?, grounded?, blur? }`: an object. `sway` 0.3 to 1.5 degrees for plants, cloth and hanging things.
- Depth: 0.2 to 0.5 far, 1 with the dolls, 1.4 to 2 in front. Later children are drawn on top.
- `onThrees(f)` holds a value for three frames. `interpolate` with `Easing` from remotion gives the rest.

`WoolCaptions` is mounted for you and covers about y 1010 to 1170.

## Staging

- A waist-up doll: `height` 850 to 1050 with `y` 1190 to 1280. Its cut lower edge must be hidden: below the frame, behind a foreground prop, or behind a table. Keep faces and hands above y 980.
- A whole doll: `height` 450 to 750, `grounded`, feet on the visible ground of the plate, `y` 900 to 1000.
- Two dolls: heads at a believable height difference, facing each other with `mirror` if needed. Never mirror a doll with writing on it.
- Match the light: it comes from the upper left, so avoid mirroring large dolls unless the shot needs it.

## Changing a picture

Only when code cannot solve it, such as a wrong hand. Change its `prompt` in `art-plan.json`, then run `node scripts/codex-images.mjs <job>`. It makes the changed picture and everything that refers to it, rewrites `art.ts` and prints sheets. It takes one to three minutes and the number of pictures is limited. Never edit `art.ts` or `art.json`.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`. `marimba` or `pluck` suits this style.
