# creative-115 · Kim tự tháp Ai Cập

The standalone Remotion entry is `index.tsx`. The unvoiced preview runs 45.00 seconds (1,350 frames at 30 FPS) at 720 × 1280. All illustrations are original SVG. The score is generated locally by `score.py` and lives in `public/creative-115/dawn-score.wav`.

The sequence follows Giza before dawn, a stylized burial chamber, a rotating cardinal survey, an explicitly labeled light-and-star hypothesis, and the same plateau at sunrise.

## Vietnamese narration

`captions.json` contains the shortened Vietnamese narration in reading order. Send the text with the line breaks replaced by spaces to the project's VieNeu workflow when its endpoint or client becomes available. The project docs describe speech preprocessing as planned and do not provide a callable integration.

Place the resulting WAV, MP3 or M4A in `public/creative-115/`. Supply `narration.file` as its filename in Remotion input props. For synchronized dialogue, add one `narration.cueTimes` pair per caption in reading order, with each pair containing the measured start and end in milliseconds. The scene cuts follow those cues and the composition duration follows the measured audio. With no cue pairs, timing is proportional and approximate.

The brief's five-day New Year solar window, agricultural forecasting machine, and stone data archive claims require historical sources and human review. The film treats the machine and ray diagram as hypotheses and the closing ray as a visual metaphor.

## CLI

```sh
npx remotion studio creative/creative-115/index.tsx
npx remotion compositions creative/creative-115/index.tsx
npx remotion render creative/creative-115/index.tsx creative-115 creative/creative-115/creative-115.mp4 --codec=h264 --concurrency=1 --scale=1 --overwrite=false
```

Add `--props=path/to/narration-props.json` to render with narration and measured cues. The default render contains the original score and approximate captions.
