# Silk kit reference

Everything a job needs from `src/style/silk`. From `creative/<job>/`, import it from `../../src/style/silk`, and `keyed`, `minJerk`, `bakePerformance`, `relaxedArm`, `standSteps`, `type Key` and `type Performance` from `../../src/characters/human` (`FEMALE` and `MALE` from `../../src/characters/human/look`). The included sources live inside the kit, so their imports begin with `./` or `../`; yours do not.

All coordinates are pixels of the 720 x 1280 frame, Y down. Points are `[x, y]` (`P`). Frames are local to the shot. `keyed(keys)(frame)` eases between `[frame, ...values]` keys and returns the values as an array.

## Shot

`SilkShot { camera?, ground?, children }`: `camera={(f) => ({ x, y, zoom })}` is the point in the middle of the frame, by default `{ x: 360, y: 640, zoom: 1 }`. Move slowly, between 1 and 1.5. `ground` is three colours from top to bottom; keep the lowest one light, because the captions are dark. `children` is SVG or `(f) => svg`. `SilkCaptions` is mounted for you, about y 1050 to 1160.

## Drawing

- `Wash { id, d, fill, pool?, lift?, at?, soft? }`: one painted shape. `id` must be unique in the shot. Blurs cost render time, so use at most about 40 washes in a shot and group small details as plain paths.
- `curve(points)`: smooth closed path. `tube([[point, halfWidth], ...])`: soft limb or stem.
- `INK UMBER SKIN ROSE BROWN`.
- The place, props and story in `example/` belong to a fish market. They show the method and are not part of the kit: draw the place and props of your own topic.

## Moving a person

1. Write a `Performance` in `performance.ts` for the body and head, and bake it once with `useMemo(() => bakePerformance(p), [])`. `figureAt(poses[frame], poses[0])` returns `{ body, head, arm }`. Frame 0 must be the pose in which the outline is drawn.
2. `warpPath(d, figure.body)` bends a torso path. Use absolute `M L H V Q C Z` commands only. Put everything of the head in `<g transform={figure.head}>`.
3. The simplest way to place a hand is on screen: key the wrist in pixels, then `const limb = { shoulder, elbow: bend(shoulder, wrist, upper, lower, side), wrist }` with `shoulder = figure.body([x, y])`. Keep the wrist nearer than `upper + lower`, look at the preview to choose `side`, and never let the arm fold tighter than 60 degrees between its two halves.
4. `figure.arm` gives the engine's own arm instead; its hand keys are in arm lengths and need fitting, so prefer step 3 for anything that must touch a target.

Every person is drawn in the same pixels as `MovingWoman`: sitting, facing us, neck at [352, 540], shoulders at [240, 632] and [464, 632]. Place or scale the finished person with one outer `<g transform>`. Side `R` is on the left of the picture.

- `MovingWoman { figure, hands, turn, open, children }`: brown blouse, black headscarf. `figure` may be `{ ...figureAt(...), arm: (side) => limb }` with your own limbs. `children` lie over the lap and under the hands. Use one per shot.
- `Head { turn?, open? }`: her face. `turn` -1 to 1, `open` 0 lowered eyes to 1 open.
- `Hand { id, at, angle, curl, spread, thumb, fill? }`: seen from its back. `angle` is the direction of the fingers on screen, 90 is down. `thumb` is 1 for her left hand and -1 for her right.
- For anyone else, copy the construction into your job and change hair, headwear, clothes and age. A new face keeps the calm oval, lowered eyes and thin lines of `Head`.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`. `piano` with a bpm of 60 to 76 suits this style.
