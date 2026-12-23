# Remotion Video Engine

A Remotion project for data-driven videos and custom motion design. Both creation approaches use the same Studio and render commands.

## Setup and preview

Use a Node version supported by `package.json`. In a fresh checkout, install dependencies with `npm ci`.

```powershell
npm run dev
```

Open the URL printed by Studio and select a registered composition. The Phase 1 demos use 720 × 1280 at 30 FPS.

## Structured Mode

Use this approach when content, scene order and timing should come from validated storyboard JSON. Under **Storyboard-Demos**, choose **EducationalMotionGraphics** or **HistoricalStorytelling**.

| Composition               | Storyboard                                           | What it shows                                                                                           |
| ------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| EducationalMotionGraphics | [educational.json](src/storyboards/educational.json) | A hypothetical rainwater calculation with a counter, animated bars, comparison and timeline             |
| HistoricalStorytelling    | [historical.json](src/storyboards/historical.json)   | A fictional Vietnamese market-day vignette with SVG scenery, walking, idle motion and a cinematic still |

Edit the storyboard’s `scenes` array to change the content, timing or order. Keep scene IDs unique. Each JSON file already has the `storyboard` wrapper accepted by the Remotion CLI.

## Creative Mode

Give your coding agent a natural-language brief and ask it to use the installed Remotion Agent Skills under `.agents/skills/`. For example, ask for a 12-second portrait video that follows a paper lantern through a layered ink-wash landscape. The agent authors a custom React composition in the project, which you can preview and refine in Studio.

Create the component in a video-specific folder such as `src/creative/LanternFlight/`. It can define its own props, scenes, illustrations, characters, environments, camera movement, and effects. The storyboard schema, scene registry, themes and motion primitives are optional. Use the pieces that fit the visual direction.

Import the custom component in [src/Root.tsx](src/Root.tsx) and add a sibling composition alongside the existing demo folder.

```tsx
<Composition
  id="LanternFlight"
  component={LanternFlight}
  durationInFrames={360}
  fps={30}
  width={720}
  height={1280}
/>
```

Select `LanternFlight` in Studio after registering it. To export your custom composition, pass its ID to `npx remotion render`.

## Render

From the repository root, render production-size 1080 × 1920 H.264 MP4s with one worker. Use `npx.cmd` in PowerShell if script execution policy blocks `npx`.

```powershell
npx remotion render EducationalMotionGraphics out/educational-motion-graphics.mp4
npx remotion render HistoricalStorytelling out/historical-storytelling.mp4
```

Pass `--scale=1` for 720 × 1280 renders. To submit a different storyboard file, pass it as input props.

```powershell
npx remotion render EducationalMotionGraphics out/custom.mp4 --props=src/storyboards/educational.json
```

The historical demo includes narration scripts and timed subtitles. Both demo MP4s are silent by default. To add recorded narration, place the audio file in `public/` and reference its manifest ID in the scene.

## Local REST API for n8n

The API defaults to `http://127.0.0.1:3002` and runs alongside Studio. Set `PORT` to override the API port. Start the service from PowerShell.

```powershell
$env:API_TOKEN = [Guid]::NewGuid().ToString('N') + [Guid]::NewGuid().ToString('N')
$env:PORT = '3002'
npm.cmd run api
```

n8n in Docker Desktop can use `http://host.docker.internal:3002` with the same bearer token. The API accepts a demo composition ID or custom storyboard JSON, queues renders, and serves completed MP4s through authenticated URLs. Keep the API on the local machine or trusted Docker network. [Endpoint reference, PowerShell tests and n8n node setup](docs/API.md)

## Checks and reference

```powershell
npm run lint
npx remotion compositions
```

- [Architecture](docs/ARCHITECTURE.md)
- [Storyboard format and examples](docs/STORYBOARD_SCHEMA.md)
- [Roadmap](docs/ROADMAP.md)
