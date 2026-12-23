import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Composition,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, e, type ShotProps } from "./ink";
import { Rooftop } from "./sky";
import { Space } from "./orbit";
import { Journey } from "./journey";
import { Seasons } from "./seasons";
import { Coast } from "./coast";
import plan from "./visual-plan.json";
import captions from "./subtitles.json";

const timeline = plan.scenes.flatMap((scene) => scene.shots);
const art: Record<string, (props: ShotProps) => React.JSX.Element> = {
  switch: Rooftop,
  tiles: Rooftop,
  world: Space,
  grains: Space,
  plane: Space,
  roof: Rooftop,
  arch: Rooftop,
  bounce: Rooftop,
  notch: Rooftop,
  eclipse: Space,
  ferry: Journey,
  latitude: Journey,
  lift: Journey,
  rim: Journey,
  zenith: Journey,
  north: Journey,
  south: Journey,
  horizon: Seasons,
  reverse: Seasons,
  shade: Seasons,
  seasons: Seasons,
  filter: Seasons,
  cool: Seasons,
  scope: Coast,
  surf: Coast,
  ocular: Coast,
  choice: Coast,
};

function Picture({ shot }: { shot: (typeof timeline)[number] }) {
  const f = useCurrentFrame();
  const d = shot.end_frame - shot.start_frame;
  const Panel = art[shot.id];
  return (
    <svg
      width={720}
      height={1280}
      viewBox="0 0 720 1280"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <Panel id={shot.id} f={f} d={d} p={f / (d - 1)} g={shot.start_frame + f} />
    </svg>
  );
}

const speech: Caption[] = captions;
function Subtitles() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = Math.round((f * 1000) / fps);
  const cue = speech.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!cue) return null;
  const lines = cue.text.normalize("NFC").split("\n");
  const rise = 10 * (1 - e(ms - cue.startMs, 0, 157));
  return (
    <svg width={720} height={1280} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(41 ${964 + rise})`}>
        <rect width="587" height={lines.length * 49 + 28} fill={C.night} rx="17" />
        <rect x="14" y="18" width="5" height={lines.length * 49 - 8} fill={C.gold} rx="2.5" />
        {lines.map((line, i) => (
          <text key={i} x={34} y={50 + i * 49} fill={C.milk} fontSize="36" fontWeight="700">
            {line}
          </text>
        ))}
      </g>
    </svg>
  );
}

export function RingsOverVietnam() {
  return (
    <AbsoluteFill style={{ backgroundColor: C.night, fontFamily: '"Segoe UI", Arial, sans-serif' }}>
      {timeline.map((shot) => (
        <Sequence
          key={shot.id}
          name={shot.composition}
          from={shot.start_frame}
          durationInFrames={shot.end_frame - shot.start_frame}
        >
          <Picture shot={shot} />
        </Sequence>
      ))}
      <Subtitles />
      <Audio name="Lời kể" src={staticFile("creative-lemo-150/narration.wav")} volume={1.0} />
      <Audio name="Vệt sáng" src={staticFile("creative-lemo-150/vet-sang.wav")} volume={0.125} />
      <Audio
        name="Công tắc, đĩa và sóng"
        src={staticFile("creative-lemo-150/con-song.wav")}
        volume={0.16}
      />
    </AbsoluteFill>
  );
}

const Root = () => (
  <Composition
    id="creative-lemo-150"
    component={RingsOverVietnam}
    durationInFrames={plan.duration_frames}
    fps={plan.fps}
    width={720}
    height={1280}
  />
);

registerRoot(Root);
