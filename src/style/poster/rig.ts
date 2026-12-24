/**
 * Puts the engine's joints under a flat drawing. The engine only says where the
 * joints are; every shape is still drawn for this style.
 */
import { Vector3 } from "three";
import type { ArmPose, Pose, Side } from "../../characters/human";

export type P = readonly [number, number];
export type Warp = (q: P) => P;

/** Pixels per metre of the drawn figure. */
export const METRE = 680;
/** Where the still drawing has its neck and shoulders. */
const NECK: P = [318, 578];
const SHOULDER: Record<Side, P> = { R: [245, 622], L: [392, 640] };

const DEG = 180 / Math.PI;
const n = (v: number) => v.toFixed(1);
export const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const mix = (a: P, b: P, t: number): P => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];
export const unit = (a: P): P => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
export const spin = (q: P, about: P, degrees: number): P => {
  const c = Math.cos(degrees / DEG);
  const s = Math.sin(degrees / DEG);
  const [x, y] = sub(q, about);
  return [about[0] + x * c - y * s, about[1] + x * s + y * c];
};

/** Flat view: no perspective, so planes keep their size. */
const flat = (v: Vector3): P => [v.x * METRE, -v.y * METRE];
/** Forward lean of the chest and nod of the head, in degrees on screen. */
const lean = (p: Pose) => {
  const up = new Vector3(0, 1, 0).applyQuaternion(p.chestQ);
  return Math.atan2(up.x, up.y) * DEG;
};
const nod = (p: Pose) => {
  const f = new Vector3(0, 0, 1).applyQuaternion(p.headQ);
  return Math.atan2(-f.y, Math.hypot(f.x, f.z)) * DEG;
};

export type Limb = { shoulder: P; elbow: P; wrist: P };

/**
 * Centre of a fist whose handle points at `tilt` degrees. The hand turns about
 * the wrist, so it never slides off the forearm.
 */
export const gripAt = ({ elbow, wrist }: Limb, tilt: number): P =>
  add(add(wrist, unit(sub(wrist, elbow)), 12), spin([48, 0], [0, 0], tilt));

export type Figure = {
  /** Moves a point of the still drawing's torso. */
  body: Warp;
  /** SVG transform for the head, drawn as one rigid piece. */
  head: string;
  arm: (side: Side) => Limb;
};

/** `rest` is the pose the still drawing shows. */
export const figureAt = (pose: Pose, rest: Pose): Figure => {
  const turn = lean(pose) - lean(rest);
  const neck = sub(flat(pose.neckBase), flat(rest.neckBase));
  const hips = sub(flat(pose.pelvis), flat(rest.pelvis));
  const body: Warp = (q) => {
    const t = Math.max(0, Math.min(1, (940 - q[1]) / 300));
    const up = t * t * (3 - 2 * t);
    return mix(add(q, hips), add(spin(q, NECK, turn), neck), up);
  };
  const tilt = nod(pose) - nod(rest);
  const joint = sub(flat(pose.headJoint), flat(rest.headJoint));
  const arm = (side: Side): Limb => {
    const a: ArmPose = pose.arms[side];
    const shift = sub(SHOULDER[side], flat(rest.arms[side].shoulder));
    const at = (v: Vector3) => add(flat(v), shift);
    const elbow = at(a.elbow);
    const wrist = at(a.wrist);
    return {
      // Mostly carried by the torso, so the cap never lifts off the shoulder line.
      shoulder: mix(at(a.shoulder), body(SHOULDER[side]), 0.8),
      elbow,
      wrist,
    };
  };
  return {
    body,
    head: `translate(${n(joint[0])} ${n(joint[1])}) rotate(${n(tilt)} ${NECK[0]} ${NECK[1] - 40})`,
    arm,
  };
};

/** Elbow on one side of a line from shoulder `a` to wrist `c`, for a hand placed on screen. */
export const bend = (
  a: P,
  c: P,
  upper: number,
  lower: number,
  side: 1 | -1 = 1,
): P => {
  const d = Math.min(
    Math.hypot(c[0] - a[0], c[1] - a[1]),
    (upper + lower) * 0.998,
  );
  const along = (upper * upper + d * d - lower * lower) / (2 * d);
  const off = Math.sqrt(Math.max(0, upper * upper - along * along)) * side;
  const [x, y] = unit(sub(c, a));
  return [a[0] + x * along - y * off, a[1] + y * along + x * off];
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

const line = (points: P[]) =>
  points.map((q) => `${n(q[0])} ${n(q[1])}`).join("L");

/**
 * A sleeve as one uninterrupted plane: round over the outside of the elbow,
 * creased on the inside. `shade` is the forearm's darker plane, whose edge
 * curves across the elbow. Half widths at shoulder, elbow and cuff.
 */
export const sleeve = (
  { shoulder: a, elbow: b, wrist: c }: Limb,
  [wa, wb, wc]: readonly [number, number, number],
) => {
  const u = unit(sub(b, a));
  const v = unit(sub(c, b));
  // The arm always folds the same way, so the outside is always this side.
  const nu: P = [-u[1], u[0]];
  const nv: P = [-v[1], v[0]];
  const from = Math.atan2(nu[1], nu[0]);
  let sweep = Math.atan2(nv[1], nv[0]) - from;
  while (sweep > Math.PI) sweep -= 2 * Math.PI;
  while (sweep < -Math.PI) sweep += 2 * Math.PI;
  const round = Array.from({ length: 13 }, (_, i): P => {
    const t = from + (sweep * i) / 12;
    return [b[0] + Math.cos(t) * wb, b[1] + Math.sin(t) * wb];
  });
  // Inside corner of the two planes, kept from running up the arm.
  const m = unit(add(nu, nv));
  const reach = Math.min(wb / Math.max(0.35, m[0] * nu[0] + m[1] * nu[1]), 96);
  const crease = add(b, m, -reach);
  const cap = Array.from({ length: 13 }, (_, i): P => {
    const t = from + Math.PI - (Math.PI * i) / 12;
    return [a[0] + Math.cos(t) * wa, a[1] + Math.sin(t) * wa];
  });
  const cuff: [P, P] = [add(c, nv, wc), add(c, nv, -wc)];
  const start = round[4];
  const belly = mix(mix(start, crease, 0.62), c, 0.22);
  return {
    whole: `M${line([...cap, ...round, ...cuff, crease])}Z`,
    shade: `M${n(crease[0])} ${n(crease[1])}Q${n(belly[0])} ${n(belly[1])} ${line(round.slice(4))}L${line(cuff)}Z`,
    cuff,
  };
};
