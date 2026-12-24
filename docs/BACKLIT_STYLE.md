# Backlit style

People as solid shadows against a glowing sky: emotion, meetings and partings, several people at once. An independent style beside museum, cutaway and ukiyo. Reference: `docs/style/backlit-reference.jpg` (our own render).

## What defines it

- **People are one dark shape.** No face, no inner lines, no clothing detail. Pose, profile and hands tell the story, so noses, chins and fingers must read clearly.
- **A thin lit rim** on the side facing the lamp, nowhere else.
- **All colour is in the light:** indigo, magenta, coral and gold behind the figures.
- **Depth is colour.** Far layers are close to the sky's colour, near ones close to the shadow.
- **Keep figures apart.** Two overlapping shadows become one blob; leave sky between them, and give each a different outline (hat, bun, basket, height).
- **Wet ground** mirrors everyone.
- **View:** third person, eye level, whole figure.

## Kit: `src/style/backlit`

- `BacklitFrame { lines?, behind?, children }`: sky, ground at y = 1012, reflections and caption. Children are SVG in 720 x 1280 pixels and are mirrored automatically.
- `Shadow { dx }`: gives bare shapes their rim. -4 when the lamp is to the right, 4 when it is to the left, 0 when it is behind.
- `BacklitShot`, `BacklitCaptions`: a shot with a camera and the captions of a whole video. See `docs/BACKLIT_KIT.md`.

`example/` holds one complete scene in a fish market, for reference only.

## Moving people

The character engine supplies joints only; the outlines stay this style's own.

- `figureAt(pose, rest, build)` maps a baked pose to the drawing: feet stay planted, hips and chest carry the outline, the head turns about the neck.
- `MovingSeller`, `MovingBuyer`, `MovingChild { figure, hand, pinch }` use the outlines in `shapes.ts`.
- `handAt` places the hand on the wrist and `Hand { frame, pinch }` draws it: 0 is open, 1 is thumb and forefinger together. Fingers need light between them, so check them enlarged in every pose.
- Keep a moving hand clear of faces, bodies and props. In front of another shadow it disappears.
- Point a reaching arm diagonally at the thing. A forearm straight up reads as waving.

`example/handover.ts` and `example/HandoverExample.tsx` are a complete 5 second scene (composition `BacklitHandover`).

## Limits

- People stand and use one arm. No walking, turning round or second hand yet.
- Three people, one place. Eyes and mouths cannot act; use the head and hands.
- In the workflow, a job draws its own people and places by the method in `docs/BACKLIT_KIT.md`; no full job has been made yet.
