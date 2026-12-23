# Development instructions

- Work inside the existing Remotion, React and TypeScript project. Preserve the working bundler and entry point. Use the installed Remotion Agent Skills under `.agents/skills/` for composition, Studio and rendering work.
- Drive all motion from the Remotion frame and FPS. Use deterministic functions and avoid CSS animations, CSS transitions, wall-clock timing and unseeded randomness.
- Keep graphic assets original or appropriately licensed. Store local media below `public/`.
- Keep the default vertical preview at 720 × 1280 and 30 FPS, with 1.5× output scale and one render worker. Prefer SVG and lightweight CSS on CPU-only hardware.
- Use strict TypeScript and the existing ESLint configuration. Run `npm run lint` and list the compositions after changing the engine or adding a composition. Verify the preview when changing visuals or timing.
- Keep n8n, Ollama and TTS as external services. Keep HTTP and task management in `src/api/` and reusable rendering behavior in the engine.

## Local render API

- Preserve the API's loopback default, `PORT` default of 3002 and bearer authentication. Keep Studio's configuration independent.
- Accept structured data through the existing storyboard schema and an explicit composition allowlist. Resolve local asset references under `public/` and derive output paths from server-generated task IDs.
- Keep one render task active with one worker. Pass validated props through Remotion's bundler and renderer APIs and publish MP4s only after successful completion.
- When changing API behavior, verify task creation, polling and authenticated download. Update `docs/API.md` when the contract or operating instructions change.

## Choose a creation approach

Honor the approach requested in the brief. Use Structured Mode for storyboard-driven work and Creative Mode for custom visual direction from a natural-language prompt.

### Structured Mode

- Treat versioned storyboard JSON as the input contract for `StoryboardVideo`. Validate at its composition boundary with the existing Zod schema.
- Add reusable scene types through the scene registry. Keep the schema, scene types, registry and documentation in sync.
- Keep demo-specific copy, scene order, duration and asset choices in JSON. Resolve local media by manifest ID and preserve local scene frame coordinates when refactoring.

### Creative Mode

- Use the installed Remotion Agent Skills to turn the prompt into an authored React and TypeScript composition. Put the source in a video-specific folder, such as `src/creative/<video-name>/`, and register it directly in `src/Root.tsx` as its own `<Composition>`.
- Use the composition's own props, timeline, layout and visual direction. Storyboard JSON, schema validation and the scene registry are optional in this workflow.
- Prioritize the brief and visual quality. Author custom React components, SVG illustrations, character animation, environments, camera movement and effects as needed. Use shared engine components, themes or animation primitives when they serve the design.
- Choose composition dimensions, FPS and duration to fit the brief. Use Remotion's frame APIs and expose layers that benefit from editing in Studio.
