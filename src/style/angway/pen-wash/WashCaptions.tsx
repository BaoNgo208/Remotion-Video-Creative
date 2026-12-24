import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { PillarId } from "../core";
import { INK, PAPER } from "./kit";
import { ramp } from "./motion";

// Installed face that covers every Vietnamese letter.
const FACE = "Candara, Segoe UI, sans-serif";
const TOP = 1150;
const ROW = 54;
/** The words stay up across pauses shorter than this many frames. */
const PAUSE = 20;

const Row: React.FC<{ y: number; opacity?: number; children: string }> = ({
  y,
  opacity,
  children,
}) => (
  <text
    x={360}
    y={y}
    opacity={opacity}
    textAnchor="middle"
    fontFamily={FACE}
    fontSize={42}
    fontStyle="italic"
    fontWeight={700}
    fill={INK}
    stroke={PAPER}
    strokeWidth={6}
    strokeLinejoin="round"
    paintOrder="stroke"
  >
    {children}
  </text>
);

/** One row of a single shot's caption, shown from a time in seconds. */
export type Line = { from: number; text: string };

export const Lettering: React.FC<{ lines: readonly Line[]; t: number }> = ({
  lines,
  t,
}) => (
  <g>
    {lines.map(({ from, text }, i) => (
      <Row key={i} y={TOP + i * ROW} opacity={ramp(t, from, from + 0.3)}>
        {text}
      </Row>
    ))}
  </g>
);

/** One or two balanced rows. */
const rowsOf = (text: string, max = 30) => {
  if (text.length <= max) return [text];
  const words = text.split(" ");
  const width = (i: number) =>
    Math.max(
      words.slice(0, i).join(" ").length,
      words.slice(i).join(" ").length,
    );
  let best = 1;
  for (let i = 2; i < words.length; i++) if (width(i) < width(best)) best = i;
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
};

/** Narration written on the page, in frames. Use once, above all shots. */
export const WashCaptions: React.FC<{
  lines: readonly { text: string; from: number; to: number }[];
  /** Same lettering for every pillar; the runner passes it to each style. */
  pillar?: PillarId;
}> = ({ lines }) => {
  const frame = useCurrentFrame();
  const at = lines.findIndex((l, i) => {
    const next = lines[i + 1]?.from ?? Infinity;
    return frame >= l.from && frame < (next - l.to < PAUSE ? next : l.to);
  });
  if (at < 0) return null;
  const line = lines[at];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 720 1280" width="100%" height="100%">
        <g opacity={ramp(frame - line.from, -1, 5)}>
          {rowsOf(line.text).map((row, i) => (
            <Row key={i} y={TOP + i * ROW}>
              {row}
            </Row>
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
