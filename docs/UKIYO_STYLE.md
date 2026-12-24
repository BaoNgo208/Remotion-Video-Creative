# Ukiyo style

Old Japanese woodblock prints: legends, ghost stories, fables and quiet stories with a secret. An independent style beside museum and cutaway, not part of Angway. Reference: `docs/style/ukiyo-reference.jpg` (our own render).

## What defines it

- **Brush lines.** Every line enters fine, swells and leaves fine (`brush`). Smooth and confident, never wobbling.
- **People are drawn for this style.** Tall and slender, long face, narrow eyes, small mouth, slim neck, swept-up hair. Do not use the engine's painted figure.
- **No visible joints.** A robe is one shape. Sleeve outlines stay open at the shoulder, and movement bends the whole cloth.
- **Hands are slender,** fingers tapering and close together, coming out from inside the sleeve.
- **Dense cloth against calm rooms.** Printed ground, climbing flowers and brocade on clothes; large plain areas around them.
- **Colour:** indigo, brick red, ochre, moss green and cream. Soft gradation in skies and hems. Aged paper, faint wood grain and dark edges over everything.
- **View:** third person, eye level, whole figure.
- **Movement:** small steps, a turn of the head, one clear gesture. Cloth follows a little late. Changes happen while the lamp gutters.

## Kit: `src/style/ukiyo`

- `UkiyoPrint { title?, lines?, push?, veil?, children }`: border, title slip, captions and old paper. Children are SVG in 720 x 1280 pixels.
- `Woman { m, tilt, gaze, lid, wind, breath }`: drawn around her feet, facing left. Place it with `translate(x + m.x, floor)`.
- `motionAt(poses, frame, { reach, lean, wind })`: turns a baked engine walk into `m`. `reach` 0 has the hand on the collar, 1 has the arm held out.
- `CastShadow { m, tilt, at, change, head, extra }`: her shadow, which can become something else.
- `Room { frame, glow, shadow, x }`: paper screen, night garden, lamp and mats.
- `Petals`, `Blossom`, `Mum`, `Plum`, `Leaf`, `Hand`; `brush`, `curve` and the colours for new drawings.

`ScreenExample.tsx` is a complete shot (composition `UkiyoScreen`). Check a walk with `node scripts/check-motion.mjs <file>`.

## Limits

- One person, facing left. She can be mirrored; front and back views need new drawings.
- Two hand positions. Pointing, waving and holding things each need a drawn hand and sleeve.
- One place.
- Not yet a choice in the n8n workflow or `scripts/styles.mjs`; that needs more people and places first.
