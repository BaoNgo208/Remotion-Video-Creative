import {
  blendHands,
  fingerBones,
  HANDS,
  thumbBones,
  type Bone,
  type HandPose,
  type HandShape,
} from "./hands";
import { clamp, lerp, ramp, track, type Keys, type P } from "./motion";

export type Side = "left" | "right";
export const SIDES = ["left", "right"] as const;

export type Person = {
  /** Pit of the throat, in page pixels. */
  at: P;
  /** Half the shoulder width; sets the size of the body and arms. */
  half?: number;
  /** Size of the head. */
  head?: number;
  facing?: 1 | -1;
  /** Page y of the table edge this person stands behind. */
  table?: number;
};

export type ArmKeys = {
  /**
   * [seconds, x, y, up]: where the hand touches, in page pixels, and how high
   * that is above the table. Or a function of the time.
   */
  path: Keys | ((t: number) => readonly [number, number, number]);
  /** The hand has taken the shape by the given time. */
  shape: readonly (readonly [number, HandShape])[];
  /** [seconds, degrees] of the fingers on the page: 0 right, 90 down. */
  dir?: Keys;
};

export type Script = {
  seed?: number;
  left: ArmKeys;
  right: ArmKeys;
  /** [seconds, degrees, x]: lean of the body and a step sideways in pixels. */
  lean?: Keys;
  /** [seconds, tilt in degrees, nod, turn]; nod + is down, turn + away from centre of the face. */
  head?: Keys;
  /** [seconds, x, y] from -1 to 1. */
  gaze?: Keys;
  /** [seconds, open] lids: 1 wide, 0.6 looking down. */
  lids?: Keys;
  /** [seconds, open] from 0, the resting smile, to 1. */
  mouth?: Keys;
  /** [seconds, raise] from -1 to 1. */
  brow?: Keys;
  blinks?: readonly number[];
};

/** A thing in the hand: [left, top, right, bottom] around the contact, upright. */
export type Held = readonly [number, number, number, number];

/** One person and all they do in a shot. */
export type Actor = {
  person: Person;
  script: Script;
  /** Things that must stay in sight; the movement check measures them. */
  holds?: Partial<Record<Side, Held>>;
};

type V3 = readonly [number, number, number];
/** A pixel toward the viewer moves this far down the page. */
const DEPTH = 0.5;
/** Shoulders sit a little behind the table edge. */
const BACK = -24;
export const UPPER = 134;
const FORE = 138;
const DEG = 180 / Math.PI;
/** How far a wrist bends sideways. */
export const WRIST = 48;

