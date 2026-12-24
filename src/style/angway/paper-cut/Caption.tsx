import React from "react";
import { interpolate } from "remotion";
import { cut, Paper } from "./paper";
import type { Variant } from "./variants/types";

export type Line = { from: number; text: string };

/** One line on a torn paper tag near the bottom; the latest line wins. */
export const Caption: React.FC<{
  frame: number;
  lines: readonly Line[];
  variant: Variant;
}> = ({ frame, lines, variant }) => {
  if (lines.length === 0) return null;
  const line = lines.filter((l) => frame >= l.from).pop() ?? lines[0];
  const enter = interpolate(frame - line.from, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <g opacity={enter} transform={`translate(0 ${(1 - enter) * 16})`}>
      <Paper
        id="caption"
        d={cut(
          [
            [80, 1062],
            [640, 1062],
            [640, 1154],
            [80, 1154],
          ],
          "caption",
        )}
        fill={variant.card}
        anchor={[80, 1062]}
      />
      <text
        x={360}
        y={1120}
        textAnchor="middle"
        fontFamily="Segoe UI, sans-serif"
        fontSize={34}
        fontWeight={700}
        fill={variant.ink}
      >
        {line.text}
      </text>
    </g>
  );
};
