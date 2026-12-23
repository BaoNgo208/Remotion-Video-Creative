import { useLayoutEffect, useRef } from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import metadata from "../../public/creative-lemo-144/narration.json";
import captions from "./captions.json";
import plan from "./visual-plan.json";
import { sketch } from "./sketch";

const shots = plan.scenes.flatMap((scene) => scene.shots);
const folds = new Set(["palm", "cities", "chichen", "today"]);
const paper = "#fff9eb";

// The folded sheet is the last drawing of the preceding shot.
// Only the picture turns. Captions and sound follow the uninterrupted clock.
function turnPage(c: CanvasRenderingContext2D, index: number, frame: number) {
  const previous = shots[index - 1];
  const t = frame / 12;
  const x = 726 - 918 * t * (2 - t);
  c.save();
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(x, 0);
  c.lineTo(x + 182, 980);
  c.lineTo(0, 980);
  c.closePath();
  c.clip();
  c.fillStyle = paper;
  c.fillRect(0, 0, 720, 980);
  sketch(c, index - 1, previous.end_frame - previous.start_frame - 1);
  c.restore();

  const w = 92 * Math.sin(t * Math.PI);
  const tint = c.createLinearGradient(x - w, 0, x + 9, (-(w + 9) * 182) / 980);
  tint.addColorStop(0, "#c3ad8c");
  tint.addColorStop(0.15, paper);
  tint.addColorStop(0.85, "#efdfbf");
  tint.addColorStop(1, "#543e2633");
  c.fillStyle = tint;
  c.beginPath();
  c.moveTo(x - w, 0);
  c.lineTo(x + 12, 0);
  c.lineTo(x + 194, 980);
  c.lineTo(x - w + 182, 980);
  c.fill();
}

function Drawing({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, 720, 1280);
    sketch(ctx, index, frame);
    if (frame < 12 && folds.has(shots[index].id)) turnPage(ctx, index, frame);
  }, [frame, index]);
  return (
    <canvas
      ref={canvas}
      width={1080}
      height={1920}
      style={{ width: 720, height: 1280 }}
    />
  );
}

function Margin() {
  const frame = useCurrentFrame();
  const caption = captions.find(
    ({ start_frame, end_frame }) => frame >= start_frame && frame < end_frame,
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 972,
        width: 571,
        height: 114,
        color: "#30211c",
        whiteSpace: "pre",
        display: "flex",
        alignItems: "center",
        fontFamily: '"Segoe UI", Arial, sans-serif',
        fontWeight: 600,
        fontSize: 37,
        lineHeight: 1.42,
      }}
    >
      {caption?.text}
    </div>
  );
}

function Maya() {
  return (
    <AbsoluteFill style={{ backgroundColor: paper }}>
      <Audio src={staticFile("creative-lemo-144/narration.wav")} volume={1.0} />
      <Audio
        src={staticFile("creative-lemo-144/mua-tren-da.wav")}
        volume={0.145}
      />
      {shots.map((shot, index) => (
        <Sequence
          key={shot.id}
          name={shot.id}
          from={shot.start_frame}
          durationInFrames={shot.end_frame - shot.start_frame}
        >
          <Drawing index={index} />
        </Sequence>
      ))}
      <Img
        src={staticFile("creative-lemo-144/grain.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: 720,
          height: 1280,
          mixBlendMode: "multiply",
        }}
      />
      <Margin />
    </AbsoluteFill>
  );
}

function Root() {
  return (
    <Composition
      id="creative-lemo-144"
      component={Maya}
      width={720}
      height={1280}
      fps={metadata.fps}
      durationInFrames={metadata.duration_frames}
    />
  );
}

registerRoot(Root);
