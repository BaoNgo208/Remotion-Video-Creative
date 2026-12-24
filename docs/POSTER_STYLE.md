# Poster style

Flat geometric posters: bright, quick to read, with faces. An independent style beside museum, cutaway and ukiyo. Reference: `docs/style/poster-reference.jpg` (our own render).

## What defines it

- **Flat planes only.** No outline, gradient, blur, shadow or texture.
- **Form is two planes:** one light, one darker on the side away from the light. Take both from `POSTER`: `red`/`wine`, `green`/`pine`, `skin`/`tan`, `cream`/`amber`.
- **People are drawn for this style.** Profile with a straight nose, small features, broad shoulders, long limbs. Do not use the engine's figure.
- **No visible joints.** Sleeve and torso share the same light plane at the shoulder; only the shade under the arm separates them.
- **Light is a shape.** The lamp's beam is a wedge of two yellows.
- **Few colours:** deep teal night, coral, green, cream and yellow. Large plain areas around the person.
- **View:** third person, eye level.

## Kit: `src/style/poster`

- `PosterFrame { lines?, ground?, band?, children }`: ground and caption band (y 1050 to 1170). Children are SVG in 720 x 1280 pixels.
- `PosterShot`, `PosterCaptions`: a shot with a camera and the captions of a whole video. See `docs/POSTER_KIT.md`.
- `POSTER`: the colours.

`example/` holds one complete scene in a fish market, for reference only.

## Moving people

The character engine supplies joints only; the planes are ours. `example/ScoopExample.tsx` (composition `PosterScoop`) is the working example.

1. Write a `Performance` as in `docs/CHARACTER_ANIMATION.md`, facing about 60 to 80 degrees, and bake it. `example/scooping.ts` shows one.
2. `figureAt(pose, rest)` maps joints to the drawing. `rest` is the pose the still drawing shows. It gives `body` (bends the torso), `head` (one rigid piece) and `arm(side)`.
3. `warpPath(d, figure.body)` bends a torso shape. Shapes that share an edge must share its points, or a corner shows when she leans.
4. `sleeve(limb, widths)` draws an arm as one plane, round outside the elbow and creased inside, plus its shaded forearm. Give the top the torso's light colour, so there is no seam at the shoulder.
5. `bend` finds the elbow of a hand that stays put, such as one resting on a rim.

`Worker { figure, tilt, load, hold, blink }` is the seller built this way.

Hands (`Hands.tsx`) are drawn, not computed:

- Always show separate fingers and the thumb. A plain rounded lump does not read as a hand.
- `Fist` and the tool share one frame and turn about the wrist (`gripAt`). A tool needs a visible handle between the hand and its working end.
- Keep the wrist within about 40 degrees of the forearm. When a tool points down, swing the elbow outwards with the `elbow` track instead of bending the wrist.
- A hand holding a rim is two pieces: `RimHand` behind the object, `RimFingers` in front of it. Leave room for the other hand's tool.

## Limits

- One person, seen from one side: turning towards the camera needs new drawings of the head and torso.
- Two hands: a fist round a handle and a hand over a rim. Pointing, waving or an open palm each need a drawn hand.
- Upper body only, behind a table; legs and walking are not drawn. One place.
- In the workflow, a job draws its own people and places by the method in `docs/POSTER_KIT.md`; no full job has been made yet.
