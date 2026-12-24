/**
 * Puts the engine's joints under the washes. The engine only says where the
 * joints are; everything seen is drawn for this style.
 */
import { Vector3 } from "three";
import type { Pose, Side } from "../../characters/human";
import { curve, type P } from "./ink";

export type Warp = (q: P) => P;
export type Limb = { shoulder: P; elbow: P; wrist: P };
export type Figure = { body: Warp; head: string; arm: (side: Side) => Limb };

/** Pixels per metre. */
export const METRE = 640;
const NECK: P = [352, 540];
/** She faces us, so her left arm is on the right. */
const SHOULDER: Record<Side, P> = { R: [240, 632], L: [464, 632] };

const DEG = 180 / Math.PI;
const n = (v: number) => v.toFixed(1);
export const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const mix = (a: P, b: P, t: number): P => add(a, sub(b, a), t);
const flat = (v: Vector3): P => [v.x * METRE, -v.y * METRE];
const ease = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};
/** Clockwise tilt on screen. */
const tilt = (q: Pose["headQ"]) => {
  const up = new Vector3(0, 1, 0).applyQuaternion(q);
  return Math.atan2(up.x, up.y) * DEG;
};

/** `rest` is the pose of the still picture. */
export const figureAt = (pose: Pose, rest: Pose): Figure => {
  // She sits, so only what moves against the pelvis counts.
  const moved = (pick: (p: Pose) => Vector3) =>
    sub(
      sub(flat(pick(pose)), flat(pose.pelvis)),
      sub(flat(pick(rest)), flat(rest.pelvis)),
    );
  const chest = moved((p) => p.neckBase);
  const joint = moved((p) => p.headJoint);
  const torso: Warp = (q) => add(q, chest, ease((850 - q[1]) / 270));
  const armAt = (side: Side): Limb => {
    const bones = pose.arms[side];
    const restAt = sub(flat(rest.arms[side].shoulder), flat(rest.pelvis));
    const at = (v: Vector3) =>
      add(SHOULDER[side], sub(sub(flat(v), flat(pose.pelvis)), restAt));
    return {
      shoulder: mix(at(bones.shoulder), torso(SHOULDER[side]), 0.8),
      elbow: at(bones.elbow),
      wrist: at(bones.wrist),
    };
  };
  const arms = { L: armAt("L"), R: armAt("R") };
  // The still's body includes the hanging sleeves; it narrows when one leaves.
  const raised = (side: Side) => ease((770 - arms[side].wrist[1]) / 130);
  const body: Warp = (q) => {
    const out = q[0] - NECK[0];
    const flank = ease((Math.abs(out) - 90) / 60) * ease((q[1] - 640) / 130);
    const pull = 42 * flank * raised(out > 0 ? "L" : "R");
    return add(torso(q), [-Math.sign(out) * pull, 0]);
  };
  return {
    body,
    head: `translate(${n(joint[0])} ${n(joint[1])}) rotate(${n(5 + tilt(pose.headQ) - tilt(rest.headQ))} 352 520)`,
    arm: (side) => arms[side],
  };
};
/**
 * Elbow for a hand that is placed directly on screen: `a` is the shoulder, `c`
 * the wrist. `side` chooses which way the arm folds.
 */
export const bend = (
  a: P,
  c: P,
  upper: number,
  lower: number,
  side: 1 | -1 = 1,
): P => {
  const [x, y] = sub(c, a);
  const l = Math.hypot(x, y) || 1;
  const d = Math.min(l, (upper + lower) * 0.998);
  const along = (upper * upper + d * d - lower * lower) / (2 * d);
  const off = Math.sqrt(Math.max(0, upper * upper - along * along)) * side;
  return [a[0] + (x * along - y * off) / l, a[1] + (y * along + x * off) / l];
};

/** Rewrites an absolute M L H V Q C Z path through `warp`. */
export const warpPath = (d: string, warp: Warp) => {
  let at: P = [0, 0];
  return d.replace(
    /([MLHVQCZ])([^MLHVQCZ]*)/g,
    (_, op: string, rest: string) => {
      if (op === "Z") return "Z";
      const v = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
      const points: P[] = [];
      if (op === "H") v.forEach((x) => points.push([x, at[1]]));
      else if (op === "V") v.forEach((y) => points.push([at[0], y]));
      else for (let i = 0; i < v.length; i += 2) points.push([v[i], v[i + 1]]);
      at = points[points.length - 1];
      const out = points.map(warp).map((q) => `${n(q[0])} ${n(q[1])}`);
      return `${op === "H" || op === "V" ? "L" : op}${out.join(" ")}`;
    },
  );
};

/** Soft closed outline round a line of [point, half width]. */
export const tube = (line: readonly (readonly [P, number])[]) => {
  const side = (s: 1 | -1) =>
    line.map(([q, w], i): P => {
      const [x, y] = sub(
        line[Math.min(i + 1, line.length - 1)][0],
        line[Math.max(i - 1, 0)][0],
      );
      const l = Math.hypot(x, y) || 1;
      return [q[0] - (y / l) * w * s, q[1] + (x / l) * w * s];
    });
  return curve([...side(1), ...side(-1).reverse()]);
};
