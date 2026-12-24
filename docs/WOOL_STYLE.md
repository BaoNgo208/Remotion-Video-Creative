# Wool style

Needle-felted wool miniatures, filmed like stop-motion. An independent style beside museum, poster and the others. Reference: `docs/style/wool-reference.jpg` (our own render).

It is the only style whose pictures are not drawn in code: Codex makes them, Claude plans, checks and animates them.

## What defines it

- **Everything is wool.** Loose fibres at every edge, soft rounded forms, bead eyes, stitched brows and mouth, felt clothes. Metal, wood and stone may look like miniature props.
- **Photographed miniature.** Soft warm light from the upper left, shallow depth of field, a blurred place behind sharp dolls.
- **Three depths.** Place, dolls, something soft in front. The camera drifts slowly, so they part.
- **Stop-motion.** Dolls and props change on every third frame. A new pose replaces the old one in a cut; it never dissolves.
- **Captions** on a cream felt label with a stitched edge.

## Who does what

| Step | Who | Result |
|---|---|---|
| `script` | Claude | narration and beats |
| `art` | Claude | `art-plan.json`: every picture with its prompt, and the shots |
| | Codex | `public/<job>/art/<id>-<n>.png`, three at a time |
| | Claude | looks at all pictures and sends bad ones back, once |
| `build` | Claude | `shots.tsx` from the pictures |
| `polish`, `render` | Claude, Remotion | review, repair, MP4 |

`scripts/codex-images.mjs` runs Codex through the ChatGPT sign-in on this machine; there is no API key. It measures each picture (real transparency, portrait plate, a blink that changes only the eyes) and tries twice. Finished pictures are kept, so a job that stopped can run `art` again and only makes what is missing. `max_images` in `job.json` limits the plan; all calls of a job together stop at 1.75 times that.

## Limits

- Movement is small: breathing, leaning, blinking, swaying, changing pose, moving across the frame. No walking cycle and no turning; use separate poses.
- A person stays the same because later poses use the first picture as reference. Small differences remain, so check faces and clothes.
- Pictures count against the ChatGPT plan's limits. When these are reached, `art` stops and can be run again later.
