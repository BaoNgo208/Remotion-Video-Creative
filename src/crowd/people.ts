/**
 * One-off bodies, faces, hair and headwear for generated people. Index-based
 * choices walk through the lists so that neighbours never come out alike.
 */
import {
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  Group,
  SphereGeometry,
  type BufferGeometry,
} from "three";
import { random } from "remotion";
import {
  addInked,
  toon,
  type FaceShape,
  type Key,
  type Look,
  type Proportions,
  type WornProp,
} from "../characters/human";
import { BODY, dress, type Outfit } from "../style/museum";

const CLOTHES = [
  "#c25a42",
  "#3f6b5e",
  "#d89a3a",
  "#3d6f93",
  "#e8d9b8",
  "#7a4a6b",
  "#6b7f3a",
  "#b8707a",
  "#44506b",
  "#8a5a4a",
];
const TROUSERS = ["#2f3d5c", "#3a3440", "#7a664c", "#46525a", "#8c8478"];
const SKIN = ["#efc4a0", "#d99a6c", "#b9774f", "#e8b48c", "#c4845a"];
const HAIR = ["#1f1a20", "#3b2a24", "#5a3a2a", "#2e2028"];
const GARMENTS: readonly Outfit["garment"][] = [
  "shirt",
  "sweater",
  "apron",
  "jacket",
  "coat",
];
const STYLES = [
  "plain",
  "cap",
  "long",
  "nonla",
  "ponytail",
  "bun",
  "scarf",
] as const;

const scaleColumns = (keys: readonly Key[], by: readonly number[]): Key[] =>
  keys.map((key) => key.map((v, i) => v * (by[i] ?? 1)) as unknown as Key);

const scaleBody = (p: Proportions, k: number, wide: number): Proportions => ({
  hipHalf: p.hipHalf * k * wide,
  thigh: p.thigh * k,
  shin: p.shin * k,
  ankle: p.ankle * k,
  spine: [p.spine[0] * k, p.spine[1] * k, p.spine[2] * k],
  shoulderHalf: p.shoulderHalf * k * wide,
  shoulderUp: p.shoulderUp * k,
  upperArm: p.upperArm * k,
  foreArm: p.foreArm * k,
  neck: p.neck * k,
  heel: p.heel * k,
  ball: p.ball * k,
  toe: p.toe * k,
});

const piece = (
  root: Group,
  geometry: BufferGeometry,
  color: string,
  ink = 0.0028,
) =>
  addInked(root, geometry, toon(color, { doubleSided: true }), "#2c1c29", ink);

/** Head space: origin at the head centre, +Y up, +Z out of the face. */
const headwear = (
  style: (typeof STYLES)[number],
  hair: string,
  cloth: string,
): Group | null => {
  const root = new Group();
  const ball = (
    r: number,
    x: number,
    y: number,
    z: number,
    s: readonly [number, number, number] = [1, 1, 1],
  ) => {
    const g = new SphereGeometry(r, 18, 14);
    g.scale(...s);
    g.translate(x, y, z);
    return g;
  };
  if (style === "nonla") {
    const cone = new ConeGeometry(0.21, 0.12, 28, 1, true);
    cone.translate(0, 0.118, -0.005);
    piece(root, cone, "#e3c47c", 0);
  } else if (style === "cap") {
    const dome = new SphereGeometry(
      0.108,
      24,
      12,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2,
    );
    dome.scale(0.98, 0.85, 1.18);
    dome.translate(0, 0.052, -0.012);
    piece(root, dome, cloth);
    const brim = new CircleGeometry(0.075, 20, Math.PI, Math.PI);
    brim.rotateX(-Math.PI / 2 + 0.16);
    brim.translate(0, 0.055, 0.095);
    piece(root, brim, cloth, 0);
  } else if (style === "bun") {
    piece(root, ball(0.056, 0, 0.075, -0.115), hair);
  } else if (style === "ponytail") {
    piece(root, ball(0.038, 0, 0.035, -0.13), cloth);
    const tail = new CylinderGeometry(0.042, 0.008, 0.24, 14);
    tail.rotateX(0.3);
    tail.translate(0, -0.085, -0.165);
    piece(root, tail, hair);
  } else if (style === "scarf") {
    const wrap = new SphereGeometry(
      0.111,
      24,
      14,
      0,
      Math.PI * 2,
      0,
      Math.PI * 0.47,
    );
    wrap.scale(1, 1.12, 1.22);
    wrap.rotateX(-0.32);
    wrap.translate(0, 0.012, -0.012);
    piece(root, wrap, cloth);
    piece(root, ball(0.035, 0, -0.01, -0.135, [1, 1.4, 0.7]), cloth);
  } else {
    return null;
  }
  // A hard hat shadow reads as a mask and hides the face.
  root.traverse((o) => {
    o.castShadow = false;
  });
  return root;
};

