# Paper-cut kit reference

Everything a job needs, so the source does not have to be read. From `creative/<job>/`, import paper parts and variants from `../../src/style/angway/paper-cut`, the helpers below from `../../src/style/museum`, engine types and curves from `../../src/characters/human`, and crowds from `../../src/crowd`. The example at the end lives deeper in the project, so its import paths differ.

## Units

Metres, Y up, 30 fps, frames local to the shot. +X is screen right, +Z is toward the camera. Yaw 0 faces the camera, 90 screen right, 180 the back wall, -90 screen left. Scenery SVG is in centimetres with Y down from the floor line: a 90 cm table is at `y = -90`. `Key` is `readonly [frame, ...values]`; tracks ease between keys and hold their end values.

## Shot

```tsx
<PaperShot variant={doiSong}              // doiSong | dinhHuong | thienNguyen: the pillar of this job
  camera={StageCamera | (f) => StageCamera}
  cast={[{ performance, look }]}          // fixed for the shot; leave out for a shot of objects
  backdrop={(p, f) => svg}                // behind people
  foreground={(p, f) => svg} />           // in front of people
```

- Leave `lines` out: `index.tsx` already shows the narration on a paper tag at y 1010 to 1160 px.
- `lens(x, field, floor, eyeY)` with `variant.eye`: wide 2.4 to 3.3 with floor about -0.8; medium 1.5 to 2 with floor -0.2 to 0.2; close 0.9 to 1.2 with floor about 0.6. An object insert may go to 0.5.
- `ramp(f, from, to)`: smooth 0 to 1. `clamp`, `lerp`, `drift(f, seed)`: slow life of about -1 to 1.
- `p.plane(z)`: SVG transform for a plane at depth z. `p.point(x, y, z)`: metres to screen pixels. `p.unit`: pixels per metre at depth 0.
- Depths: sky and far shapes -2.4 to -7, walls -1.4 to -0.6, objects behind people -0.8, people 0, foreground 0.35 to 0.8.

## Paper

- `Paper {id, d, fill, anchor?, lift?}`: one sheet with shadow, lit edge and grain. `id` must be unique within the shot. `lift` is the shadow depth: 1.5 to 3 for small parts, 5 for large sheets. Give sheets that move in screen pixels an `anchor` that moves with them.
- `cut(points, seed, jitter = 2.4)`: hand-cut outline from `[x, y]` corners. Use jitter 0.6 to 1 for shapes under 60 cm. `poly(points)`: the same without snips. Curves may be plain path strings.
- Small marks such as eyes, seams, wet glints or string may be plain SVG on top of a sheet.
- Each sheet costs a blurred shadow, so use at most about 60 sheets in a shot.
- `variant` colours: `base, sky, far, ground, wood, card, ink, accent`. Mix in two or three more flat colours that suit the place.

## Signatures, one for each pillar

- `Recall {x, y, r, progress}` (doiSong): a drawn ring in screen pixels that calls the key object back near the end.
- `ChoiceCard {id, x, y, label, picked?, dimmed?, children}` (dinhHuong): one of two options, in a plane, 60 by 68 cm. `children` is a small drawing about 35 cm high. Label of at most 11 characters.
- `EmptySpot {x, opacity}` (thienNguyen): a dashed person in a plane, faded out as someone takes the place.

## People

`dress({ build: "female"|"male", garment: "shirt"|"sweater"|"jacket"|"coat"|"apron", main, accent, trousers, shoe?, skin?, hair?, haircut?: "bob"|"short", tie?, scarf?: {base, stripe}, glasses?, beard?, age? })`. `age` is 0 to 1.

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

- `aim` turns a world point into a hand key; it stops at 0.9 of the arm length. The palm lands about 8 cm beyond the wrist, so aim a little short.
- Arm styles: `hang`, `open` (offering), `point`, `hip`, `rest` (on a table), `level` (flat palm down), `grip`, `cup`, `heart`, `steady`, `egg` and `show` (small object held up), `wave`.
- The body turns only as far as the feet allow: head within 70 degrees of the chest, chest within 35 of the pelvis, pelvis within 55 of each foot. Elbows bend at most 120 degrees; hand keys that jump need 12 to 16 frames between them.
- People are 165 to 178 cm tall, so tables at 0.9 to 1.05 m work.
- `Hold {p, at, rotate?, s?}` draws in centimetres around a world point; `at={palmAt(performance, "R", f)}` keeps a paper prop in a hand. To carry something, use the `open` arm style and rest the prop on the real palm: draw it standing on y = 0 and pass `at={{ x: h.x, y: h.y + 0.004, z: h.z + 0.04 }}` with `h = palmAt(performance, side, f)`, so the whole hand shows below it. With two hands, take the middle of both palms. For a handover, blend from one person's palm to the other's over 8 to 12 frames while both hands are there. Never draw a hand, fingers or a wrist yourself: they do not match the engine's. `poseAt(performance, f)` gives every joint, such as `headCenter`.

## Crowds, mainly for thienNguyen

- `FarCrowd {seed, frame, count, from, to, colors}`: flat paper people inside a far plane, from and to in centimetres.
- `createCrowd({ seed, duration, count, area: {x: [a, b], z: [a, b]}, actions: ("work"|"talk"|"stand"|"look")[], spacing, focus?: [x, z], avoid?: [[x, z]] })` returns actors to spread into `cast`. Keep it to about 10 people in a shot and list farther people first. Create it once, outside the component.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`.
