import { clamp, lerp, type P } from "./motion";

export type HandShape =
  | "rest"
  | "flat"
  | "point"
  | "pinch"
  | "grip"
  | "hold"
  | "write";

/** Curl of index to little finger, splay, thumb angle and bend, contact x, y. */
export type HandPose = readonly number[];

/**
 * The hand lies along +x from the wrist, back of the hand to the viewer and
 * thumb at -y. `contact` is the spot that touches things.
 */
export const HANDS: Record<HandShape, HandPose> = {
  rest: [0.3, 0.36, 0.42, 0.48, 5, -40, 24, 36, 0],
  flat: [0.06, 0.04, 0.08, 0.12, 5, -44, 20, 38, 0],
  point: [0.02, 0.86, 0.94, 1, 1, -24, 34, 53, -9],
  pinch: [0.52, 0.62, 0.72, 0.82, 1, -30, 32, 41, -12],
  grip: [0.84, 0.86, 0.9, 0.94, 1, -24, 34, 31, 0],
  hold: [0.26, 0.24, 0.3, 0.38, 1, -52, 22, 36, 0],
  write: [0.36, 0.62, 0.8, 0.92, 1, -26, 30, 44, -11],
};

export const blendHands = (a: HandPose, b: HandPose, k: number): HandPose =>
  a.map((v, i) => lerp(v, b[i], clamp(k)));

export type Bone = readonly [from: P, r0: number, to: P, r1: number];

const RAD = Math.PI / 180;
const BASE: readonly P[] = [
  [21, -9.4],
  [23, -3.1],
  [22, 3.2],
  [18.5, 9],
];
const LENGTH = [31, 34, 31, 25];
const WIDTH = [4.7, 4.9, 4.7, 4.1];

/** Finger bones in hand coordinates, tip bone first. */
export const fingerBones = (pose: HandPose): Bone[][] =>
  BASE.map((base, i) => {
    const curl = pose[i];
    const side = (i - 1.5) * pose[4] * RAD;
    const l1 = LENGTH[i] * 0.56 * Math.cos(curl * 66 * RAD);
    const l2 = LENGTH[i] * 0.44 * Math.cos(curl * 150 * RAD);
    const at = (l: number): P => [
      base[0] + l * Math.cos(side),
      base[1] + l * Math.sin(side),
    ];
    const r = WIDTH[i];
    return [
      [at(l1), r, at(l1 + l2), r * 0.86],
      [base, r, at(l1), r],
    ];
  });

export const thumbBones = (pose: HandPose): Bone[] => {
  const a = pose[5] * RAD;
  const b = (pose[5] + pose[6]) * RAD;
  const root: P = [5, -6];
  const mid: P = [root[0] + 18 * Math.cos(a), root[1] + 18 * Math.sin(a)];
  const tip: P = [mid[0] + 14 * Math.cos(b), mid[1] + 14 * Math.sin(b)];
  return [
    [root, 6, mid, 5.2],
    [mid, 5.2, tip, 4.3],
  ];
};
