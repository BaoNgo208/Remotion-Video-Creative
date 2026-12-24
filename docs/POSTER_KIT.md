# Poster kit reference

Everything a job needs from `src/style/poster`. From `creative/<job>/`, import it from `../../src/style/poster`, and `keyed`, `minJerk`, `bakePerformance`, `relaxedArm`, `standSteps`, `type Key` and `type Performance` from `../../src/characters/human` (`FEMALE` and `MALE` from `../../src/characters/human/look`). The included sources live inside the kit, so their imports begin with `./` or `../`; yours do not.

All coordinates are pixels of the 720 x 1280 frame, Y down. Points are `[x, y]` (`P`). Frames are local to the shot. `keyed(keys)(frame)` eases between `[frame, ...values]` keys and returns the values as an array.

## Shot

`PosterShot { camera?, ground?, children }`: `camera={(f) => ({ x, y, zoom })}` is the point in the middle of the frame, by default `{ x: 360, y: 640, zoom: 1 }`. `children` is SVG or `(f) => svg`. Draw the surroundings past the frame edges when the camera pans or zooms below 1. `PosterCaptions` is mounted for you; its red band covers about y 1070 to 1180.

```tsx
const Packing: React.FC = () => {
  const poses = useMemo(() => bakePerformance(packs), []);
  return (
    <PosterShot camera={(f) => ({ x: 360, y: 640 - f * 0.1, zoom: 1.05 })}>
      {(f) => <Kitchen>{/* people, table, props */}</Kitchen>}
    </PosterShot>
  );
};
```

## Drawing

- `POSTER`: `coral red wine`, `amber beam glow cream`, `wood bark`, `night deep dusk`, `green pine`, `skin tan clay hair`, `ice sea`. Use only these, in light and dark pairs.
- The place, props and story in `example/` belong to a fish market. They show the method and are not part of the kit: draw the place and props of your own topic. A table top at y 940 suits the figures below.

## Moving a person

1. Write a `Performance` in `performance.ts` for the body and head, and bake it once with `useMemo(() => bakePerformance(p), [])`. `figureAt(poses[frame], poses[0])` returns `{ body, head, arm }`. Frame 0 must be the pose in which the outline is drawn.
2. `warpPath(d, figure.body)` bends a torso path. Use absolute `M L H V Q C Z` commands only. Put everything of the head in `<g transform={figure.head}>`.
3. The simplest way to place a hand is on screen: key the wrist in pixels, then `const limb = { shoulder, elbow: bend(shoulder, wrist, upper, lower, side), wrist }` with `shoulder = figure.body([x, y])`. Keep the wrist nearer than `upper + lower`, look at the preview to choose `side`, and never let the arm fold tighter than 60 degrees between its two halves.
4. `figure.arm` gives the engine's own arm instead; its hand keys are in arm lengths and need fitting, so prefer step 3 for anything that must touch a target.

Every person is drawn in the same pixels as `Worker`: facing right, neck at [318, 578], shoulders at [245, 622] near and [392, 640] far, hem below y 940. Place, scale or mirror the finished person with one outer `<g transform>`; `translate(720 0) scale(-1 1)` makes them face left.

- `Worker { figure, tilt, load, hold, blink? }` is the fish seller with an ice scoop. For anyone else, copy its construction into your job and change the head, hair, clothes and colours. Two different people must differ in outline, not only in colour.
- `sleeve(limb, [55, 47, 29])` returns `{ whole, shade, cuff }`. Fill `whole` with the torso's light colour and `shade` with its dark one. Upper and lower arm are about 180 long.
- `Fist` holds a handle that runs along x through its centre: place it with `gripAt(limb, tilt)` and rotate by `tilt`. Fill the gap to the cuff with a quad to `HEEL`, as `Worker` does. `RimHand` goes behind an edge and `RimFingers` in front of it.
- Any other hand (open, pointing, waving) you draw yourself with separate fingers and a thumb, in `skin` with `tan` for the shaded side.

## Music

`creative/<job>/music.json`: `{ "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck", "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }`. Two to 32 chords, each a root with an optional `m`, `maj7`, `m7`, `7`, `sus2` or `sus4`. Intensity is `[frame, 0..1]`. `pluck` or `marimba` suits this style.
