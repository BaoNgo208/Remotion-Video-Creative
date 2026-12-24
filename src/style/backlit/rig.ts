/**
 * Puts the engine's joints under the shadows. The engine only says where the
 * joints are; the outlines are drawn for this style.
 */
import { Vector3 } from "three";
import type { Pose, Side } from "../../characters/human";

export type P = readonly [number, number];
export type Warp = (q: P) => P;

const DEG = 180 / Math.PI;
const n = (v: number) => v.toFixed(1);
export const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const mix = (a: P, b: P, t: number): P => add(a, sub(b, a), t);
export const spin = (q: P, about: P, degrees: number): P => {
  const c = Math.cos(degrees / DEG);
  const s = Math.sin(degrees / DEG);
  const [x, y] = sub(q, about);
  return [about[0] + x * c - y * s, about[1] + x * s + y * c];
};

/** Where a drawn shadow has its joints, in frame pixels. */
export type Build = {
  /** Pixels per metre. */
  metre: number;
  neck: P;
  /** Height of the hips and of the ground. */
  hips: number;
  ground: number;
  /** The arm that acts, and its shoulder. */
  side: Side;
  shoulder: P;
  /** Half widths at shoulder, elbow and cuff. */
  sleeve: readonly [number, number, number];
  hand: number;
};

export type Limb = { shoulder: P; elbow: P; wrist: P };
export type Figure = { body: Warp; head: string; arm: Limb };

const lean = (p: Pose) => {
  const up = new Vector3(0, 1, 0).applyQuaternion(p.chestQ);
  return Math.atan2(up.x, up.y) * DEG;
};
/** Clockwise on screen, whichever way the head faces. */
const nod = (p: Pose) => {
  const f = new Vector3(0, 0, 1).applyQuaternion(p.headQ);
  return Math.atan2(-f.y, Math.hypot(f.x, f.z)) * DEG * Math.sign(f.x);
};
const ease = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};

/** `rest` is the pose in which the shadow was drawn. */
export const figureAt = (pose: Pose, rest: Pose, build: Build): Figure => {
  const { metre, neck, hips, ground, side, shoulder } = build;
  const flat = (v: Vector3): P => [v.x * metre, -v.y * metre];
  const moved = (pick: (p: Pose) => Vector3) =>
    sub(flat(pick(pose)), flat(pick(rest)));
  const turn = lean(pose) - lean(rest);
  const chest = moved((p) => p.neckBase);
  const pelvis = moved((p) => p.pelvis);
  const joint = moved((p) => p.headJoint);
  // Feet stay planted, the hips carry the legs, the chest carries the rest.
  const body: Warp = (q) => {
    if (q[1] >= hips) {
      return add(q, pelvis, 1 - ease((q[1] - hips) / (ground - 24 - hips)));
    }
    const up = ease((hips - q[1]) / ((hips - neck[1]) * 0.85));
    return mix(add(q, pelvis), add(spin(q, neck, turn), chest), up);
  };
  const bones = pose.arms[side];
  const shift = sub(shoulder, flat(rest.arms[side].shoulder));
  const at = (v: Vector3) => add(flat(v), shift);
  return {
    body,
    head: `translate(${n(joint[0])} ${n(joint[1])}) rotate(${n(nod(pose) - nod(rest))} ${n(neck[0])} ${n(neck[1] - 0.05 * metre)})`,
    arm: {
      // Mostly carried by the torso, so it never lifts off the shoulder line.
      shoulder: mix(at(bones.shoulder), body(shoulder), 0.8),
      elbow: at(bones.elbow),
      wrist: at(bones.wrist),
    },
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

/** One tapering piece with round ends. Pieces of one shadow melt together. */
export const taper = (a: P, b: P, ra: number, rb: number) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const base = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const open = Math.acos(Math.max(-1, Math.min(1, (ra - rb) / d)));
  const on = (c: P, r: number, t: number) =>
    `${n(c[0] + Math.cos(t) * r)} ${n(c[1] + Math.sin(t) * r)}`;
  const big = open < Math.PI / 2 ? 1 : 0;
  return `M${on(a, ra, base + open)}A${n(ra)} ${n(ra)} 0 ${big} 1 ${on(a, ra, base - open)}L${on(b, rb, base - open)}A${n(rb)} ${n(rb)} 0 ${1 - big} 1 ${on(b, rb, base + open)}Z`;
};

/** Position of a hand: x runs along it, y towards the palm. */
export type HandFrame = { wrist: P; along: P; palm: P; size: number };

/** `bend` turns the hand from the forearm, positive towards the palm. */
export const handAt = (
  { elbow, wrist }: Limb,
  build: Build,
  bend: number,
  /** 1 when the palm is clockwise of the fingers on screen, else -1. */
  palm: 1 | -1,
): HandFrame => {
  const [x, y] = sub(wrist, elbow);
  const l = Math.hypot(x, y) || 1;
  const along = spin([x / l, y / l], [0, 0], bend * palm);
  return {
    wrist,
    along,
    palm: [-along[1] * palm, along[0] * palm],
    size: build.hand,
  };
};

export const inHand = (h: HandFrame, [x, y]: P): P =>
  add(add(h.wrist, h.along, x * h.size), h.palm, y * h.size);
