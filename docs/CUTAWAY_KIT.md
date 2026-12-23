# Cutaway kit reference

Everything a job needs from `src/style/cutaway`, so its source does not have to be read. From `creative/<job>/`, import from `../../src/style/cutaway`. All coordinates are pixels of the 720 x 1280 frame, Y down. Points are `[x, y]` (`Pt`). Frames are local to the shot. Progress values run from 0 to 1.

## Shot

`CutawayShot { camera?, tone?, children, overlay? }`

- `camera={(f) => ({ x, y, zoom })}`: the point shown in the middle of the frame. Default `{ x: 360, y: 640, zoom: 1 }`. When zoom is below 1, draw the surroundings past the frame edges.
- `tone`: `"cool"` (default), `"warm"`, `"leaf"` or `"night"` background.
- `children` and `overlay` are SVG or `(f) => svg`. `overlay` ignores the camera: use it for labels and arrows in moving shots.

## Object and place

- `Cutaway { face, center, ground, depth, skin, rim, inside, inset?, open?, marks?, children }`: a solid body cut open. `face` is a closed path of the cut; the body runs from it along `depth`, for example `[252, -58]`. `center` is the middle of the face and `ground` the Y it stands on. `skin` is four colours from top to bottom, `rim` the crust or peel, `inside` two colours. `open` 0 is whole, 1 is cut. `marks` are drawn on the body, `children` on the cut face and clipped to it. The front piece moves opposite to `depth` and needs about a third of `depth` free on that side.
- `Pores { spots, dark, light }` with `scatter({ seed, count, box, min, max, gap?, inside? })`: holes, grains, cells or bubbles that do not overlap. Call `scatter` outside components.
- `Strata { x, y, width, layers: [{ height, color, light? }], wobble? }`: flat layers such as skin, soil, rock or a wall.
- `Surface { back, front, top?, shine?, edge?, below? }`: shelf, table or ground, drawn wider than the frame.
- `SoftShadow { d, opacity?, blur? }`: a blurred path under an object.
- `Gauge { at, level, text, color? }`: thermometer, 38 px wide and 170 px high from `at` downward.

Other objects are plain SVG in the same shape language.

## Lens

`Lens { from, x?, y?, r?, grow?, split?, colors?, children }`: `from` is the spot on the object. The default window is centred on `[360, 338]` with radius 262. `grow` opens it out of the spot. Draw children at their final place; they are clipped and scaled with the window. `split` adds the middle line and tints the right half; keep each side's content on its side.

- `Chain { line, color?, dark?, size? }`: beads on a line, for molecules or strings of cells.
- `tangle(seed, box, points = 64, step = 6)`: a loose curl. `wave(from, to, points = 64, size = 7, phase = 0)`: a tidy line. `blend(a, b, t)`: morph between two lines with the same number of points.
- `along(line, u)`: the point at share `u` of a line, for things that flow along a path: `along(path, (f / 90 + i / 12) % 1)`.
- `Drop { at, s?, opacity?, color?, dark? }`: a water drop, 30 px high.

## Labels and arrows

- `Label { at, text, plate?: "cream"|"ink"|"gold"|"red", show? }`: centred on `at`, 44 px high, about 13 px per character plus 40.
- `Arrow { from, to, bend?, draw?, color?, head? }`: draws itself. Positive `bend` bulges to the right of a downward arrow; use the opposite sign for the other side. `head={false}` gives a leader line.

## Motion and colour

- `ramp(f, from, to)`: smooth 0 to 1. `lerp`, `clamp`, `drift(f, seed)`: slow life of about -1 to 1. `seeded(seed)`: repeatable random numbers.
- `CUT`: `ink`, `cream`, `red`, `gold`, `water`, `cold`, `leaf`.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`. `marimba` or `pluck` suits this style.
