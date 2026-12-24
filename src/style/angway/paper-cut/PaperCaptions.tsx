import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { PillarId } from "../core";
import { cut, Grain, Paper } from "./paper";
import { dinhHuong } from "./variants/dinhHuong";
import { doiSong } from "./variants/doiSong";
import { thienNguyen } from "./variants/thienNguyen";

const VARIANTS = { doiSong, dinhHuong, thienNguyen };
const BOTTOM = 1154;
const ROW = 42;
/** The tag stays up across pauses shorter than this. */
const PAUSE = 20;

/** One or two balanced rows. */
const rowsOf = (text: string, max = 28) => {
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

/** Narration captions on a cut-paper tag. Use once, above all shots. */
export const PaperCaptions: React.FC<{
  lines: readonly { text: string; from: number; to: number }[];
  pillar: PillarId;
}> = ({ lines, pillar }) => {
  const frame = useCurrentFrame();
  const at = lines.findIndex((l, i) => {
    const next = lines[i + 1]?.from ?? Infinity;
    return frame >= l.from && frame < (next - l.to < PAUSE ? next : l.to);
  });
  if (at < 0) return null;
  const line = lines[at];
  const enter = interpolate(frame - line.from, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });
  const follows = at > 0 && line.from - lines[at - 1].to < PAUSE;
  const { card, ink } = VARIANTS[pillar];
  const rows = rowsOf(line.text);
  const top = BOTTOM - 50 - rows.length * ROW;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 720 1280" width="100%" height="100%">
        <Grain />
        <g opacity={follows ? 1 : enter}>
          <Paper
            id="captions"
            d={cut(
              [
                [70, top],
                [650, top],
                [650, BOTTOM],
                [70, BOTTOM],
              ],
              "captions",
            )}
            fill={card}
            anchor={[70, top]}
          />
        </g>
        <g opacity={follows ? 1 : enter}>
          {rows.map((row, i) => (
            <text
              key={i}
              x={360}
              y={top + 57 + i * ROW}
              textAnchor="middle"
              fontFamily="Segoe UI, sans-serif"
              fontSize={34}
              fontWeight={700}
              fill={ink}
            >
              {row}
            </text>
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
