# Silk style

Vietnamese silk painting: quiet, tender stories told close to one person. An independent style beside museum, cutaway and ukiyo. Reference: `docs/style/silk-reference.jpg` (our own render).

## What defines it

- **Washes, not outlines.** Every shape is a `Wash`: a base tone, a darker pool along its edge, a lifted light inside. Fine lines only for eyes, brows, nose and fingers.
- **People are drawn for this style.** Round calm face, lowered eyes, soft shoulders, clothes as one large wash. Do not use the engine's figure.
- **No visible joints.** A sleeve fades in from the shoulder and only becomes a shape of its own near the elbow.
- **Edges stay clean.** Softness is inside the shapes. Things far away get paler, not blurred.
- **Colour:** tea brown, umber, ink black, grey green, with a small touch of red. One warm light.
- **Silk threads** and faint drying marks lie over everything.
- **View:** third person, eye level.

## Kit: `src/style/silk`

- `SilkSheet { lines?, ground?, seal?, children }`: ground, threads, caption and seal. Children are SVG in 720 x 1280 pixels.
- `Wash { id, d, fill, pool?, lift?, at?, soft? }`: one shape. `id` must be unique in the picture.
- `SilkShot`, `SilkCaptions`: a shot with a camera and the captions of a whole video. See `docs/SILK_KIT.md`.
- `curve`, `tube` and the colours for new drawings.

`example/` holds one complete scene in a fish market, for reference only.

## Moving people

The character engine supplies joints only; washes, face and hands stay this style's own.

- `figureAt(pose, rest)` maps a baked pose to the seated woman: body, head and both arms.
- `MovingWoman { figure, hands, turn, open }`: sitting low, children lie over her lap and under her hands. `turn` slides the features across the face, `open` lifts the eyelids.
- A sleeve is two washes that fade in, at the shoulder and at the elbow. A solid copy lies behind the body, so an elbow outside the body's outline never turns transparent.
- `Hand { at, angle, curl, spread }` is seen from its back. Draw lines only in the gaps between fingers; lines round each finger look wrinkled.
- Let a raised hand touch what it is for. Held beside the shoulder it reads as waving.
- Move slowly and one thing at a time: a hand, then the eyes, then the other hand.

`example/tending.ts` and `example/TendingExample.tsx` are a complete 7 second scene (composition `SilkTending`).

## Limits

- She sits and faces us; only head, eyes and arms move. No walking, no profile, no view of the palm.
- The scarf does not give when she pulls it.
- Blurred washes cost more to render than flat shapes, so measure before a long video.
- One `MovingWoman` per picture.
- In the workflow, a job draws its own people and places by the method in `docs/SILK_KIT.md`; no full job has been made yet.
