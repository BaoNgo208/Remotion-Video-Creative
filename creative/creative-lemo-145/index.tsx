import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import metadata from "../../public/creative-lemo-145/narration.json";
import plan from "./visual-plan.json";
import captions from "./captions.json";
import { Defs, ink, paper } from "./plate";
import { Station } from "./station";
import { BenchShot } from "./bench";
import { Oscillator } from "./oscillator";
import { Escapement } from "./escapement";

type Shot = (typeof plan.scenes)[number]["shots"][number];
const ShotArt = ({ shot, scene }: { shot: Shot; scene: number }) => {
  const t = useCurrentFrame();
  const f = shot.start_frame + t;
  const p = t / Math.max(1, shot.end_frame - shot.start_frame - 1);
  const Art =
    scene === 0 || scene === 6
      ? Station
      : scene === 1
        ? BenchShot
        : scene === 3
          ? Oscillator
          : Escapement;
  return (
    <svg width={720} height={1280} viewBox="0 0 720 1280">
      <Defs />
      <g clipPath="url(#stage)">
        <Art id={shot.id} f={f} t={t} p={p} />
      </g>
    </svg>
  );
};

const Subtitles = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = Math.round((1000 * f) / fps);
  const line = captions.find((c) => ms >= c.startMs && ms < c.endMs);
  return (
    <div
      lang="vi"
      style={{
        position: "absolute",
        left: 50,
        top: 985,
        color: ink,
        fontWeight: 700,
        fontSize: 34,
        lineHeight: "47px",
        whiteSpace: "pre",
        letterSpacing: "-0.45px",
      }}
    >
      {line?.text.normalize("NFC")}
    </div>
  );
};

const Watch = () => (
  <AbsoluteFill
    style={{ backgroundColor: paper, fontFamily: "Arial, sans-serif" }}
  >
    <Html5Audio
      src={staticFile("creative-lemo-145/narration.wav")}
      volume={1.0}
    />
    <Html5Audio
      src={staticFile("creative-lemo-145/escale.wav")}
      volume={0.15}
    />
    <Html5Audio
      src={staticFile("creative-lemo-145/contacts.wav")}
      volume={0.2}
    />
    {plan.scenes.map((scene, i) =>
      scene.shots.map((shot) => (
        <Sequence
          key={shot.id}
          name={scene.title + " · " + shot.id}
          from={shot.start_frame}
          durationInFrames={shot.end_frame - shot.start_frame}
        >
          <ShotArt scene={i} shot={shot} />
        </Sequence>
      )),
    )}
    <Subtitles />
  </AbsoluteFill>
);

const Root = () => (
  <Composition
    id="creative-lemo-145"
    component={Watch}
    width={720}
    height={1280}
    fps={metadata.fps}
    durationInFrames={metadata.duration_frames}
  />
);

registerRoot(Root);
