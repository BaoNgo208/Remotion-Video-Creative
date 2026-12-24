/**
 * A hand as a shadow. Only its outline can be read, so fingers and thumb are
 * separate, with light between them.
 */
import React from "react";
import type { HandFrame, P } from "./rig";

/** Where thumb and forefinger meet, in the hand's own frame. */
export const PINCH: P = [39, 13];
/** Tip of the open hand. */
export const TIP: P = [50, 0];

const DEG = Math.PI / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Bends at each knuckle in degrees: open hand, then pinching. */
const FINGERS: {
  from: P;
  bones: number[];
  open: number[];
  shut: number[];
}[] = [
  { from: [20, -5], bones: [12, 9, 7], open: [-16, 4, 6], shut: [2, 52, 40] },
  { from: [21, -2], bones: [12, 9, 7], open: [-3, 5, 6], shut: [26, 74, 50] },
  { from: [20, 2], bones: [11, 8, 6], open: [10, 6, 6], shut: [50, 82, 40] },
  {
    from: [6, 6],
    bones: [11, 10, 8],
    open: [62, -22, -14],
    shut: [44, -28, -20],
  },
];

export const Hand: React.FC<{
  frame: HandFrame;
  /** 0 open, 1 thumb and forefinger together. */
  pinch: number;
}> = ({ frame, pinch }) => {
  const { wrist, along, palm, size } = frame;
  const m = [along, palm, wrist].flatMap((v, i) =>
    v.map((x) => (i < 2 ? x * size : x).toFixed(3)),
  );
  return (
    <g transform={`matrix(${m.join(" ")})`}>
      <path
        d="M-8 -9Q8 -12 22 -9.5Q28 -4 25 6Q14 13 2 11L-8 9Z"
        strokeWidth={0}
      />
      {FINGERS.map(({ from, bones, open, shut }, i) => {
        let [x, y] = from;
        let turn = 0;
        const d = bones.map((b, k) => {
          turn += lerp(open[k], shut[k], pinch);
          x += Math.cos(turn * DEG) * b;
          y += Math.sin(turn * DEG) * b;
          return `L${x.toFixed(1)} ${y.toFixed(1)}`;
        });
        return (
          <path
            key={i}
            d={`M${from.join(" ")}${d.join("")}`}
            fill="none"
            strokeWidth={i === 3 ? 8.6 : 8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
};
