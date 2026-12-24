# Backlit kit reference

Everything a job needs from `src/style/backlit`. From `creative/<job>/`, import it from `../../src/style/backlit`, and `keyed`, `minJerk`, `bakePerformance`, `relaxedArm`, `standSteps`, `type Key` and `type Performance` from `../../src/characters/human` (`FEMALE` and `MALE` from `../../src/characters/human/look`). The included sources live inside the kit, so their imports begin with `./` or `../`; yours do not.

All coordinates are pixels of the 720 x 1280 frame, Y down. Points are `[x, y]` (`P`). Frames are local to the shot. `keyed(keys)(frame)` eases between `[frame, ...values]` keys and returns the values as an array.

## Shot

`BacklitShot { camera?, behind?, children }`: `camera={(f) => ({ x, zoom })}` turns about the ground line at y 1012, by default `{ x: 360, zoom: 1 }`; stay between 1 and 1.5. `behind` is the distance and is not reflected. `children` stand on y 1012 and are reflected automatically. Both are SVG or `(f) => svg`. `BacklitCaptions` is mounted for you, about y 1050 to 1160.

## Drawing

- `Shadow { dx, children }`: gives bare shapes their lit rim. `dx` is -4 when the light is to the right of the figure, 4 when it is to the left, 0 when it is behind. Shapes inside have no fill or stroke colour of their own; use `strokeWidth={0}` on filled ones and `fill="none"` on lines.
- `DARK` and `RIM`. Distance is colour: `#e8645f` far, `#a8386a` nearer, `#6a2462` nearest.
- The place, props and story in `example/` belong to a fish market. They show the method and are not part of the kit: draw the place and props of your own topic.

## Moving a person

1. Write a `Performance` in `performance.ts` for the body and head, and bake it once with `useMemo(() => bakePerformance(p), [])`. `figureAt(poses[frame], poses[0], build)` returns `{ body, head, arm }`. Frame 0 must be the pose in which the outline is drawn.
2. `warpPath(d, figure.body)` bends a torso path. Use absolute `M L H V Q C Z` commands only. Put everything of the head in `<g transform={figure.head}>`.
3. The simplest way to place a hand is on screen: key the wrist in pixels, then `const limb = { shoulder, elbow: bend(shoulder, wrist, upper, lower, side), wrist }` with `shoulder = figure.body([x, y])`. Keep the wrist nearer than `upper + lower`, look at the preview to choose `side`, and never let the arm fold tighter than 60 degrees between its two halves.
4. `figure.arm` gives the engine's own arm instead; its hand keys are in arm lengths and need fitting, so prefer step 3 for anything that must touch a target.

People stand on y 1012, adults about 610 px high, a child about 270. `build` is a `Build`: `{ metre, neck, hips, ground, side, shoulder, sleeve, hand }`. `SELLER_BUILD`, `BUYER_BUILD` and `CHILD_BUILD` belong to the outlines `SELLER`, `BUYER` and `CHILD`, which are `{ head, body }` lists of paths; the arm is drawn by the moving person.

- `MovingSeller`, `MovingBuyer`, `MovingChild { figure, hand, pinch }`. `figure` may be `{ ...figureAt(...), arm: limb }` with your own limb. Place a person elsewhere with an outer `<g transform>` inside `Shadow`.
- `handAt(limb, build, bend, palm)` returns the frame of a hand; `inHand(frame, PINCH)` is the point between thumb and finger and `inHand(frame, TIP)` the fingertip, in pixels. Hang held things from it.
- `Hand { frame, pinch }`: 0 open, 1 pinching. `taper(a, b, ra, rb)`: one round-ended limb piece; pieces melt together.
- For anyone else, draw a new profile and body in the same way. Everyone in a shot needs a different outline: hat, hair, bag, height or build.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`. `piano` or `pluck` suits this style.
