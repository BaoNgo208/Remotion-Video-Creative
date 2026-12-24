/** A soft hand seen from its back: a wash, with thin lines between fingers. */
import React from "react";
import { type P, SKIN, UMBER } from "./ink";
import { mix, tube } from "./rig";

const DEG = Math.PI / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Knuckle, bones, half width, spread in degrees. Thumb last. */
const FINGERS: { from: P; bones: number[]; width: number; spread: number }[] = [
  { from: [36, -19], bones: [13, 10, 8], width: 6.2, spread: -9 },
  { from: [41, -7], bones: [16, 12, 9], width: 6.8, spread: -3 },
  { from: [41, 6], bones: [16, 12, 9], width: 6.8, spread: 3 },
  { from: [37, 18], bones: [14, 11, 8], width: 6.5, spread: 9 },
];
const THUMB: { from: P; bones: number[] } = {
  from: [12, 20],
  bones: [15, 12, 9],
};
const PALM =
  "M-8 -17C6 -19 24 -27 38 -26C46 -22 49 -10 49 0C49 12 46 22 38 25C28 27 18 29 8 26C0 23 -4 18 -8 17Z";

export type HandPose = {
  /** The wrist, and the screen direction of the fingers in degrees. */
  at: P;
  angle: number;
  /** 0 straight fingers, 1 folded towards the viewer's far side. */
  curl: number;
  /** 0 fingers together, 1 apart. */
  spread: number;
};

export const Hand: React.FC<
  HandPose & {
    id: string;
    /** 1 when the thumb is clockwise of the fingers on screen, else -1. */
    thumb: 1 | -1;
    fill?: string;
  }
> = ({ id, at, angle, curl, spread, thumb, fill = SKIN }) => {
  const lines = FINGERS.map((f) => {
    // Seen from the back, a folding finger mostly gets shorter.
    const turn = f.spread * lerp(0.35, 1.5, spread) * DEG;
    let q: P = f.from;
    const line: [P, number][] = [[q, f.width]];
    f.bones.forEach((b, i) => {
      const l = b * lerp(1, [0.8, 0.45, 0.25][i], curl);
      q = [q[0] + Math.cos(turn) * l, q[1] + Math.sin(turn) * l];
      line.push([q, f.width * [0.98, 0.9, 0.66][i]]);
    });
    return line;
  });
  const fingers = lines.map(tube);
  // Only the gaps between neighbours are drawn, from the knuckles outwards.
  const gaps = lines.slice(1).map((b, i) => {
    const a = lines[i];
    const [p, q, r] = [0, 1, 2].map((k) => mix(a[k][0], b[k][0], 0.5));
    return `M${p.join(" ")}Q${q.join(" ")} ${r.join(" ")}`;
  });
  let turn = lerp(26, 58, spread) * DEG;
  let q = THUMB.from;
  const line: [P, number][] = [[q, 9]];
  THUMB.bones.forEach((b, i) => {
    q = [q[0] + Math.cos(turn) * b, q[1] + Math.sin(turn) * b];
    turn -= lerp(16, 10, spread) * DEG;
    line.push([q, [8, 7, 5][i]]);
  });
  const all = [tube(line), PALM, ...fingers];
  return (
    <g
      transform={`translate(${at[0].toFixed(1)} ${at[1].toFixed(1)}) rotate(${angle.toFixed(1)}) scale(1 ${thumb})`}
    >
      <clipPath id={`h-${id}`}>
        {all.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </clipPath>
      <g clipPath={`url(#h-${id})`}>
        <rect x={-20} y={-50} width={130} height={110} fill={fill} />
        {/* Pools at the wrist and along both edges */}
        <path
          d="M-14 -34V34M0 -32Q40 -42 90 -26M0 34Q40 42 90 26"
          fill="none"
          stroke={UMBER}
          strokeWidth={14}
          opacity={0.42}
          style={{ filter: "blur(7px)" }}
        />
        <ellipse
          cx={30}
          cy={-2}
          rx={20}
          ry={13}
          fill="#fff0cc"
          opacity={0.28}
          style={{ filter: "blur(6px)" }}
        />
        <g
          fill="none"
          stroke={UMBER}
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity={0.6}
        >
          {gaps.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
    </g>
  );
};
