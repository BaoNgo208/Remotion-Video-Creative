import { Euler, Quaternion, Vector3 } from "three";
import { clamp, DEG, hermite, type Key, minJerk } from "./curves";
import type { FootStep, Proportions, Side } from "./types";

/**
 * Footstep-driven locomotion. Feet are authored as world-locked footfalls and
 * the body is derived from them, so stance feet cannot slide.
 */

export type FootState = {
  ankle: Vector3;
  yaw: number;
  pitch: number;
  toeBend: number;
  planted: boolean;
};

const LANDING = 4.5;
const ROLL_OFF = 11;

export const footQuaternion = (yaw: number, pitch: number) =>
  new Quaternion().setFromEuler(new Euler(pitch, yaw, 0, "YXZ"));

/** Ankle position while the sole rocks about its heel (pitch<0) or ball. */
const rockerAnkle = (step: FootStep, pitch: number, p: Proportions) => {
  const yaw = step.yaw * DEG;
  const pivotZ = pitch < 0 ? -p.heel : p.ball;
  const flat = footQuaternion(yaw, 0);
  const pivot = new Vector3(0, 0, pivotZ).applyQuaternion(flat);
  return new Vector3(0, p.ankle, -pivotZ)
    .applyQuaternion(footQuaternion(yaw, pitch))
    .add(pivot)
    .add(new Vector3(step.x, 0, step.z));
};

const stancePitch = (step: FootStep, frame: number) => {
  const strike = (step.strikePitch ?? -17) * DEG;
  const off = (step.offPitch ?? 48) * DEG;
  const landing = clamp((frame - step.strike) / LANDING);
  // Heel rise accelerates into push-off instead of easing symmetrically.
  const roll = clamp((frame - (step.lift - ROLL_OFF)) / ROLL_OFF);
  return strike * (1 - landing) ** 2 + off * roll * roll;
};

const stance = (step: FootStep, frame: number, p: Proportions): FootState => {
  const pitch = stancePitch(step, frame);
  return {
    ankle: rockerAnkle(step, pitch, p),
    yaw: step.yaw * DEG,
    pitch,
    toeBend: Math.max(0, pitch),
    planted: true,
  };
};

/** Lowest point of the sole; used to keep the swing foot off the floor. */
export const soleClearance = (s: FootState, p: Proportions) => {
  const at = (y: number, z: number) =>
    s.ankle.y + y * Math.cos(s.pitch) - z * Math.sin(s.pitch);
  const ball = at(-p.ankle, p.ball);
  const toe = ball - (p.toe - p.ball) * Math.sin(s.pitch - s.toeBend);
  return Math.min(at(-p.ankle, -p.heel), ball, toe);
};

export const footAt = (
  steps: readonly FootStep[],
  foot: Side,
  frame: number,
  p: Proportions,
): FootState => {
  const mine = steps.filter((s) => s.foot === foot);
  let i = 0;
  while (i < mine.length - 1 && frame >= mine[i + 1].strike) i++;
  const from = mine[i];
  if (frame <= from.lift || i === mine.length - 1)
    return stance(from, frame, p);

  // Swing: leaves with the push-off velocity and arrives with the landing one.
  const to = mine[i + 1];
  const span = to.strike - from.lift;
  const u = (frame - from.lift) / span;
  const h = 0.25;
  const a0 = stance(from, from.lift - h, p);
  const a1 = stance(from, from.lift, p);
  const b0 = stance(to, to.strike, p);
  const b1 = stance(to, to.strike + h, p);
  const axis = (key: "x" | "y" | "z") =>
    hermite(
      a1.ankle[key],
      ((a1.ankle[key] - a0.ankle[key]) / h) * span,
      b0.ankle[key],
      ((b1.ankle[key] - b0.ankle[key]) / h) * span,
      u,
    );
  const ankle = new Vector3(axis("x"), axis("y"), axis("z"));
  ankle.y += (to.clearance ?? 0.035) * 16 * u * u * (1 - u) * (1 - u);
  const state: FootState = {
    ankle,
    yaw: from.yaw * DEG + (to.yaw - from.yaw) * DEG * minJerk(u * 1.05),
    pitch: hermite(
      a1.pitch,
      ((a1.pitch - a0.pitch) / h) * span * 0.6,
      b0.pitch,
      ((b1.pitch - b0.pitch) / h) * span,
      u,
    ),
    toeBend: a1.toeBend * (1 - clamp(u / 0.45)) ** 2,
    planted: false,
  };
  const minimum = 0.012 * Math.min(1, u * 6, (1 - u) * 6);
  const low = soleClearance(state, p);
  if (low < minimum) state.ankle.y += minimum - low;
  return state;
};

/**
 * Derives the pelvis path from the footfalls: centred in double support and
 * carried over the stance foot in single support. That is the weight transfer.
 * Returns [frame, x, z] and [frame, height offset] keys.
 */
export const gaitKeys = (steps: readonly FootStep[]) => {
  const path: Key[] = [];
  const height: Key[] = [];
  const ordered = [...steps].sort((a, b) => a.strike - b.strike);
  for (let i = 1; i < ordered.length; i++) {
    const step = ordered[i];
    const other = ordered[i - 1];
    if (other.foot === step.foot) continue;
    const stride = Math.hypot(step.x - other.x, step.z - other.z);
    // The body runs slightly ahead of the feet in proportion to the stride.
    const lead = Math.min(0.05, stride * 0.05) / Math.max(stride, 0.01);
    const ahead = [(step.x - other.x) * lead, (step.z - other.z) * lead];
    if (other.lift < 9999) {
      const mid = (step.strike + other.lift) / 2;
      if (other.lift - step.strike < 14) {
        path.push([
          mid,
          (step.x + other.x) / 2 + ahead[0],
          (step.z + other.z) / 2 + ahead[1],
        ]);
        height.push([mid, -0.016 - 0.054 * Math.min(1, stride / 0.6) ** 2]);
      }
      const next = ordered[i + 1];
      if (next) {
        // Over the stance foot, slightly medial of the ankle.
        const time = (other.lift + next.strike) / 2;
        const side = step.foot === "L" ? 1 : -1;
        const medial = 0.036;
        const yaw = step.yaw * DEG;
        path.push([
          time,
          step.x - side * Math.cos(yaw) * medial + ahead[0] * 0.8,
          step.z + side * Math.sin(yaw) * medial + ahead[1] * 0.8,
        ]);
        height.push([time, i === ordered.length - 2 ? -0.004 : -0.008]);
      }
    }
  }
  // A character who only stands has no gait: rest between the feet.
  if (height.length === 0) height.push([0, -0.004]);
  if (path.length === 0) {
    const feet = (["L", "R"] as const).map((side) =>
      ordered.find((s) => s.foot === side),
    );
    const [l, r] = feet;
    if (l && r) path.push([0, (l.x + r.x) / 2, (l.z + r.z) / 2]);
  }
  return { path, height };
};
