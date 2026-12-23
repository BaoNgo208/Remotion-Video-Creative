import {
  AbsoluteFill,
  Html5Audio,
  Interactive,
  Sequence,
  Track,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import { Dawn, Hypothesis, Opening, Survey, Tomb } from "./Artwork";
import { assetFolder, getTimeline, type VideoProps } from "./timing";

function Subtitles({ captions }: { captions: Caption[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = (1000 * frame) / fps;
  const active = captions.find(({ startMs, endMs }) => elapsed >= startMs && elapsed < endMs);
  if (!active) return null;

  return (
    <Interactive.Div
      name="Vietnamese subtitles"
      style={{
        position: "absolute",
        left: 57,
        right: 81,
        bottom: 182,
        textAlign: "center",
        color: "#fff5e2",
        backgroundColor: "rgba(9, 13, 23, 0.9)",
        borderTop: "1px solid rgba(235, 201, 153, 0.55)",
        padding: "15px 12px",
        fontFamily: "Arial, sans-serif",
        fontWeight: 600,
        fontSize: 31,
        lineHeight: 1.23,
        whiteSpace: "pre-line",
        textWrap: "balance",
      }}
    >
      {active.text}
    </Interactive.Div>
  );
}

export function PyramidFilm(props: VideoProps) {
  const { fps, durationInFrames } = useVideoConfig();
  const { captions, cutsMs } = getTimeline(props);
  const [, tomb, survey, hypothesis, dawn] = cutsMs.map((ms) => Math.round((ms * fps) / 1000));

  return (
    <AbsoluteFill style={{ backgroundColor: "#101521", overflow: "hidden" }}>
      <Track name="Chapters">
        <Sequence name="Giza before dawn" durationInFrames={tomb}><Opening /></Sequence>
        <Sequence name="Inside the tomb" from={tomb} durationInFrames={survey - tomb}><Tomb /></Sequence>
        <Sequence name="Cardinal alignment" from={survey} durationInFrames={hypothesis - survey}><Survey /></Sequence>
        <Sequence name="A hypothesis in light" from={hypothesis} durationInFrames={dawn - hypothesis}><Hypothesis /></Sequence>
        <Sequence name="Giza at sunrise" from={dawn} durationInFrames={durationInFrames - dawn}><Dawn /></Sequence>
      </Track>
      <Html5Audio
        name="Original wind, stone and dawn score"
        src={staticFile(`${assetFolder}/dawn-score.wav`)}
        playbackRate={(45 * fps) / durationInFrames}
        volume={props.narration ? 0.40 : 0.85}
      />
      {props.narration ? (
        <Html5Audio name="VieNeu narration" src={staticFile(`${assetFolder}/${props.narration.file}`)} />
      ) : null}
      {props.showCaptions ? <Subtitles captions={captions} /> : null}
    </AbsoluteFill>
  );
}
