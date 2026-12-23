# Architecture

Remotion Studio and the CLI share the same registered compositions, each with one default JSON storyboard.

```text
CLI props or Studio defaults
  -> Zod validation
  -> frame timeline and Remotion metadata
  -> scene registry and per-scene sequence
  -> shared visuals, camera, characters and environments
  -> local narration and timed subtitles
```

| Module                                 | Responsibility                                                                             |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/storyboard/`                      | Strict versioned schema, reference and cue validation, cumulative frame schedule           |
| `src/scenes/`                          | Typed scene registry and reusable scene components                                         |
| `src/compositions/`                    | Metadata, sequencing, shared transition wrapper and scene audio/subtitle placement         |
| `src/visuals/`                         | Palette, typography, content layout, animated counters and charts                          |
| `src/animation/`                       | Pure frame interpolation, entrance and exit effects, character poses and scene dip opacity |
| `src/camera/`                          | Pan, zoom and depth-adjusted camera layers                                                 |
| `src/environments/`, `src/characters/` | Original SVG village layers and illustrated villager                                       |
| `src/assets/`                          | Manifest-backed resolution of local media                                                  |
| `src/audio/`, `src/subtitles/`         | Optional local voiceover and scene-relative subtitle cues                                  |
| `src/storyboards/`, `public/`          | Demo data and original local artwork                                                       |

## Timing, layout and Studio

Each scene owns an interval beginning at the sum of the previous scene durations. The sequence gives the scene its local frame zero. The overall duration is the sum of scenes. A dip uses the outgoing and incoming scenes’ edge frames to fade through the composition background while keeping the audio and scene schedule intact. Cuts use the same sequence boundaries.

The three themes supply palette, typography and background treatment. Per-scene colors override the palette. Illustrated scenery uses a separate setting palette. Its camera moves the sky, terrain and foreground at different rates. Cinematic images use one camera layer.

The two compositions appear as separate Studio entries. Timeline rows come from parsed JSON, and scene order, content and authored timing are edited in the source JSON. Interactive markup exposes visual layer targets in Studio. Generated scene instances and computed values do not have independent JSX call sites for Studio to write back into.

The composition uses a 720 × 1280 design grid. The CLI config defaults to 1.5× output scale and one render worker, preserving framing at 1080 × 1920.

## Integration boundaries

- **n8n** can submit a demo composition ID or storyboard to the local REST API. The API validates requests, queues one render at a time and serves completed MP4s through authenticated routes. [API contract](API.md)
- **Ollama** can emit versioned storyboard data. Generated output goes through the same validator as hand-authored JSON.
- **VietNeu TTS** can consume the narration scripts. A future preprocessing step stages audio, registers its asset IDs and computes scene-relative subtitle cues.
- **External image providers** can deliver media through future preprocessing or another implementation of the `AssetResolver` contract. Phase 1 resolves manifest paths through Remotion’s local public asset server.
