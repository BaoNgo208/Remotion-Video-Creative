import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import metadata from "../../public/creative-143/narration.json";
import plan from "./visual-plan.json";
import captions from "./captions.json";
import { defs, ink, type Shot } from "./print";
import { lunar } from "./lunar";
import { flight } from "./flight";
import { news } from "./news";
import { works } from "./works";

const drawings: Record<string, Shot> = { ...lunar, ...flight, ...news, ...works };

function Illustration({ name, length }: { name: string; length: number }) {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 720 1280" width={720} height={1280} style={{ display: "block", background: ink }}>
      {defs}
      {drawings[name](frame / (length - 1), frame)}
      <rect width="720" height="1280" fill="url(#shade)" opacity=".48" />
    </svg>
  );
}

function Subtitles() {
  const frame = useCurrentFrame();
  const cue = captions.find((_, i) => frame < (captions[i + 1]?.from ?? metadata.duration_frames));
  return (
    <div
      style={{
        position: "absolute",
        bottom: 218,
        left: 32,
        right: 66,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        lang="vi"
        style={{
          fontFamily: "Arial, sans-serif",
          fontWeight: 700,
          fontSize: 34,
          lineHeight: "46px",
          padding: "9px 17px 11px",
          backgroundColor: "rgba(7,13,22,0.91)",
          borderRadius: 9,
          color: "#fffdf6",
          whiteSpace: "pre",
          textAlign: "center",
        }}
      >
        {cue?.text}
      </div>
    </div>
  );
}

function Film() {
  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      {plan.scenes.flatMap((scene) =>
        scene.shots.map(({ id, start_frame, end_frame }) => {
          const length = end_frame - start_frame;
          return (
            <Sequence
              key={id}
              from={start_frame}
              durationInFrames={length}
              name={scene.title + " / " + id}
            >
              <Illustration name={id} length={length} />
            </Sequence>
          );
        }),
      )}
      <AbsoluteFill
        style={{
          opacity: 0.072,
          pointerEvents: "none",
          backgroundImage: 'url("' + staticFile("creative-143/stock.png") + '")',
        }}
      />
      <Subtitles />
      <Html5Audio name="Lời kể" src={staticFile("creative-143/narration.wav")} volume={1.0} />
      <Html5Audio name="Orange Glass" src={staticFile("creative-143/orange-glass.wav")} volume={0.115} />
    </AbsoluteFill>
  );
}

function Root() {
  return (
    <Composition
      id="creative-143"
      component={Film}
      width={720}
      height={1280}
      fps={metadata.fps}
      durationInFrames={metadata.duration_frames}
    />
  );
}
registerRoot(Root);
