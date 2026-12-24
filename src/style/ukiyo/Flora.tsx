/** Flowers printed on cloth, blossom on branches and petals in the wind. */
import React from "react";
import { random } from "remotion";
import { OCHRE, SUMI, type P } from "./ink";

export const Mum: React.FC<{ at: P; r: number; c: string }> = ({
  at: [x, y],
  r,
  c,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {[
      { count: 16, reach: r, turn: 0 },
      { count: 12, reach: r * 0.66, turn: 15 },
    ].map(({ count, reach, turn }) =>
      Array.from({ length: count }, (_, i) => (
        <path
          key={`${count}${i}`}
          d={`M0 0C${-reach * 0.2} ${-reach * 0.5} ${-reach * 0.19} ${-reach} 0 ${-reach}C${reach * 0.19} ${-reach} ${reach * 0.2} ${-reach * 0.5} 0 0Z`}
          transform={`rotate(${turn + (i * 360) / count})`}
          fill={c}
          stroke={SUMI}
          strokeWidth={0.7}
        />
      )),
    )}
    <circle r={r * 0.2} fill={OCHRE} stroke={SUMI} strokeWidth={0.8} />
  </g>
);

export const Plum: React.FC<{ at: P; r: number; t: number }> = ({
  at: [x, y],
  r,
  t,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${t})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <circle
        key={a}
        cy={-r * 0.62}
        r={r * 0.42}
        transform={`rotate(${a})`}
        fill="#d9b7a0"
        stroke={SUMI}
        strokeWidth={0.6}
      />
    ))}
    <circle r={r * 0.24} fill={OCHRE} />
  </g>
);

export const Leaf: React.FC<{ at: P; t: number; c?: string }> = ({
  at: [x, y],
  t,
  c = "#7f8f68",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${t})`}>
    <path
      d="M0 0C6 -9 18 -11 30 0C18 9 6 8 0 0Z"
      fill={c}
      stroke={SUMI}
      strokeWidth={0.7}
    />
    <path d="M2 0H26" stroke={SUMI} strokeWidth={0.7} />
  </g>
);

export const Blossom: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
}> = ({ x, y, r, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${t}) scale(${r / 10})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <path
        key={a}
        d="M0 -1C-6 -4 -6 -10 -1.500 -11L0 -9.500L1.500 -11C6 -10 6 -4 0 -1Z"
        transform={`rotate(${a})`}
        fill="#eec3b0"
        stroke={SUMI}
        strokeWidth={0.8}
      />
    ))}
    <circle r={2} fill="#b5422e" />
  </g>
);

/** Petals crossing the picture from the upper right. */
export const Petals: React.FC<{ frame: number; count?: number }> = ({
  frame,
  count = 9,
}) => (
  <g>
    {Array.from({ length: count }, (_, i) => {
      const r = (k: string) => random(`petal${i}${k}`);
      const t = (frame * (1.1 + r("v")) + r("s") * 900) % 900;
      return (
        <path
          key={i}
          d="M0 0C-5 -4 -4 -11 0 -12C4 -11 5 -4 0 0Z"
          transform={`translate(${720 - t * 0.55 - r("x") * 120} ${200 + t}) rotate(${t * 1.6 + r("a") * 360})`}
          fill="#eec3b0"
          stroke={SUMI}
          strokeWidth={0.8}
        />
      );
    })}
  </g>
);
