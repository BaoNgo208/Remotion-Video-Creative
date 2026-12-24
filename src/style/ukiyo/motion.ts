/**
 * Moves the hand-drawn figure without cutting it into limbs: every drawn point
 * is carried by one smooth displacement field. Footfalls come from the engine,
 * the sleeve bends between two drawn positions.
 */
import type { Pose } from "../../characters/human";
import type { P } from "./ink";

/** Pixels per metre at her feet. */
export const METRE = 540;

export type Motion = {
  x: number;
  bob: number;
  /** Hem offsets under the leading and trailing foot, and the hem's lift. */
  front: number;
  trail: number;
  lift: number;
  lean: number;
  reach: number;
  /** Sideways lag of hanging cloth. */
  swing: number;
};

const hip = (poses: Pose[], frame: number) =>
  poses[Math.max(0, Math.min(poses.length - 1, frame))].pelvis;

export const motionAt = (
  poses: Pose[],
  frame: number,
  act: {
    /** 0 with the hand on the collar, 1 with the arm held out. */
    reach?: (frame: number) => number;
    /** Pixels at the head: negative towards what she faces. */
    lean?: (frame: number) => number;
    /** Pixels the hanging cloth is blown sideways. */
    wind?: number;
  } = {},
): Motion => {
  const { reach: reachAt = () => 0, lean = () => 0, wind = 0 } = act;
  const pose = poses[Math.min(frame, poses.length - 1)];
  const rest = poses[poses.length - 1];
  const feet = (["L", "R"] as const).map((side) => ({
    x: (pose.legs[side].ankle.x - pose.pelvis.x) * METRE,
    y: (pose.legs[side].ankle.y - rest.legs[side].ankle.y) * METRE,
  }));
  // Soft minimum and maximum, so the lead changes feet without a jump.
  const mid = (feet[0].x + feet[1].x) / 2;
  const half = Math.sqrt(((feet[0].x - feet[1].x) / 2) ** 2 + 36);
  const ahead = 1 / (1 + Math.exp((feet[0].x - feet[1].x) / 14));
  const from = Math.max(0, frame - 5);
  const to = Math.min(poses.length - 1, Math.max(frame + 5, 1));
  const pace =
    ((hip(poses, to).x - hip(poses, from).x) / Math.max(1, to - from)) * METRE;
  const reach = reachAt(frame);
  const pull = reach - reachAt(frame - 6);
  return {
    x: pose.pelvis.x * METRE,
    bob: -(pose.pelvis.y - rest.pelvis.y) * METRE,
    front: mid - half,
    trail: mid + half - pace * 5,
    lift: feet[0].y * ahead + feet[1].y * (1 - ahead),
    lean: lean(frame) + pace * 1.2,
    reach,
    swing: wind - pace * 3 + pull * 46 + Math.sin(frame / 7) * pace * 0.6,
  };
};

const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export type Warp = (q: P) => P;

/** Hem follows the feet, the hips hold, the back leans. */
export const bodyWarp =
  (m: Motion): Warp =>
  ([x, y]) => {
    const down = Math.max(0, Math.min(1, 1 + y / 400));
    const low = down ** 1.6;
    const fore = 1 - smooth(-110, 90, x);
    const up = Math.max(0, (-y - 400) / 300);
    return [
      x + low * (fore * m.front + (1 - fore) * m.trail) + up ** 1.25 * m.lean,
      y + m.bob * (1 - low) - low * down * fore * m.lift * 0.55,
    ];
  };

export const NEAR: P[] = [
  [66, -640],
  [98, -590],
  [114, -520],
  [110, -440],
  [106, -360],
  [96, -290],
  [84, -262],
  [40, -256],
  [-6, -268],
  [-24, -284],
  [-22, -370],
  [-34, -460],
  [-52, -522],
  [-46, -548],
  [-14, -544],
  [28, -556],
  [46, -600],
];
/** The same points with the arm held out. */
const NEAR_OUT: P[] = [
  [66, -640],
  [90, -596],
  [90, -540],
  [68, -480],
  [36, -420],
  [6, -362],
  [-12, -340],
  [-60, -322],
  [-114, -326],
  [-140, -342],
  [-146, -414],
  [-156, -482],
  [-170, -530],
  [-164, -566],
  [-118, -580],
  [-46, -600],
  [20, -630],
];
/** How freely each point hangs. */
const HANG = [
  0, 0, 0.05, 0.3, 0.65, 0.95, 1, 1, 1, 1, 0.6, 0.25, 0, 0, 0, 0, 0,
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Carries anything drawn on the near sleeve along with its outline. */
export const sleeveWarp = (m: Motion): Warp => {
  const shift = NEAR.map(([x, y], i) => [
    lerp(0, NEAR_OUT[i][0] - x, m.reach) + HANG[i] * m.swing,
    // The cloth swings through a small arc rather than sliding.
    lerp(0, NEAR_OUT[i][1] - y, m.reach) - HANG[i] * Math.abs(m.swing) * 0.12,
  ]);
  return ([x, y]) => {
    let sum = 0;
    let dx = 0;
    let dy = 0;
    NEAR.forEach((q, i) => {
      const w = 1 / ((q[0] - x) ** 2 + (q[1] - y) ** 2 + 1) ** 1.5;
      sum += w;
      dx += shift[i][0] * w;
      dy += shift[i][1] * w;
    });
    return [x + dx / sum, y + dy / sum];
  };
};

/** The far sleeve hangs from the elbow. */
export const farWarp =
  (m: Motion): Warp =>
  ([x, y]) => {
    const h = smooth(-600, -240, y);
    return [x + h * m.swing * 1.1, y - h * Math.abs(m.swing) * 0.12];
  };

export const chain =
  (first: Warp, then: Warp): Warp =>
  (q) =>
    then(first(q));

/** Wrist position and turn of the drawn hand. */
export const handAt = (m: Motion) => ({
  at: bodyWarp(m)([lerp(-33, -160, m.reach), lerp(-538, -549, m.reach)]),
  turn: lerp(-27, -84, m.reach),
});
