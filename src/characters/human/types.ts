import type { Quaternion, Vector3 } from "three";
import type { Key } from "./curves";

/**
 * Conventions: metres, Y up. A yaw of 0 faces the camera (+Z), 90 faces screen
 * right (+X) and 180 faces the back wall. Local axes: +X = the character's own
 * left, +Y = up, +Z = forward.
 */
export type Side = "L" | "R";
export const SIDES: readonly Side[] = ["L", "R"];
export const sideSign = (side: Side) => (side === "L" ? 1 : -1);

export type Proportions = {
  hipHalf: number;
  thigh: number;
  shin: number;
  ankle: number;
  /** pelvis -> waist, waist -> chest, chest -> neck base */
  spine: readonly [number, number, number];
  shoulderHalf: number;
  shoulderUp: number;
  upperArm: number;
  foreArm: number;
  neck: number;
  /** Distances along the sole from the ankle's ground projection. */
  heel: number;
  ball: number;
  toe: number;
};

/** One footfall. The sole stays locked to x/z/yaw from `strike` to `lift`. */
export type FootStep = {
  foot: Side;
  strike: number;
  lift: number;
  x: number;
  z: number;
  yaw: number;
  /** Toe-up angle at heel strike, degrees. */
  strikePitch?: number;
  /** Heel-up angle at toe-off, degrees. */
  offPitch?: number;
  /** Extra mid-swing height, metres. */
  clearance?: number;
};

/** [frame, out, up, forward] in arm lengths from the shoulder, chest space. */
export type ArmTrack = {
  hand: readonly Key[];
  /** [frame, out, up, forward] direction the elbow points toward. */
  elbow: readonly Key[];
  /** [frame, out, up, forward] palm normal. */
  palm: readonly Key[];
  /** [frame, thumb, index, middle, ring, little] curl, 0 open .. 1 fist. */
  fingers: readonly Key[];
  /** [frame, weight] of the procedural walking swing. */
  swing: readonly Key[];
  /** Swing amplitude multiplier; use to break left/right symmetry. */
  swingGain: number;
  /**
   * [frame, x, y, z] world direction a held handle should point. When given,
   * the palm is turned to follow it and `palm` is ignored.
   */
  aim?: readonly Key[];
};

export type Performance = {
  duration: number;
  proportions: Proportions;
  steps: readonly FootStep[];
  /** [frame, x, z] pelvis keys for standing beats, merged with gait keys. */
  weight: readonly Key[];
  /** [frame, metres] added to the pelvis height. */
  crouch: readonly Key[];
  /** World yaw of pelvis and of the chest: offsetting them gives the twist. */
  pelvisYaw: readonly Key[];
  chestYaw: readonly Key[];
  /** [frame, pitch, roll] degrees. */
  chestLean: readonly Key[];
  /** [frame, world yaw, pitch, roll] degrees. */
  head: readonly Key[];
  arms: Record<Side, ArmTrack>;
  /** [frame, horizontal, vertical] eye direction, -1..1. */
  gaze: readonly Key[];
  /** [frame, brow raise, smile, mouth open] */
  face: readonly Key[];
  blinks: readonly number[];
  seed: number;
};

export type LegPose = {
  hip: Vector3;
  knee: Vector3;
  ankle: Vector3;
  foot: Quaternion;
  /** Heel-up angle in radians (negative = toes up). */
  footPitch: number;
  toeBend: number;
  planted: boolean;
};

export type ArmPose = {
  shoulder: Vector3;
  elbow: Vector3;
  wrist: Vector3;
  /** Unit hinge axis of the elbow. */
  hinge: Vector3;
  fingersDir: Vector3;
  palm: Vector3;
  curls: number[];
};

export type Pose = {
  pelvis: Vector3;
  pelvisQ: Quaternion;
  waist: Vector3;
  spineQ: Quaternion;
  chest: Vector3;
  chestQ: Quaternion;
  neckBase: Vector3;
  headJoint: Vector3;
  headCenter: Vector3;
  headQ: Quaternion;
  legs: Record<Side, LegPose>;
  arms: Record<Side, ArmPose>;
  /** 1 when the left leg carries the body, 0 when the right one does. */
  load: number;
  breath: number;
  gaze: [number, number];
  blink: number;
  brow: number;
  smile: number;
  mouth: number;
  /** Lagging cloth and hair, world-space offset plus twist in radians. */
  hem: { offset: Vector3; twist: number };
  hair: { offset: Vector3; twist: number };
  scarf: Vector3[];
};
