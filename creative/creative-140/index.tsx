import {
  AbsoluteFill,
  Composition,
  Img,
  registerRoot,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import metadata from "../../public/creative-140/narration.json";
import plan from "./visual-plan.json";
import phrases from "./captions.json";
import { Sheet } from "./ink";
import { River } from "./River";
import { Morning, Table } from "./Morning";
import { Night } from "./Night";
import { Paper } from "./Paper";
import { Day } from "./Day";

const captions: Caption[] = phrases;
function Subtitles() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const current = captions.find(
    (c) => f >= Math.round((c.startMs * fps) / 1000) && f < Math.round((c.endMs * fps) / 1000),
  );
  if (!current) return null;
  return (
    <div
      lang="vi"
      style={{
        position: "absolute",
        bottom: 209,
        left: 33,
        right: 65,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: 'Arial, "Segoe UI", sans-serif',
          fontWeight: 700,
          fontSize: 35,
          lineHeight: "47px",
          whiteSpace: "pre",
          textAlign: "center",
          color: "#fffdf2",
          backgroundColor: "rgba(10,32,47,.91)",
          padding: "9px 19px 11px",
          borderRadius: 18,
        }}
      >
        {current.text.normalize("NFC")}
      </div>
    </div>
  );
}
function Shot({ id, frames }: { id: string; frames: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Scene = ["mirror", "look", "drain", "paste", "choice", "absence"].includes(id)
    ? Morning
    : ["table", "print"].includes(id)
      ? Table
      : ["sleep", "lab", "report", "dawn", "unknown"].includes(id)
        ? Night
        : ["record", "search", "loose", "join", "bind", "interrupt", "trace"].includes(id)
          ? Paper
          : ["class", "desk", "reach", "rain", "pack", "time"].includes(id)
            ? Day
            : River;
  return (
    <Sheet>
      <Scene id={id} p={f / (frames - 1)} t={f / fps} />
    </Sheet>
  );
}
export function Dream() {
  return (
    <AbsoluteFill style={{ backgroundColor: "#143949" }}>
      <Track name="Bát thứ hai">
        {plan.scenes.flatMap((scene) =>
          scene.shots.map((s) => {
            const frames = s.end_frame - s.start_frame;
            return (
              <Sequence
                key={s.id}
                name={scene.name + " · " + s.id}
                from={s.start_frame}
                durationInFrames={frames}
                layout="none"
              >
                <Shot id={s.id} frames={frames} />
              </Sequence>
            );
          }),
        )}
      </Track>
      <Img
        src={staticFile("creative-140/paper.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: 720,
          height: 1280,
          opacity: 0.18,
          mixBlendMode: "soft-light",
          pointerEvents: "none",
        }}
      />
      <Subtitles />
      <Audio name="Lời kể" src={staticFile("creative-140/narration.wav")} volume={1.0} />
      <Audio name="Sóng nước" src={staticFile("creative-140/song-nuoc.wav")} volume={0.12} />
    </AbsoluteFill>
  );
}
function Root() {
  return (
    <Composition
      id="creative-140"
      width={720}
      height={1280}
      fps={metadata.fps}
      durationInFrames={metadata.duration_frames}
      component={Dream}
    />
  );
}
registerRoot(Root);
