# Museum kit reference

Everything a job needs from the engine, so its source does not have to be read. From `creative/<job>/`, import people and curves from `../../src/characters/human` and the rest from `../../src/style/museum`.

## Units

Metres, Y up, 30 fps, frames local to the shot. +X is screen right, +Z is toward the camera. Yaw 0 faces the camera, 90 screen right, 180 the back wall, 270 (or -90) screen left. Scenery SVG is in centimetres with Y down from the floor line: a 90 cm table is `y="-90"`.

`Key` is `readonly [frame, ...values]`. Tracks ease between keys and hold their end values.

## Shot

```tsx
<MuseumShot camera={StageCamera | (f) => StageCamera}
  cast={[{ performance, look }]}          // at most 4, fixed for the shot
  backdrop={(p, f) => svg}                // behind people
  foreground={(p, f) => svg}              // in front of people
  air={{ beams: 0.6, beamColor, motes: true, vignette: 0.6 }}
  shadowOpacity={0.42} reflectionOpacity={0.2} />
```

- `lens(x, field, floor, eyeY = 1.34)`: wide 2.4 to 3.2 with floor -0.75; medium 1.4 to 2 with floor about 0.2; close 0.9 to 1.2 with floor about 0.6. An object insert may go to 0.5 with an empty cast.
- `ramp(f, from, to)`: smooth 0 to 1. `clamp`, `lerp`, `drift(f, seed)`: slow life of about -1 to 1.
- `p.plane(z)`: SVG transform for a plane at depth z. `p.point(x, y, z)`: metres to screen pixels.
- Depths: back wall -1.4, objects behind people -0.8, people 0, foreground 0.35 to 0.8.

## Scenery

- `LightPool {cx, cy, rx, ry, color?, strength?}`, `ShadowFall {x, y, width, height, strength?}`, `ContactShadow {cx?, rx}`: centimetres, inside a plane.
- `PerspectiveFloor {p, back, base, dark, line, pattern?: "tiles"|"planks"|"plain", size?, lightX?}`: outside any plane.
- `Slab {p, x0, x1, h, zb, zf, top, glow?, edge, lip, thick?, grain?}`: table or counter top in true perspective. x, h, z in metres.
- `At {p, x, h?, z, s?}` with a child `(t) => svg`: stands a prop on a surface. `t` is the flattening of a round rim there, so a cup rim is `<ellipse rx={r} ry={r * t} />`.
- `Hold {p, at, rotate?, s?}`: draws in centimetres around a world point. `at={palmAt(performance, "R", f)}` keeps a prop in a hand; `poseAt(performance, f)` gives every joint, such as `headCenter`.
- `Steam {frame, w?, h?, y?, opacity?}`, `range(from, to, step)`, `mix(a, b, t)`, `shade(hex, amount?)`, `light(hex, amount?)` for `#rrggbb` colours.

## People

`dress({ build: "female"|"male", garment: "shirt"|"sweater"|"jacket"|"coat"|"apron", main, accent, trousers, shoe?, skin?, hair?, haircut?: "bob"|"short", tie?, scarf?: {base, stripe}, glasses?, beard?, age? })`. `accent` is the shirt under a jacket, the apron cloth, the sweater band or the buttons. `age` is 0 to 1.

```ts
const desk: Spot = { build: "male", at: [0.05, -0.14], yaw: 6 };   // at = [x, z]
const reach = (side: Side, target: V3) => aim(desk.build, desk.at, desk.yaw, side, target);
export const thinks = stand(desk, 131, 3, {                        // spot, frames, seed, acting
  weight: sway(desk, [[10, -0.02], [92, 0.03]]),
  head: [[0, -22, 20, 0], [62, 0, 2, 0]],                          // yaw, pitch (+ down), roll
  gaze: [[0, -0.3, -0.4], [54, 0.1, 0.1]],                         // horizontal, vertical (+ up)
  chestYaw: [[0, 0], [40, -10]], chestLean: [[0, 3, 0]],           // lean: pitch, roll
  face: [[0, 0, 0, 0], [62, 0.7, 0.1, 0.15]],                      // brow, smile, mouth
  arms: {
    R: arm([[0, HANG, "hang"], [20, reach("R", [-0.3, 1.07, 0.22]), "rest"]]),
    L: arm([[0, HIP, "hip"]]),
  },
  blinks: [8, 58, 114],
});

const w = enter({ build: "male", from: [-1.55, -0.2], to: [0.05, -0.2], start: -4 });
export const arrives = createPerformance(w.yaw, {
  duration: 120, proportions: BODY.male, steps: w.steps, weight: w.weight, seed: 4,
  arms: { L: arm([[0, HANG, "hang"]], w.swing), R: arm([[0, HANG, "hang"]], w.swing, 0.9) },
  head: [[0, w.yaw, 0, 0], [w.end, 50, 0, 0]],
});
```

- `aim` turns a world point `[x, y, z]` into a hand key; it stops at 0.9 of the arm length. The palm lands about 8 cm beyond the wrist, so aim a little short.
- Arm styles: `hang`, `open` (offering), `point`, `hip`, `rest` (on a table), `level` (flat palm down), `grip`, `cup` (around a cup), `heart` (on the chest), `steady`, `egg` and `show` (small object held up), `wave`.
- Other channels: `pelvisYaw [f, yaw]`, `crouch [f, metres]`. To turn a standing person, move gaze and head first, then chest, pelvis and pivot steps a few frames apart.
- The body turns only as far as the feet allow: head within 70 degrees of the chest, chest within 35 of the pelvis, pelvis within 55 of each foot.
- Elbows bend at most 120 degrees and hand keys that jump need at least 12 to 16 frames between them. A raised forearm that leans toward the camera turns dark: use `show`, `egg` or `wave`, whose elbow points forward.
- People are 165 to 178 cm tall. Shoulders are at 1.29 m (female) and 1.35 m (male), so tables at 0.9 to 1.05 m work.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`.
