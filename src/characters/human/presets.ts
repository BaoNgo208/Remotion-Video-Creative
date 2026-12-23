import type { Key } from "./curves";
import { FEMALE } from "./look";
import type { ArmTrack, FootStep, Performance, Side } from "./types";

type Point = readonly [x: number, z: number];

const place = (at: Point, yaw: number, foot: Side, half: number) => {
  const a = (yaw * Math.PI) / 180;
  const s = foot === "L" ? half : -half;
  return { x: at[0] + Math.cos(a) * s, z: at[1] - Math.sin(a) * s };
};

/** Both feet planted for the whole shot. */
export const standSteps = (at: Point, yaw: number): FootStep[] =>
  (["L", "R"] as const).map((foot, i) => ({
    foot,
    strike: -200 + i * 10,
    lift: 9999,
    ...place(at, yaw, foot, 0.085),
    yaw: yaw + (foot === "L" ? 7 : -7),
  }));

/**
 * Footfalls for a straight walk that starts and ends standing. Use a negative
 * `start` to enter already walking. Spread `weight` into Performance.weight.
 */
export const walkSteps = (options: {
  from: Point;
  to: Point;
  /** Frame at which the first foot leaves the floor. */
  start: number;
  /** Metres per step; 0.48 strolls, 0.6 is brisk. */
  stepLength?: number;
  /** Frames per step at 30 fps; 18 strolls, 15 is brisk. */
  stepFrames?: number;
}) => {
  const { from, to, start, stepLength = 0.52, stepFrames = 17 } = options;
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const distance = Math.hypot(dx, dz);
  const yaw = (Math.atan2(dx, dz) * 180) / Math.PI;
  const count = Math.max(1, Math.round(distance / stepLength));
  const steps = standSteps(from, yaw);
  const overlap = stepFrames * 0.22;
  for (let i = 1; i <= count + 1; i++) {
    const foot: Side = i % 2 ? "L" : "R";
    const closing = i > count;
    const along = Math.min(i, count) / count;
    const at: Point = [from[0] + dx * along, from[1] + dz * along];
    const strike = start + stepFrames * (i - 0.25);
    const previous = steps[steps.length - 2];
    previous.lift = i === 1 ? start : steps[steps.length - 1].strike + overlap;
    previous.offPitch = closing || i === 1 ? 30 : 46;
    steps.push({
      foot,
      strike,
      lift: 9999,
      ...place(at, yaw, foot, i >= count ? 0.08 : 0.045),
      yaw: yaw + (foot === "L" ? 5 : -5),
      strikePitch: closing ? -5 : i >= count - 1 ? -10 : -17,
    });
  }
  const end = start + stepFrames * (count + 0.75);
  const weight: Key[] = [
    [start - 16, from[0], from[1]],
    [end + 14, to[0], to[1]],
  ];
  return { steps, weight, yaw, end };
};

/** Arm that swings while `swing` is 1 and hangs naturally while it is 0. */
export const relaxedArm = (
  swing: readonly Key[] = [[0, 0]],
  swingGain = 1,
): ArmTrack => ({
  swing,
  swingGain,
  hand: [[0, 0.14, -0.965, 0.07]],
  elbow: [[0, 0.2, 0, -1]],
  palm: [[0, -1, 0, -0.15]],
  fingers: [[0, 0.3, 0.2, 0.26, 0.31, 0.36]],
});

/** Fills every channel with a calm neutral pose; override what the shot acts. */
export const createPerformance = (
  heading: number,
  overrides: Pick<Performance, "duration" | "steps"> & Partial<Performance>,
): Performance => ({
  proportions: FEMALE,
  weight: [],
  crouch: [[0, 0]],
  pelvisYaw: [[0, heading]],
  chestYaw: [[0, heading]],
  chestLean: [[0, 1, 0]],
  head: [[0, heading, 0, 0]],
  arms: { L: relaxedArm(), R: relaxedArm([[0, 0]], 0.92) },
  gaze: [[0, 0, 0]],
  face: [[0, 0, 0.2, 0]],
  blinks: [24, 97, 171, 262],
  seed: 1,
  ...overrides,
});
