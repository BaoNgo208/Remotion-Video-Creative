import React from "react";
import { cut, Paper } from "../paper";
import { PILLARS } from "../../core";
import type { Variant } from "./types";

/** Guidance: bright and uncluttered, two options side by side. */
export const dinhHuong: Variant = {
  ...PILLARS.dinhHuong,
  base: "#efe6d2",
  sky: "#efe6d2",
  far: "#dfe3d6",
  ground: "#d3c3a2",
  wood: "#a9764f",
  card: "#fffaf0",
  ink: "#27324a",
  accent: "#e2803c",
};

/**
 * Signature: one of two options. Draw in a scenery plane (centimetres);
 * `picked` 0 to 1 lifts it and frames it, `dimmed` 0 to 1 fades the other.
 */
export const ChoiceCard: React.FC<{
  id: string;
  x: number;
  y: number;
  label: string;
  picked?: number;
  dimmed?: number;
  children?: React.ReactNode;
}> = ({ id, x, y, label, picked = 0, dimmed = 0, children }) => {
  const outline = cut(
    [
      [-30, -34],
      [30, -34],
      [30, 34],
      [-30, 34],
    ],
    id,
    0.8,
  );
  return (
    <g
      transform={`translate(${x} ${y - picked * 6})`}
      opacity={1 - dimmed * 0.55}
    >
      <Paper id={id} d={outline} fill={dinhHuong.card} />
      <path
        d={outline}
        fill="none"
        stroke={dinhHuong.accent}
        strokeWidth={3.5}
        opacity={picked}
      />
      <g transform="translate(0 -8)">{children}</g>
      <text
        y={25}
        textAnchor="middle"
        fontFamily="Segoe UI, sans-serif"
        fontSize={8.5}
        fontWeight={700}
        fill={dinhHuong.ink}
      >
        {label}
      </text>
    </g>
  );
};
