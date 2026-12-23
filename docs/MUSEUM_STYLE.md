# Museum style

The look of `out/museum-visit.mp4`, usable for any topic. References: `docs/style/museum-reference.jpg` (the original) and `docs/style/street-reference.jpg` (the same style in a street, made only with the kit).

## What defines it

- **People:** the rigged characters of `src/characters/human`: real proportions, thin dark-plum ink, soft cel shading, warm skin, small faces. No round cartoon heads, dot eyes, thick outlines, limbs drawn in SVG, stickers or floating portraits.
- **Places:** a frontal room or facade parallel to the screen, a receding floor and one or two objects at other depths. Real architecture with trim, wear and pattern. Never an empty gradient, sunburst or flat colour card.
- **Shape language for objects:** no outline. Each object has a base colour, a darker plane on its right side, a thin cream highlight on the top or left edge, a few inner details, and a contact shadow.
- **Light:** warm lamp or low sun pooling on the main subject, walls falling to plum at the top, slanted beams, sparse dust, a plum vignette.
- **Colour:** muted and warm. Walls in wine, terracotta, ochre, olive or dusty teal; trim in cream and brass; one saturated accent. Shadows go to plum `#2a1530`, lights to cream `#ffe9b8`, never to grey, black or pure white.
- **Camera:** eye level, verticals stay vertical. Slow truck or dolly of 0.05 to 0.3 m within a shot, or still. No whip pans, spins, shakes or bounces.
- **Pace:** calm shots of 3 to 7 seconds joined by plain cuts, usually alternating wide, medium and closer views of the same place.
- **Movement:** people walk, stop, look, turn, react and gesture. Something always lives in the frame, but nothing jiggles.

## Kit: `src/style/museum`

- `MuseumShot`: one shot. `camera` (value or function of the local frame), `cast`, `backdrop(p, frame)`, `foreground(p, frame)`, `air`. Mount it inside a `<Sequence>`.
- `lens(x, field, floor, y?)`: the camera. `field` is the visible width in metres. Wide 2.4 to 3.2, medium 1.4 to 2, close 0.9 to 1.2. `floor` is the height of the bottom frame edge: about -0.75 when wide, 0.6 when close.
- `dress({...})`: a new character. Garments `shirt`, `sweater`, `jacket`, `coat`, `apron`; haircuts `bob`, `short`; optional glasses, beard, scarf, tie, skin, hair, age. `BODY.female` and `BODY.male` are the matching proportions.
- `LightPool`, `ShadowFall`, `ContactShadow`, `PerspectiveFloor`, `Air`: the light and the ground.
- `MuseumCaptions`: captions, once above all shots. `mix`, `shade`, `light`: colours.

Scenery is SVG in centimetres, Y down from the floor line, placed with `p.plane(z)`: the back wall around z = -1.4, objects behind people around -0.8, people at 0, a foreground object around 0.35 to 0.8. A 90 cm table is `y="-90"`. People are about 165 to 178 cm tall.

`src/style/museum/StreetExample.tsx` is a complete two-shot example. `src/creative/museum-visit` shows richer walls, paintings and a full walk, stop, turn and point. `docs/CHARACTER_ANIMATION.md` explains performances.

## Common faults

- Hands or props that do not touch: a character holding something needs the prop drawn at the hand, so prefer objects standing on a table or cart.
- Legs cut by the caption: keep feet above y = 1010 px in wide shots, or frame above the knee.
- A close-up at `field` below 0.85 shows how simple the faces are.
- People standing like mannequins: give each person an own gaze, weight shift, timing and at least one gesture in long shots.
- The same wall in every scene: change place, light colour, depth and camera side when the story moves on.
