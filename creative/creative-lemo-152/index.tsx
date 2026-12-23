import { useMemo } from "react";
import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  Img,
  Sequence,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import audio from "../../public/creative-lemo-152/narration.json";
import cues from "./captions.json";
import { shots } from "./performance";
import { Picture, bakeShot } from "./shots";
import { ink, paper, red, Star } from "./ink";

const captions: Caption[] = cues;

const Dialogue = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cue = captions.find(
    (c) =>
      frame >= Math.round((c.startMs * fps) / 1000) &&
      frame < Math.round((c.endMs * fps) / 1000),
  );
  if (!cue) return null;
  const age = frame - Math.round((cue.startMs * fps) / 1000);
  const rise = Math.max(0, 1 - age / 4) ** 2;
  return (
    <div
      lang="vi"
      style={{
        position: "absolute",
        left: 39,
        top: 964 + rise * 5,
        width: 603,
        height: 129,
        background: paper,
        borderRadius: "26px 19px 24px 18px",
        boxShadow: "5px 7px 0 #40253b4f",
        fontFamily: "Arial, sans-serif",
        fontSize: 36,
        lineHeight: "47px",
        color: ink,
        fontWeight: 700,
        textAlign: "center",
        whiteSpace: "pre",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width="620"
        height="144"
        style={{ position: "absolute", left: -8, top: -8 }}
        strokeLinejoin="round"
      >
        <rect
          x="5"
          y="5"
          width="604"
          height="129"
          rx="22"
          stroke={ink}
          strokeWidth="3.8"
          strokeDasharray="295 4 194 6"
          fill="none"
        />
        <Star x={28} y={71} r={11} c={red} a={Math.min(age, 10) * 3} />
        <Star x={588} y={71} r={11} c={red} a={-Math.min(age, 10) * 3} />
      </svg>
      <span style={{ opacity: 1 - 0.28 * rise }}>{cue.text.normalize("NFC")}</span>
    </div>
  );
};

const Shot = ({ id }: { id: string }) => {
  const frame = useCurrentFrame();
  const roll = useMemo(() => bakeShot(id), [id]);
  return <Picture id={id} frame={frame} roll={roll} />;
};
export const CornerFilm = () => (
  <AbsoluteFill style={{ backgroundColor: paper, overflow: "hidden" }}>
    <Html5Audio
      name="Lời kể"
      src={staticFile("creative-lemo-152/narration.wav")}
      volume={1.0}
    />
    <Html5Audio
      name="Bốn cái cằm"
      src={staticFile("creative-lemo-152/bon-cai-cam.wav")}
      volume={0.14}
    />
    {shots.map((shot) => (
      <Sequence
        key={shot.id}
        from={shot.start_frame}
        durationInFrames={shot.end_frame - shot.start_frame}
        name={shot.id + " · " + shot.narration_cue}
      >
        <Shot id={shot.id} />
      </Sequence>
    ))}
    <Img
      src={staticFile("creative-lemo-152/paper.png")}
      style={{
        position: "absolute",
        width: 720,
        height: 1280,
        opacity: 0.16,
        mixBlendMode: "overlay",
      }}
    />
    <Dialogue />
  </AbsoluteFill>
);
export const Root = () => (
  <Composition
    id="creative-lemo-152"
    width={720}
    height={1280}
    fps={audio.fps}
    durationInFrames={audio.duration_frames}
    component={CornerFilm}
  />
);
registerRoot(Root);