export const createPerson = (
  seed: string,
  index: number,
  allowChild: boolean,
): { look: Look; proportions: Proportions; worn: WornProp[] } => {
  const r = (key: string) => random(`${seed}-${index}-${key}`);
  const cycle = <T>(list: readonly T[], step: number) =>
    list[(index * step) % list.length];
  const between = (key: string, a: number, b: number) => a + r(key) * (b - a);

  const child = allowChild && index % 5 === 2;
  const build = index % 2 ? "male" : "female";
  const elderly = !child && r("age") > 0.78;
  const style = cycle(STYLES, 3);
  const main = cycle(CLOTHES, 3);
  const accent = cycle(CLOTHES, 7) === main ? "#f1ead9" : cycle(CLOTHES, 7);
  const hair = elderly ? "#a9a2a6" : cycle(HAIR, 1);
  const long = style === "long" || (build === "female" && r("cut") < 0.4);

  // Height, build and head shape, each independent.
  const k = child ? between("h", 0.64, 0.76) : between("h", 0.91, 1.07);
  const wide = child ? between("w", 0.92, 1.05) : between("w", 0.86, 1.22);
  const headW = between("hw", 0.9, 1.12) * (child ? 0.95 : 1);
  const headH = between("hh", 0.93, 1.08) * (child ? 0.94 : 1);

  const base = dress({
    build,
    garment: child ? "shirt" : cycle(GARMENTS, 2),
    main,
    accent,
    trousers: cycle(TROUSERS, 2),
    skin: cycle(SKIN, 3),
    hair,
    haircut: long ? "bob" : "short",
    glasses: !child && r("glasses") > 0.72,
    beard: !child && build === "male" && r("beard") > 0.72,
    age: elderly ? 1 : 0,
  });

  const head = base.head;
  // Long hair falls further, volume changes its outline.
  const fall = style === "long" ? 1.55 : long ? between("fall", 0.8, 1.15) : 1;
  const volume = between("vol", 0.97, 1.12);
  const drop = (y: number) => (y < 0 && long ? y * fall : y) * headH;

  // Jaw: narrow and pointed up to wide and square, faded in below the eyes.
  const jaw = child ? 1 : cycle([0.86, 1, 1.16, 0.93, 1.08], 2);
  const chin = between("chin", 0.92, 1.1);

  const shape: FaceShape = {
    eyeSize: child ? 1.18 : cycle([1, 0.84, 1.14, 0.92], 3),
    eyeOpen: cycle([1, 0.62, 1.15, 0.8, 0.95], 2),
    eyeGap: between("gap", -0.0028, 0.0035),
    eyeTilt: cycle([0, 0.0035, -0.0028], 2),
    eyeCrease: cycle([false, true, false, false], 3),
    browArch: cycle([1, 0.2, 1.6, 0.7], 3),
    browHeight: between("browY", -0.003, 0.0045),
    browThickness: child ? 0.7 : cycle([0.75, 1.55, 1, 1.25], 1),
    browTilt: cycle([0, 0.005, -0.004], 1),
    noseWidth: child ? 0.8 : cycle([1, 1.4, 0.8, 1.2, 0.9], 3),
    mouthWidth: cycle([1, 1.28, 0.78, 1.12], 1),
    lipFullness: cycle([1, 1.45, 0.65, 1.2], 3),
    mouthHeight: between("mouthY", -0.004, 0.003),
    blush: child ? 1.5 : cycle([1, 0.4, 0.8, 1.25], 1),
    freckles: child && r("freckles") > 0.4,
    mole:
      r("mole") > 0.82
        ? [r("moleSide") > 0.5 ? 0.028 : -0.028, -0.062]
        : undefined,
    moustache:
      !child && build === "male" && !base.head.beard && r("moustache") > 0.55
        ? hair
        : undefined,
  };

  const look: Look = {
    ...base,
    torso: scaleColumns(base.torso, [k, wide * k, wide * k * 1.02, k, 1]),
    paintTorso: (ctx, at, size) =>
      base.paintTorso(ctx, (d, h) => at(d, h * k), size),
    sleeve: scaleColumns(base.sleeve, [1, wide * k, wide * k]),
    leg: scaleColumns(base.leg, [1, wide * k, wide * k]),
    legTop: base.legTop * k,
    neck: base.neck * k * wide,
    handScale: base.handScale * k,
    head: {
      ...head,
      face: shape,
      contour: scaleColumns(head.contour, [headH, headW, headW, headW]).map(
        ([y, front, back, width]) => {
          const low = Math.min(1, Math.max(0, (-0.02 - y) / 0.08));
          return [
            y < -0.05 ? y * chin : y,
            front,
            back,
            width * (1 + (jaw - 1) * low),
          ] as unknown as Key;
        },
      ),
      hairContour: head.hairContour.map(
        ([y, front, back, width]) =>
          [
            drop(y),
            front * headW,
            back * headW * volume,
            width * headW * volume,
          ] as unknown as Key,
      ),
      hairOpening: head.hairOpening.map(
        ([y, right, left]) => [drop(y), right, left] as unknown as Key,
      ),
      nose: head.nose * (child ? 0.6 : between("nose", 0.75, 1.3)),
      iris: cycle(["#4a2a1c", "#2c1a14", "#5a3a22"], 1),
      lips: build === "female" && !child ? "#b4484a" : head.lips,
    },
  };

  // A hat over long hair hides too little of it to read, so scarf wins.
  const object = headwear(style, hair, accent);
  return {
    look,
    proportions: scaleBody(BODY[build], k, wide),
    worn: object ? [{ anchor: "head", object }] : [],
  };
};
