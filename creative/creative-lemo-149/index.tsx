import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import captions from "./captions.json";
import timeline from "./visual-plan.json";
import { Definitions, PrintTitle, Seal, Shot, ease, font, ink, paper, rect, move } from "./print";
import { Hilt, Count, Portrait, Meal, Belt, River, Keep, Clerk, Tax, Porters } from "./morning";
import {
  Dock,
  Bill,
  Missing,
  BrushDown,
  Trail,
  Sew,
  Last,
  Received,
  Yard,
  Practice,
} from "./warehouse";
import { Light, Share, Cloth, Sale, Loss, Close, Reckon, Thought, Open } from "./evening";

const plates: Record<string, React.FC<Shot>> = {
  hilt: Hilt,
  count: Count,
  portrait: Portrait,
  meal: Meal,
  belt: Belt,
  river: River,
  keep: Keep,
  clerk: Clerk,
  tax: Tax,
  porters: Porters,
  boat: Dock,
  bill: Bill,
  missing: Missing,
  brush: BrushDown,
  trail: Trail,
  sew: Sew,
  last: Last,
  received: Received,
  yard: Yard,
  practice: Practice,
  light: Light,
  share: Share,
  cloth: Cloth,
  sale: Sale,
  loss: Loss,
  close: Close,
  reckon: Reckon,
  thought: Thought,
  open: Open,
};
const prints = timeline.scenes.flatMap((scene) =>
  scene.shots.map((item) => ({ ...item, title: scene.title })),
);
const tags = new Set(["portrait", "meal", "keep", "boat", "trail", "yard", "light", "reckon"]);
const impression = (index: number, f: number, x = 0) => {
  const shot = prints[index];
  const Panel = plates[shot.id];
  return (
    <g transform={move(x, 0)}>
      <g clipPath="url(#inside)">
        {rect(0, 0, 720, 1280, paper)}
        <Panel f={f} n={shot.end_frame - shot.start_frame} />
        {tags.has(shot.id) && (
          <PrintTitle
            title={shot.title}
            f={f}
            left={shot.id === "portrait" || shot.id === "yard"}
          />
        )}
      </g>
      {rect(14, 16, 692, 1246, "none", 4.6)}
      {rect(21, 23, 678, 1232, "none", 2.5)}
    </g>
  );
};

const View = ({ index }: { index: number }) => {
  const f = useCurrentFrame();
  const { transition } = prints[index];
  const scroll = transition === "scroll" && f < 15;
  const printing = transition === "print" && f < 10;
  const p = ease(f, 0, scroll ? 15 : 10);
  const edge = p * 1010 - 232;
  const sweep = Array.from(
    { length: 66 },
    (_, i) => `${edge + 205 - i * 3 + Math.sin(i * 12.3) * 7 + Math.cos(i * 9) * 5},${i * 20}`,
  ).join(" ");
  return (
    <svg width="720" height="1280" viewBox="0 0 720 1280" style={{ backgroundColor: paper }}>
      <Definitions />
      <defs>
        <clipPath id="inside">{rect(21, 23, 678, 1232, paper)}</clipPath>
        <clipPath id="sweep">
          <polygon points={`0,0 ${sweep} 0,1300`} />
        </clipPath>
      </defs>
      {(scroll || printing) &&
        impression(
          index - 1,
          prints[index - 1].end_frame - prints[index - 1].start_frame - 1,
          scroll ? -747 * p : 0,
        )}
      {scroll && rect(720 - 747 * p, 0, 27, 1280, "#bc8852")}
      <g clipPath={printing ? "url(#sweep)" : undefined}>
        {impression(index, f, scroll ? 747 * (1 - p) : printing ? 5 * (1 - p) : 0)}
      </g>
    </svg>
  );
};

const pages: Caption[] = captions;
const Subtitles = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const page = pages.find(
    (c) =>
      frame >= Math.round((c.startMs * fps) / 1000) && frame < Math.round((c.endMs * fps) / 1000),
  );
  if (!page) return null;
  const rows = page.text.normalize("NFC").split("\n");
  return (
    <AbsoluteFill style={{ top: 949, height: 148 }}>
      <svg width={720} height={148}>
        {rect(36, 6, 638, 136, paper, 4.5)}
        {rect(43, 13, 624, 122, "none", 1.8)}
        <Seal x={64} y={74} s={0.7} />
        {rows.map((row, i) => (
          <text
            key={i}
            x={371}
            y={rows.length === 1 ? 86 : 63 + 46 * i}
            fontFamily={font}
            fontSize={36}
            fontWeight={700}
            textAnchor="middle"
            fill={ink}
          >
            {row}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const TwoLedgers = () => (
  <AbsoluteFill style={{ backgroundColor: paper }}>
    {prints.map((shot, index) => (
      <Sequence
        key={shot.id}
        name={shot.title + " · " + shot.id}
        from={shot.start_frame}
        durationInFrames={shot.end_frame - shot.start_frame}
      >
        <View index={index} />
      </Sequence>
    ))}
    <Subtitles />
    <Img
      src={staticFile("creative-lemo-149/washi.png")}
      style={{ position: "absolute", inset: 0, width: 720, height: 1280 }}
    />
    <Audio name="Lời kể" src={staticFile("creative-lemo-149/narration.wav")} volume={1.0} />
    <Audio name="Hai cuốn sổ" src={staticFile("creative-lemo-149/two-ledgers.wav")} volume={0.15} />
  </AbsoluteFill>
);

const Root = () => (
  <Composition
    id="creative-lemo-149"
    component={TwoLedgers}
    width={720}
    height={1280}
    fps={timeline.fps}
    durationInFrames={timeline.duration_frames}
  />
);
registerRoot(Root);
