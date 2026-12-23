import {
  AbsoluteFill,
  Composition,
  Img,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import metadata from "../../public/creative-141/narration.json";
import plan from "./visual-plan.json";
import subtitles from "./subtitles.json";
import { type Shot, Paint, ink, rice } from "./ink";
import { Fork, Climb, Door, Roof, Memory } from "./ascent";
import { Street, Section, Weave, People, Plot, Gap, Erase } from "./blocks";
import { Fort, Coast, Terms, Entry, Dispute, Arrival, Rent } from "./history";
import {
  Build,
  Shade,
  Lane,
  Drip,
  Soup,
  Mirror,
  ClassRoom,
  Passage,
  Flow,
} from "./alley";
import { Garden, Yamen, Canopy, Air } from "./park";

const drawings: Record<string, Shot> = {
  fork: Fork,
  climb: Climb,
  door: Door,
  roof: Roof,
  street: Street,
  section: Section,
  weave: Weave,
  people: People,
  plot: Plot,
  gap: Gap,
  fort: Fort,
  coast: Coast,
  terms: Terms,
  entry: Entry,
  dispute: Dispute,
  arrival: Arrival,
  rent: Rent,
  build: Build,
  shade: Shade,
  lane: Lane,
  drip: Drip,
  soup: Soup,
  mirror: Mirror,
  class: ClassRoom,
  maze: Passage,
  flow: Flow,
  erase: Erase,
  garden: Garden,
  yamen: Yamen,
  memory: Memory,
  canopy: Canopy,
  air: Air,
};

const Drawing = ({ id, length }: { id: string; length: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Art = drawings[id];
  return (
    <svg
      viewBox="0 0 720 1280"
      width={720}
      height={1280}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Paint />
      <Art p={frame / (length - 1)} t={frame / fps} />
    </svg>
  );
};

const captions: Caption[] = subtitles;
function Words() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame * 1000) / fps;
  const cue = captions.find((c) => c.startMs <= ms && ms < c.endMs);
  if (!cue) return null;
  return (
    <div
      lang="vi"
      style={{
        position: "absolute",
        left: 42,
        right: 78,
        top: 970,
        height: 134,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontSize: 34,
        fontWeight: 700,
        lineHeight: "46px",
        color: "#fff9e9",
        textAlign: "center",
        whiteSpace: "pre",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(9, 29, 33, .93)",
          padding: "10px 20px 13px",
          borderRadius: 14,
          boxShadow: "0 3px 0 rgba(0,0,0,.14)",
        }}
      >
        {cue.text.normalize("NFC")}
      </div>
    </div>
  );
}

const Kowloon = () => (
  <AbsoluteFill style={{ backgroundColor: ink, color: rice }}>
    <Audio
      name="Lời kể"
      src={staticFile("creative-141/narration.wav")}
      volume={1.0}
    />
    <Audio
      name="Khoảng trời"
      src={staticFile("creative-141/khoang-troi.wav")}
      volume={0.114}
    />
    {plan.scenes.flatMap((scene) =>
      scene.shots.map((shot) => {
        const length = shot.end_frame - shot.start_frame;
        return (
          <Sequence
            key={shot.id}
            name={shot.shot_type}
            from={shot.start_frame}
            durationInFrames={length}
          >
            <Drawing id={shot.id} length={length} />
          </Sequence>
        );
      }),
    )}
    <Img
      src={staticFile("creative-141/paper.png")}
      style={{
        position: "absolute",
        inset: 0,
        width: 720,
        height: 1280,
        mixBlendMode: "overlay",
        opacity: 0.41,
      }}
    />
    <Words />
  </AbsoluteFill>
);

const Root = () => (
  <Composition
    id="creative-141"
    component={Kowloon}
    width={720}
    height={1280}
    fps={metadata.fps}
    durationInFrames={metadata.duration_frames}
  />
);

registerRoot(Root);
