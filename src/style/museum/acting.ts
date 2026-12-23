import {
  createPerformance,
  type ArmTrack,
  type Key,
  type Performance,
  type Side,
  standSteps,
  walkSteps,
} from "../../characters/human";
import { BODY } from "./wardrobe";

type Build = "male" | "female";
export type V3 = readonly [number, number, number];

const BODIES = {
  male: { shoulder: 1.345, half: 0.192, arm: 0.553 },
  female: { shoulder: 1.292, half: 0.158, arm: 0.515 },
};

/** Hand key that brings the wrist toward a world point, as far as it reaches. */
export const aim = (
  build: Build,
  at: readonly [number, number],
  yaw: number,
  side: Side,
  target: V3,
  max = 0.9,
): V3 => {
  const b = BODIES[build];
  const a = (yaw * Math.PI) / 180;
  const s = side === "L" ? 1 : -1;
  const left = [Math.cos(a), -Math.sin(a)];
  const v = [
    target[0] - at[0] - left[0] * s * b.half,
    target[1] - b.shoulder,
    target[2] - at[1] - left[1] * s * b.half,
  ];
  const out = (v[0] * left[0] + v[2] * left[1]) * s;
  const forward = v[0] * Math.sin(a) + v[2] * Math.cos(a);
  const local = [out / b.arm, v[1] / b.arm, forward / b.arm];
  const k = Math.min(1, max / Math.hypot(...local));
  return [local[0] * k, local[1] * k, local[2] * k];
};

type Style = {
  elbow: V3;
  palm: V3;
  fingers: readonly [number, number, number, number, number];
};
/** Tested elbow, palm and finger settings. */
export const STYLES = {
  hang: {
    elbow: [0.2, 0, -1],
    palm: [-1, 0, -0.15],
    fingers: [0.3, 0.2, 0.26, 0.31, 0.36],
  },
  open: {
    elbow: [0.45, -0.8, -0.6],
    palm: [-0.35, 1, 0.1],
    fingers: [0.08, 0.06, 0.1, 0.15, 0.2],
  },
  point: {
    elbow: [0.6, -0.9, -0.5],
    palm: [-0.55, -0.8, 0],
    fingers: [0.75, 0, 0.72, 0.8, 0.84],
  },
  hip: {
    elbow: [1, 0, -0.55],
    palm: [-1, 0, -0.1],
    fingers: [0.35, 0.4, 0.45, 0.5, 0.52],
  },
  rest: {
    elbow: [0.6, -0.5, -0.8],
    palm: [-0.2, -1, 0.1],
    fingers: [0.25, 0.2, 0.24, 0.28, 0.32],
  },
  level: {
    elbow: [0.6, -0.6, -0.8],
    palm: [-0.15, -1, 0.25],
    fingers: [0.15, 0.05, 0.07, 0.11, 0.16],
  },
  grip: {
    elbow: [0.7, -0.7, -0.5],
    palm: [-1, 0, 0.2],
    fingers: [0.7, 0.7, 0.74, 0.78, 0.8],
  },
  cup: {
    elbow: [0.5, -0.9, -0.3],
    palm: [-0.9, 0.1, 0.3],
    fingers: [0.4, 0.42, 0.46, 0.5, 0.55],
  },
  heart: {
    elbow: [0.9, -0.7, 0],
    palm: [-0.2, 0.05, -1],
    fingers: [0.15, 0.14, 0.18, 0.22, 0.28],
  },
  steady: {
    elbow: [0.9, -0.4, -0.5],
    palm: [-1, 0, 0.1],
    fingers: [0.15, 0.22, 0.26, 0.3, 0.34],
  },
  egg: {
    elbow: [0.5, -1, 0.45],
    palm: [-0.5, 0.75, 0.2],
    fingers: [0.42, 0.42, 0.46, 0.55, 0.6],
  },
  show: {
    elbow: [0.3, -1, 0.1],
    palm: [-0.5, 0.75, 0.2],
    fingers: [0.42, 0.42, 0.46, 0.55, 0.6],
  },
  wave: {
    elbow: [0.3, -1, 0.6],
    palm: [0, 0.35, 1],
    fingers: [0.06, 0.04, 0.04, 0.06, 0.1],
  },
} satisfies Record<string, Style>;
export type StyleName = keyof typeof STYLES;

export const HANG: V3 = [0.14, -0.965, 0.07];
export const HIP: V3 = [0.1, -0.56, 0.13];

type ArmKey = readonly [frame: number, hand: V3, style: StyleName];
/** Arm track from [frame, hand position, style] keys. */
export const arm = (
  keys: readonly ArmKey[],
  swing: readonly Key[] = [[0, 0]],
  gain = 1,
): ArmTrack => ({
  swing,
  swingGain: gain,
  hand: keys.map(([f, h]) => [f, ...h]),
  elbow: keys.map(([f, , s]) => [f, ...STYLES[s].elbow]),
  palm: keys.map(([f, , s]) => [f, ...STYLES[s].palm]),
  fingers: keys.map(([f, , s]) => [f, ...STYLES[s].fingers]),
});

export type Spot = { build: Build; at: readonly [number, number]; yaw: number };
/** A person standing at a spot; `acting` overrides any channel. */
export const stand = (
  spot: Spot,
  duration: number,
  seed: number,
  acting: Partial<Performance>,
): Performance =>
  createPerformance(spot.yaw, {
    duration,
    proportions: BODY[spot.build],
    steps: standSteps(spot.at, spot.yaw),
    seed,
    ...acting,
  });

/** Shifts weight between the feet; amounts are metres to screen right. */
export const sway = (
  spot: Spot,
  keys: readonly (readonly [number, number])[],
) =>
  keys.map(([f, d]): Key => {
    const a = (spot.yaw * Math.PI) / 180;
    return [f, spot.at[0] + d * Math.cos(a), spot.at[1] - d * Math.sin(a)];
  });

type Enter = {
  build: Build;
  from: readonly [number, number];
  to: readonly [number, number];
  start: number;
};
/** A straight walk plus the arm swing that fits it. Spread into createPerformance. */
export const enter = ({ from, to, start }: Enter) => {
  const w = walkSteps({ from, to, start });
  const swing: Key[] = [
    [0, 1],
    [w.end - 14, 1],
    [w.end + 12, 0],
  ];
  return { ...w, swing };
};
