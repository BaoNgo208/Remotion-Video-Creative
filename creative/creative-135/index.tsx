import {
  AbsoluteFill,
  Composition,
  registerRoot,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import metadata from "../../public/creative-135/narration.json";
import captions from "./captions.json";
import plan from "./visual-plan.json";
import { Cinema } from "./Cinema";
import { City } from "./City";
import { Mirror } from "./Mirror";
import { Choice } from "./Choice";
import { Stock, ink, paper, rand, rows } from "./press";

const acts = [Cinema, Cinema, City, City, Mirror, Mirror, Choice, Choice];
const transcript: (Caption & { size: number })[] = captions;
const grain = (seed: number) =>
  rows(
    650,
    (i) =>
      `M${Math.round(rand(seed + i) * 123)} ${Math.round(rand(seed + 911 + i) * 127)}l${i % 8 === 0 ? 4 : 1} -.5`,
  ).join("");
const chips = grain(91);
const flecks = grain(3061);

function Illustration({ id, scene, length }: { id: string; scene: number; length: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Art = acts[scene];
  return (
    <svg width="720" height="1280" viewBox="0 0 720 1280" xmlns="http://www.w3.org/2000/svg">
      <Stock />
      <defs>
        <pattern id="fibers" patternUnits="userSpaceOnUse" width="123" height="127">
          <path d={chips} stroke={ink} strokeWidth="1.4" opacity=".19" />
          <path d={flecks} stroke={paper} strokeWidth="1.2" opacity=".16" />
        </pattern>
      </defs>
      <Art id={id} p={frame / Math.max(1, length - 1)} t={frame / fps} />
      <rect width="720" height="1280" fill="url(#fibers)" />
      <rect width="720" height="1280" fill="url(#base)" />
    </svg>
  );
}

function Subtitles() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cue = transcript.find(
    (line) =>
      frame >= Math.round((line.startMs * fps) / 1000) &&
      frame < Math.round((line.endMs * fps) / 1000),
  );
  if (!cue) return null;
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        height: 142,
        top: 937,
        width: 674,
        left: 8,
      }}
    >
      <div
        lang="vi"
        style={{
          fontFamily: 'Arial, "Microsoft YaHei", sans-serif',
          fontWeight: 700,
          fontSize: cue.size,
          lineHeight: 1.32,
          whiteSpace: "pre",
          textAlign: "center",
          color: "#fff9ee",
          backgroundColor: "rgba(10,15,25,.94)",
          padding: "10px 18px 12px",
          borderRadius: 9,
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
}

export function Film() {
  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      <Track name="Bóng người trên màn bạc">
        {plan.scenes.flatMap((scene, i) =>
          scene.shots.map((shot) => {
            const length = shot.end_frame - shot.start_frame;
            return (
              <Sequence
                key={shot.id}
                name={shot.focal_subject}
                from={shot.start_frame}
                durationInFrames={length}
              >
                <Illustration id={shot.id} scene={i} length={length} />
              </Sequence>
            );
          }),
        )}
      </Track>
      <Sequence name="Phụ đề">
        <Subtitles />
      </Sequence>
      <Audio name="Lời kể" src={staticFile("creative-135/narration.wav")} volume={1.0} />
      <Audio name="Dư ảnh" src={staticFile("creative-135/afterimage.wav")} volume={0.095} />
    </AbsoluteFill>
  );
}

const Root = () => (
  <Composition
    id="creative-135"
    component={Film}
    width={720}
    height={1280}
    fps={metadata.fps}
    durationInFrames={metadata.duration_frames}
  />
);
registerRoot(Root);