const add = (a: V3, b: V3, k = 1): V3 => [
  a[0] + b[0] * k,
  a[1] + b[1] * k,
  a[2] + b[2] * k,
];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V3): V3 => {
  const l = Math.sqrt(dot(a, a)) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const page = (v: V3): P => [v[0], v[1] + v[2] * DEPTH];

export type ArmRig = {
  shoulder: P;
  elbow: P;
  wrist: P;
  /** Where the hand touches; hang props here. */
  contact: P;
  /** Direction of the fingers on the page, in degrees. */
  angle: number;
  /** Hand coordinates to the page. */
  hand: (p: P) => P;
  fingers: Bone[][];
  thumb: Bone[];
  /** Pixels between the wanted and the reachable place. */
  short: number;
  /** Bend of the wrist and of the elbow in degrees; 0 is straight. */
  bend: number;
  fold: number;
  bones: readonly [number, number];
};

export type Rig = {
  person: Required<Person>;
  size: number;
  /** Body coordinates (origin at the throat) to the page. */
  body: (p: P) => P;
  neck: P;
  tilt: number;
  nod: number;
  turn: number;
  gaze: P;
  lids: number;
  mouth: number;
  brow: number;
  /** Trails the head; for loose hair. */
  swing: number;
  arms: Record<Side, ArmRig>;
};

const pathAt = (arm: ArmKeys, t: number) =>
  (typeof arm.path === "function" ? arm.path(t) : track(t, arm.path)) as V3;

const shapeAt = ({ shape }: ArmKeys, t: number): HandPose => {
  let pose = HANDS[shape[0][1]];
  for (let i = 1; i < shape.length; i++) {
    const from = Math.max(shape[i][0] - 0.32, shape[i - 1][0]);
    pose = blendHands(pose, HANDS[shape[i][1]], ramp(t, from, shape[i][0]));
  }
  return pose;
};

const reach = (
  side: Side,
  shoulder: P,
  size: number,
  table: number,
  target: V3,
  pose: HandPose,
  dir: number | undefined,
): ArmRig => {
  const out = side === "right" ? 1 : -1;
  const s: V3 = [shoulder[0], shoulder[1] - BACK * DEPTH, BACK];
  const [upper, fore] = [UPPER * size, FORE * size];
  // The thumbs of both hands point to the middle of the body.
  const flip = -out * size;
  let angle = dir ?? 90;
  let elbow = s;
  let wrist = s;
  let short = 0;
  let bend = 0;
  let placed: P = shoulder;
  // The wrist depends on the direction of the hand, which depends on the wrist.
  for (let i = 0; i < 14; i++) {
    const [c, n] = [Math.cos(angle / DEG), Math.sin(angle / DEG)];
    const [hx, hy] = [pose[7] * size, pose[8] * flip];
    const y = table - target[2] - 4;
    const wy = target[1] - (hx * n + hy * c);
    let w: V3 = [target[0] - (hx * c - hy * n), y, (wy - y) / DEPTH];
    const line = add(w, s, -1);
    const far = Math.sqrt(dot(line, line));
    const most = (upper + fore) * 0.985;
    const axis = unit(line);
    const d = clamp(far, upper * 0.55, most);
    short = Math.abs(far - d);
    w = add(s, axis, d);
    const along = (upper ** 2 - fore ** 2 + d ** 2) / (2 * d);
    const pole: V3 = [out * 0.3, 0.84, -0.3];
    const off = unit(add(pole, axis, -dot(pole, axis)));
    elbow = add(
      add(s, axis, along),
      off,
      Math.sqrt(Math.max(0, upper ** 2 - along ** 2)),
    );
    wrist = w;
    placed = page(w);
    const e = page(elbow);
    const straight = Math.atan2(placed[1] - e[1], placed[0] - e[0]) * DEG;
    // Left to itself a hand hangs a little toward the viewer.
    const wanted = dir ?? straight;
    const turn = ((((wanted - straight + 180) % 360) + 360) % 360) - 180;
    bend = clamp(turn, -WRIST, WRIST);
    // Half a step at a time, or a sharply folded arm never settles.
    const next = straight + bend - angle;
    angle += (((((next + 180) % 360) + 360) % 360) - 180) * 0.6;
  }
  const [c, n] = [Math.cos(angle / DEG), Math.sin(angle / DEG)];
  const hand = ([x, y]: P): P => [
    placed[0] + x * size * c - y * flip * n,
    placed[1] + x * size * n + y * flip * c,
  ];
  const onPage = ([a, r0, b, r1]: Bone): Bone => [
    hand(a),
    r0 * size,
    hand(b),
    r1 * size,
  ];
  const [u, f] = [add(s, elbow, -1), add(wrist, elbow, -1)];
  return {
    shoulder,
    elbow: page(elbow),
    wrist: placed,
    contact: hand([pose[7], pose[8]]),
    angle,
    hand,
    fingers: fingerBones(pose).map((bones) => bones.map(onPage)),
    thumb: thumbBones(pose).map(onPage),
    short,
    bend,
    fold: 180 - Math.acos(clamp(dot(unit(u), unit(f)), -1, 1)) * DEG,
    bones: [Math.sqrt(dot(u, u)), Math.sqrt(dot(f, f))],
  };
};

const blinkAt = (t: number, blinks: readonly number[] = []) =>
  blinks.reduce(
    (open, at) =>
      Math.min(open, 1 - ramp(t, at, at + 0.07) + ramp(t, at + 0.1, at + 0.22)),
    1,
  );

/**
 * The whole body at a time in seconds. Hands lead; the shoulders, back and
 * head answer a moment later, so nobody moves one part at a time.
 */
export const act = ({ person, script }: Actor, t: number): Rig => {
  const p: Required<Person> = {
    half: 84,
    head: 1,
    facing: 1,
    table: 806,
    ...person,
  };
  const { seed = 0 } = script;
  const size = p.half / 84;
  const breath = Math.sin(t * 1.9 + seed * 2.3);
  const idle = Math.sin(t * 0.83 + seed * 4.1);
  const home = (pathAt(script.left, 0)[0] + pathAt(script.right, 0)[0]) / 2;
  const pull = (at: number) =>
    clamp(
      ((pathAt(script.left, at)[0] + pathAt(script.right, at)[0]) / 2 - home) /
        40,
      -1.6,
      1.6,
    );
  const [deg, step] = script.lean ? track(t, script.lean) : [0, 0];
  const lean = (deg + pull(t - 0.12) + idle * 0.35) / DEG;
  const hip: P = [p.at[0] + (step ?? 0), p.at[1] + 260];
  const body = ([x, y]: P): P => {
    const dy = y - 260 - (y < 150 ? breath * 1.1 : 0);
    return [
      hip[0] + x * Math.cos(lean) - dy * Math.sin(lean),
      hip[1] + x * Math.sin(lean) + dy * Math.cos(lean),
    ];
  };
  const [tilt, nod, turn] = script.head ? track(t, script.head) : [0, 0, 0];
  const gaze = (script.gaze ? track(t, script.gaze) : [0, 0]) as number[];
  const late = script.gaze ? track(t - 0.1, script.gaze) : [0, 0];
  const before = script.head ? track(t - 0.16, script.head)[0] : 0;

  const arm = (side: Side) => {
    const keys = script[side];
    const out = side === "right" ? 1 : -1;
    // A lifted hand takes its shoulder along.
    const shrug = clamp(pathAt(keys, t - 0.06)[2] * 0.05, 0, 6);
    return reach(
      side,
      body([out * (p.half - 15 * size), 43 * size - shrug]),
      size,
      p.table,
      pathAt(keys, t),
      shapeAt(keys, t),
      keys.dir ? track(t, keys.dir)[0] : undefined,
    );
  };
  return {
    person: p,
    size,
    body,
    neck: body([turn * 3 * p.facing, -59 * p.head + nod * 3]),
    tilt: tilt + lean * DEG * 0.4 + idle * 0.5,
    nod: nod + late[1] * 0.25,
    turn: turn + late[0] * 0.35,
    gaze: [gaze[0], gaze[1]],
    lids:
      (script.lids ? track(t, script.lids)[0] : 1) * blinkAt(t, script.blinks),
    mouth: script.mouth ? track(t, script.mouth)[0] : 0,
    brow: script.brow ? track(t, script.brow)[0] : 0,
    swing: clamp((before - tilt) * 0.9, -7, 7) + idle * 0.6,
    arms: { left: arm("left"), right: arm("right") },
  };
};

/** Talks from one time to another, in mouth keys. */
export const speech = (from: number, to: number, seed = 1): Keys => {
  const n = Math.max(2, Math.round((to - from) / 0.13));
  return Array.from({ length: n + 1 }, (_, i) => {
    const open =
      i === 0 || i === n
        ? 0
        : i % 2
          ? 0.55 + 0.35 * Math.sin(i * 2.3 + seed)
          : 0.14;
    return [lerp(from, to, i / n), clamp(open)] as const;
  });
};
