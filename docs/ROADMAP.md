# Roadmap

| Phase                                | Status                | Scope                                                                                                                                        |
| ------------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · Local storyboard engine          | Implemented           | Validated JSON, ten reusable scenes, three themes, deterministic motion, optional local audio and timed subtitles, plus two Vietnamese demos |
| 2 · Storyboard generation and speech | Planned               | Ollama storyboard generation, VietNeu TTS, cue synchronization and reusable preprocessing                                                    |
| 3 · Render service                   | Local API implemented | Authenticated n8n-facing API, in-memory render queue, status polling and MP4 delivery                                                        |
| 4 · Asset and authoring expansion    | Planned               | External image providers, asset caching, gallery of additional scenery and charts                                                            |

## Visual styles for Creative Mode

Choose the style with `style` in the Normalize Input node of `workflows/Remotion_V7_Claude_Styles.json`.

| Style                       | Status                            | Best for                                                      | Look                                                                                  |
| --------------------------- | --------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Museum (`museum`)           | In use                            | Everyday stories, art and psychology                          | `docs/MUSEUM_STYLE.md`                                                                |
| Science cutaway (`cutaway`) | Kit ready, first full job pending | Food, the body, machines and other "why does it" topics       | `docs/CUTAWAY_STYLE.md`                                                               |
| Ukiyo (`ukiyo`)             | Kit started, not in the workflow  | Legends, ghost stories and fables                             | `docs/UKIYO_STYLE.md`                                                                 |
| Poster (`poster`)           | Kit ready, first full job pending | Everyday life, advice, anything that must read fast           | `docs/POSTER_STYLE.md`                                                                |
| Silk (`silk`)               | Kit ready, first full job pending | Quiet, tender stories about one person                        | `docs/SILK_STYLE.md`                                                                  |
| Backlit (`backlit`)         | Kit ready, first full job pending | Emotion, meetings, groups of people                           | `docs/BACKLIT_STYLE.md`                                                               |
| Shadow puppets              | Planned next                      | Legends, history, battles and crowds, where museum is limited | Dark silhouettes on lit paper, several layers of depth                                |
| Maps and old records        | Planned                           | Geography, journeys, cases and historical events              | Paper maps with routes that draw themselves, stamps, pins and illustrated photographs |

To add a style:

1. Draw one sample frame and have it approved.
2. Create `src/style/<name>/` with a kit and one complete example, `docs/<NAME>_STYLE.md`, `docs/<NAME>_KIT.md` and `docs/style/<name>-reference.jpg`. Create the folder only when this work starts.
3. Add it to `scripts/styles.mjs` (job names follow from it).
4. Add the choice to Normalize Input, and its LOOK, BUILD and REVIEW prompts to Prepare Claude Job.
