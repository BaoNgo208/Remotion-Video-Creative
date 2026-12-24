# Character animation: `MuseumVisit`

A 15-second Creative Mode composition (720 × 1280, 30 FPS, 450 frames). The reusable rig is in `src/characters/human/`; the scene and choreography are in `src/creative/museum-visit/`.

```powershell
npx remotion render MuseumVisit out/museum-visit.mp4 --scale=1 --gl=angle
node scripts/check-motion.mjs
```

`--scale=1` gives 720 × 1280 (the project default is 1.5×). `--gl=angle` uses the GPU on Windows; the default renderer also works.

## Technique

The movement is solved on a 3D skeleton and drawn as inked 2D cel art, so turns keep correct proportions at every angle.

1. **Footsteps first.** The choreography lists footfalls (position, heading, strike and lift frames). A planted foot is locked to its footprint and rocks from heel to sole to ball. Swing paths inherit the push-off and landing velocities.
2. **Body from feet.** The pelvis path is a C2 spline through double support and mid-stance, which produces the weight transfer. Pelvis height is limited by leg reach.
3. **Legs and arms by two-bone IK**, with fixed bone lengths and one-way hinges. The walking arm swing is forward kinematics driven by the actual lead of the opposite foot, then blended into authored hand paths. Hands are kept outside the hips and coat.
4. **Layered acting.** Eyes, head, chest, pelvis and feet have separate offset tracks, so the turn starts at the eyes and ends at the feet.
5. **Follow-through.** Damped springs and a small Verlet chain move the hair, coat hem, wrists and scarf.
6. **Drawing.** Limbs and clothes are continuous lofted surfaces rebuilt each frame, with painted textures, three-tone shading and ink contours. The SVG museum uses the same camera.

The performance is baked once from frame 0, then every frame is a lookup. There is no wall-clock timing or unseeded randomness.

## Reuse in another video

From `creative/<job>/index.tsx`, import `../../src/characters/human`. Put performances in `creative/<job>/performance.ts`:

```tsx
const walk = walkSteps({ from: [-1.7, 0], to: [0.6, 0.15], start: 8 });
const swing = [[0, 0], [16, 1], [walk.end - 14, 1], [walk.end + 12, 0]] as const;
export const walker = createPerformance(walk.yaw, {
  duration: 150, // frames of this shot
  steps: walk.steps,
  weight: walk.weight,
  arms: { L: relaxedArm(swing), R: relaxedArm(swing, 0.9) },
  head: [[0, walk.yaw, 0, 0], [90, walk.yaw, 0, 0], [110, 40, -8, 4]],
});

// In the shot component, with the Sequence-local frame:
const poses = useMemo(() => bakePerformance(walker), []);
const pose = poses[Math.min(frame, poses.length - 1)];
<CharacterStage camera={camera} characters={[{ look: VISITOR, proportions: walker.proportions, pose }]} />;
```

Units and axes: metres, Y up, 30 FPS. Yaw 0 faces the camera, 90 screen right, 180 the back wall, 270 screen left. Hands are `[frame, out, up, forward]` in arm lengths from the shoulder; hanging is about `0.14, -0.965, 0.07`. Keep hand length at or below 0.99. Fingers are `[frame, thumb, index, middle, ring, little]`, 0 open to 1 fist.

- **Footsteps** drive everything. Never move a character by translating the stage or the pose. Lift one foot at a time, and keep turns under about 50 degrees per step. `src/creative/museum-visit/performance.ts` shows a full walk, stop, turn and point.
- **Turns:** gaze and head first, then `chestYaw`, `pelvisYaw` and pivot steps a few frames apart.
- **Camera:** `projector(camera, width, height)` gives `point` and `plane` transforms so SVG scenery shares the perspective. `distance = field / 0.375` is the default lens; fields from 1.2 to 3.4 metres look best. A close-up is a smaller field with a raised `floor`.
- **Costume:** spread `VISITOR` or `CURATOR` and change colours, `torso` profile, `paintTorso`, hair, beard, glasses or scarf. For period costume, hats, props or another ink and shading style, copy `src/characters/human` to `creative/<job>/human` and edit that copy.
- **Another art style:** `bakePerformance` is independent of the drawing. Draw your own SVG skin or silhouette from the joints in `Pose`, projected with `projector`.
- **Cast:** keep the list of characters fixed while a stage is mounted; use one `CharacterStage` per shot for all its characters, and at most about four.

`node scripts/check-motion.mjs creative/<job>/performance.ts` checks every exported performance.

## Holding things

A held prop is a 3D object in the character's own scene, so fingers cover its handle and it turns with the wrist. Do not draw held objects as flat SVG on top of the hand.

- Build the object with `addInked` and `toon`. Prop space is in metres: origin in the palm, +X along the handle out of the thumb side, +Y out of the palm.
- Pass it to the stage as `held: [{ side: "R", grip: "handle", object }]`. Create the object once with `useMemo`.
- Set the fingers with `fingers: [gripFingers("handle")]`. Grips: `handle`, `cup`, `pinch`, `support`.
- Steer a tool with the arm track's `aim`: `[frame, x, y, z]`, the world direction the handle should point. It replaces `palm`. Keep it away from parallel to the forearm, where the roll is undefined.
- `gripMatrix(pose.arms.R, "R", "handle", look.handScale)` gives the prop's world transform, for effects that leave the tool.

`src/creative/angway/paper-cut/doi-song` is a working example. There is no two-handed grip and no finger collision yet.

## Crowds

Build a crowd in three depth layers:

1. Two to four authored main characters in front.
2. Generated extras in the middle with `createCrowd` from `src/crowd`. It returns `{ performance, look }` items that `MuseumShot` takes as `cast`. Give a seed, duration, count and floor area; people vary in clothes, skin, hair, age and height, and loop `stand`, `talk`, `look` or `work`. `avoid` keeps spots free, `walkers` adds one passer-by per lane.
3. `FarCrowd` cut-paper shapes in a scenery plane for the distance.

Only neighbours inside one `createCrowd` call are spaced apart, so give each call its own area. Walkers do not avoid anyone: keep their lanes outside standing areas. Height, width, head shape, hair and headwear differ per person, including children; pass `first` when a scene makes several calls. Faces vary through the optional `look.head.face` (eye size, lid, spacing and tilt, crease, brows, nose width, mouth and lips, blush, freckles, mole, moustache) and through the jaw and chin of `head.contour`. Hats and packs are `worn` props (`anchor: "head" | "chest"`) on a stage character. `src/creative/angway/paper-cut/thien-nguyen` is a working example.

## Limitations

- Choreography is authored in TypeScript; computed poses are not editable in Studio.
- Footsteps, pivots and weight-shift keys are placed by hand. `walkSteps` plans straight walks only; there is no running, stairs, sitting or riding gait.
- Cloth is an approximation. There is no general garment or finger collision.
- Faces have blinks, gaze, brows, smile and mouth opening, but no lip sync.

Possible next steps: motion-capture import, curved paths and running, lip sync, and footstep and room audio.
