import {
  createPerformance,
  type ArmTrack,
  type Key,
  type Performance,
  standSteps,
  walkSteps,
} from "../../src/characters/human";
import { BODY } from "../../src/style/museum";

type Build = "male" | "female";
type V3 = readonly [number, number, number];
type Side = "L" | "R";

const BODIES = {
  male: { shoulder: 1.345, half: 0.192, arm: 0.553 },
  female: { shoulder: 1.292, half: 0.158, arm: 0.515 },
};

/** Hand key that brings the wrist toward a world point, as far as it reaches. */
const aim = (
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
const STYLES = {
  hang: { elbow: [0.2, 0, -1], palm: [-1, 0, -0.15], fingers: [0.3, 0.2, 0.26, 0.31, 0.36] },
  open: { elbow: [0.45, -0.8, -0.6], palm: [-0.35, 1, 0.1], fingers: [0.08, 0.06, 0.1, 0.15, 0.2] },
  point: { elbow: [0.6, -0.9, -0.5], palm: [-0.55, -0.8, 0], fingers: [0.75, 0, 0.72, 0.8, 0.84] },
  hip: { elbow: [1, 0, -0.55], palm: [-1, 0, -0.1], fingers: [0.35, 0.4, 0.45, 0.5, 0.52] },
  rest: { elbow: [0.6, -0.5, -0.8], palm: [-0.2, -1, 0.1], fingers: [0.25, 0.2, 0.24, 0.28, 0.32] },
  level: { elbow: [0.6, -0.6, -0.8], palm: [-0.15, -1, 0.25], fingers: [0.15, 0.05, 0.07, 0.11, 0.16] },
  grip: { elbow: [0.7, -0.7, -0.5], palm: [-1, 0, 0.2], fingers: [0.7, 0.7, 0.74, 0.78, 0.8] },
  cup: { elbow: [0.5, -0.9, -0.3], palm: [-0.9, 0.1, 0.3], fingers: [0.4, 0.42, 0.46, 0.5, 0.55] },
  heart: { elbow: [0.9, -0.7, 0], palm: [-0.2, 0.05, -1], fingers: [0.15, 0.14, 0.18, 0.22, 0.28] },
  steady: { elbow: [0.9, -0.4, -0.5], palm: [-1, 0, 0.1], fingers: [0.15, 0.22, 0.26, 0.3, 0.34] },
  egg: { elbow: [0.5, -1, 0.45], palm: [-0.5, 0.75, 0.2], fingers: [0.42, 0.42, 0.46, 0.55, 0.6] },
  show: { elbow: [0.3, -1, 0.1], palm: [-0.5, 0.75, 0.2], fingers: [0.42, 0.42, 0.46, 0.55, 0.6] },
  wave: { elbow: [0.3, -1, 0.6], palm: [0, 0.35, 1], fingers: [0.06, 0.04, 0.04, 0.06, 0.1] },
} satisfies Record<string, Style>;
type StyleName = keyof typeof STYLES;

const HANG: V3 = [0.14, -0.965, 0.07];
const HIP: V3 = [0.1, -0.56, 0.13];

type ArmKey = readonly [frame: number, hand: V3, style: StyleName];
const arm = (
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

type Spot = { build: Build; at: readonly [number, number]; yaw: number };
const stand = (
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
const sway = (spot: Spot, keys: readonly (readonly [number, number])[]) =>
  keys.map(([f, d]): Key => {
    const a = (spot.yaw * Math.PI) / 180;
    return [f, spot.at[0] + d * Math.cos(a), spot.at[1] - d * Math.sin(a)];
  });

// --- Hotel ---------------------------------------------------------------
const bar: Spot = { build: "male", at: [0.05, -0.14], yaw: 6 };
const barReach = (side: Side, target: V3, max?: number) =>
  aim("male", bar.at, bar.yaw, side, target, max);

/** 0-131: finds the bottle empty, then offers the odd idea to the viewer. */
export const h1 = stand(bar, 131, 3, {
  weight: sway(bar, [
    [10, -0.02],
    [44, -0.035],
    [92, 0.03],
    [130, 0.03],
  ]),
  head: [
    [0, -22, 20, 0],
    [12, -38, 25, -3],
    [44, -36, 24, -4],
    [62, 0, 2, 0],
    [80, 4, 0, 3],
    [94, 34, 20, 2],
    [108, 30, 18, 2],
    [122, 3, -1, 4],
  ],
  gaze: [
    [0, -0.3, -0.4],
    [44, -0.3, -0.5],
    [54, 0.1, 0.1],
    [82, 0, 0],
    [88, 0.6, -0.4],
    [108, 0.3, -0.4],
    [116, 0, 0.1],
  ],
  chestYaw: [
    [0, 0],
    [40, -10],
    [66, 4],
    [96, 14],
    [130, 8],
  ],
  chestLean: [
    [0, 3, 0],
    [24, 8, 0],
    [46, 8, 0],
    [66, 0, 0],
    [100, 3, 0],
    [130, 1, 0],
  ],
  face: [
    [0, 0, 0, 0],
    [30, -0.3, -0.1, 0.1],
    [62, 0.7, 0.1, 0.15],
    [100, 0.8, 0.4, 0.3],
    [130, 0.9, 0.6, 0.1],
  ],
  arms: {
    R: arm([
      [0, barReach("R", [-0.3, 1.08, 0.2]), "rest"],
      [14, barReach("R", [-0.34, 1.2, 0.3]), "cup"],
      [46, barReach("R", [-0.34, 1.19, 0.3]), "cup"],
      [70, barReach("R", [-0.3, 1.07, 0.22]), "rest"],
      [130, barReach("R", [-0.29, 1.07, 0.22]), "rest"],
    ]),
    L: arm([
      [0, barReach("L", [0.34, 1.07, 0.22]), "rest"],
      [72, barReach("L", [0.34, 1.07, 0.22]), "rest"],
      [92, barReach("L", [0.62, 1.2, 0.3]), "open"],
      [130, barReach("L", [0.6, 1.18, 0.32]), "open"],
    ]),
  },
  blinks: [8, 58, 114],
});

/** 131-268: shrugs at the risky idea, then weighs up the eggs. */
export const h2 = stand(bar, 137, 8, {
  weight: sway(bar, [
    [8, 0.03],
    [50, -0.02],
    [100, 0.035],
    [136, 0.035],
  ]),
  head: [
    [0, 3, 0, 5],
    [10, -6, 1, 6],
    [20, 8, 1, 6],
    [32, 0, 2, 4],
    [48, -14, 4, 0],
    [66, 6, 0, 0],
    [84, 36, 19, 3],
    [116, 34, 20, 4],
    [134, 10, 2, 2],
  ],
  gaze: [
    [0, 0, 0],
    [40, -0.3, 0.1],
    [60, 0.2, 0],
    [74, 0.6, -0.4],
    [116, 0.4, -0.5],
    [126, 0, 0.1],
  ],
  chestYaw: [
    [0, 6],
    [50, 0],
    [92, 18],
    [136, 14],
  ],
  chestLean: [
    [0, 0, 0],
    [12, -2, 0],
    [40, 1, 0],
    [94, 6, 0],
    [136, 3, 0],
  ],
  face: [
    [0, 0.8, 0.5, 0.1],
    [14, 1, 0.5, 0.3],
    [44, 0.3, 0.3, 0],
    [90, 0.4, 0.4, 0],
    [134, 0.7, 0.8, 0.1],
  ],
  arms: {
    R: arm([
      [0, barReach("R", [-0.24, 1.08, 0.2]), "rest"],
      [12, barReach("R", [-0.4, 1.2, 0.2]), "open"],
      [26, barReach("R", [-0.41, 1.19, 0.2]), "open"],
      [46, barReach("R", [-0.26, 1.07, 0.21]), "rest"],
      [136, barReach("R", [-0.24, 1.07, 0.21]), "rest"],
    ]),
    L: arm([
      [0, barReach("L", [0.3, 1.08, 0.2]), "rest"],
      [14, barReach("L", [0.48, 1.2, 0.18]), "open"],
      [28, barReach("L", [0.49, 1.19, 0.18]), "open"],
      [48, barReach("L", [0.33, 1.07, 0.21]), "rest"],
      [76, barReach("L", [0.34, 1.07, 0.21]), "rest"],
      [92, barReach("L", [0.56, 1.22, 0.28]), "point"],
      [118, barReach("L", [0.56, 1.21, 0.28]), "point"],
      [135, barReach("L", [0.4, 1.09, 0.22]), "rest"],
    ]),
  },
  blinks: [30, 72, 121],
});

type Enter = {
  build: Build;
  from: readonly [number, number];
  to: readonly [number, number];
  start: number;
};
const enter = ({ from, to, start }: Enter) => {
  const w = walkSteps({ from, to, start });
  const swing: Key[] = [
    [0, 1],
    [w.end - 14, 1],
    [w.end + 12, 0],
  ];
  return { ...w, swing };
};

const h3walk = enter({
  build: "male",
  from: [-1.55, -0.2],
  to: [0.05, -0.2],
  start: -4,
});
/** 268-388: comes along the bar, stops in the middle, looks up the bottles. */
export const h3 = createPerformance(90, {
  duration: 120,
  proportions: BODY.male,
  steps: h3walk.steps,
  weight: h3walk.weight,
  seed: 4,
  pelvisYaw: [
    [0, 90],
    [h3walk.end, 92],
    [h3walk.end + 24, 104],
  ],
  chestYaw: [
    [0, 90],
    [h3walk.end - 6, 90],
    [h3walk.end + 18, 126],
    [119, 128],
  ],
  chestLean: [
    [0, 3, 0],
    [h3walk.end, 1, 0],
    [h3walk.end + 20, -3, 0],
  ],
  head: [
    [0, 88, 2, 0],
    [24, 74, -4, 0],
    [h3walk.end - 12, 92, 0, 0],
    [h3walk.end + 8, 140, -14, 2],
    [100, 158, -18, 3],
    [119, 150, -10, 3],
  ],
  gaze: [
    [0, 0, 0],
    [h3walk.end - 14, 0.2, 0],
    [h3walk.end - 6, 0.8, 0.4],
    [96, 0.3, 0.3],
  ],
  face: [
    [0, 0, 0.35, 0],
    [80, 0.6, 0.4, 0.1],
  ],
  arms: {
    L: arm([[0, HANG, "hang"]], h3walk.swing),
    R: arm(
      [
        [0, HANG, "hang"],
        [h3walk.end + 10, HANG, "hang"],
        [h3walk.end + 34, HIP, "hip"],
      ],
      h3walk.swing,
      0.9,
    ),
  },
  blinks: [16, 58, 101],
});

/** 388-512: turns from the shelves to us and introduces himself. */
export const h4 = stand(bar, 124, 11, {
  weight: sway(bar, [
    [10, 0.035],
    [50, -0.01],
    [90, 0],
    [123, 0.02],
  ]),
  chestYaw: [
    [0, 36],
    [20, 30],
    [48, 4],
    [123, 2],
  ],
  head: [
    [0, 72, -8, 2],
    [14, 62, -4, 2],
    [36, 2, 0, 0],
    [84, 0, -1, 0],
    [98, 0, 13, 0],
    [112, 0, 1, 0],
    [123, -3, -1, 2],
  ],
  gaze: [
    [0, 0.2, 0.3],
    [14, 0, 0.1],
    [20, -0.7, 0],
    [38, 0, 0],
    [98, 0, 0.5],
    [112, 0, 0],
  ],
  chestLean: [
    [0, -2, 0],
    [84, 0, 0],
    [99, 9, 0],
    [116, 0, 0],
  ],
  face: [
    [0, 0.3, 0.3, 0],
    [44, 0.5, 0.8, 0.1],
    [94, 0.3, 0.9, 0.15],
    [123, 0.5, 1, 0.1],
  ],
  arms: {
    R: arm([
      [0, barReach("R", [-0.2, 1.08, 0.2]), "rest"],
      [62, barReach("R", [-0.24, 1.08, 0.21]), "rest"],
      [86, barReach("R", [-0.09, 1.21, 0.14]), "heart"],
      [123, barReach("R", [-0.09, 1.2, 0.14]), "heart"],
    ]),
    L: arm([
      [0, barReach("L", [0.36, 1.08, 0.14]), "rest"],
      [40, barReach("L", [0.31, 1.07, 0.21]), "rest"],
      [123, barReach("L", [0.32, 1.07, 0.21]), "rest"],
    ]),
  },
  blinks: [26, 97],
});

const barLeft: Spot = { build: "male", at: [-0.36, -0.16], yaw: 34 };
const leftReach = (side: Side, target: V3, max?: number) =>
  aim("male", barLeft.at, 44, side, target, max);
/** 512-597: strokes the wood, looks up at the lamps, presents the bottles. */
export const h5 = stand(barLeft, 85, 14, {
  weight: sway(barLeft, [
    [10, -0.02],
    [44, 0.02],
    [84, 0.035],
  ]),
  pelvisYaw: [
    [0, 30],
    [60, 48],
  ],
  chestYaw: [
    [0, 26],
    [22, 30],
    [56, 62],
    [84, 66],
  ],
  head: [
    [0, 28, 20, 0],
    [14, 34, 18, 0],
    [30, 42, -20, 2],
    [44, 48, -20, 2],
    [58, 100, -8, 0],
    [84, 104, -6, 0],
  ],
  gaze: [
    [0, 0.2, -0.5],
    [20, 0.2, 0.5],
    [44, 0.4, 0.4],
    [52, 0.8, 0.1],
    [84, 0.3, 0.1],
  ],
  face: [
    [0, 0, 0.4, 0],
    [30, 0.7, 0.6, 0.2],
    [84, 0.6, 0.8, 0.2],
  ],
  arms: {
    R: arm([
      [0, leftReach("R", [-0.36, 1.08, 0.22]), "rest"],
      [18, leftReach("R", [-0.24, 1.08, 0.24]), "rest"],
      [84, leftReach("R", [-0.2, 1.08, 0.24]), "rest"],
    ]),
    L: arm([
      [0, [0.18, -0.9, 0.2], "hang"],
      [36, [0.2, -0.82, 0.3], "hang"],
      [48, [0.3, -0.3, 0.66], "open"],
      [58, [0.42, 0.14, 0.76], "open"],
      [84, [0.62, 0.17, 0.62], "open"],
    ]),
  },
  blinks: [24, 53],
});

/** 597-719: points at the empty bottle and slowly shakes his head. */
export const h6 = stand(bar, 122, 17, {
  weight: sway(bar, [
    [10, -0.03],
    [60, -0.045],
    [121, -0.02],
  ]),
  chestYaw: [
    [0, -2],
    [30, -14],
    [121, -10],
  ],
  chestLean: [
    [0, 2, 0],
    [36, 6, 0],
    [80, 5, 0],
    [121, 2, 0],
  ],
  head: [
    [0, 6, 2, 0],
    [16, -34, 16, -2],
    [66, -32, 18, -2],
    [78, -20, 14, 0],
    [90, -38, 15, 0],
    [102, -22, 12, 0],
    [116, -8, 3, 3],
  ],
  gaze: [
    [0, -0.3, 0],
    [10, -0.7, -0.4],
    [66, -0.3, -0.5],
    [104, 0, -0.2],
    [116, 0.1, 0.1],
  ],
  face: [
    [0, 0.3, 0.2, 0],
    [40, 0.2, 0, 0.1],
    [80, -0.6, -0.3, 0.1],
    [121, -0.4, -0.2, 0],
  ],
  arms: {
    R: arm([
      [0, barReach("R", [-0.22, 1.08, 0.2]), "rest"],
      [10, barReach("R", [-0.22, 1.1, 0.2]), "rest"],
      [28, barReach("R", [-0.15, 1.22, 0.16]), "point"],
      [48, barReach("R", [-0.16, 1.21, 0.17]), "point"],
      [70, barReach("R", [-0.15, 1.22, 0.16]), "point"],
      [92, barReach("R", [-0.21, 1.08, 0.21]), "rest"],
      [121, barReach("R", [-0.21, 1.08, 0.21]), "rest"],
    ]),
    L: arm([
      [0, barReach("L", [0.32, 1.07, 0.21]), "rest"],
      [121, barReach("L", [0.31, 1.07, 0.21]), "rest"],
    ]),
  },
  blinks: [13, 76, 110],
});

/** 831-930: hands on hips over the black coffee, until the eggs catch him. */
export const h8 = stand(bar, 99, 21, {
  weight: sway(bar, [
    [8, 0.03],
    [48, -0.03],
    [98, 0.025],
  ]),
  chestYaw: [
    [0, 14],
    [50, 0],
    [84, 16],
  ],
  chestLean: [
    [0, 5, 0],
    [44, 0, 1],
    [84, 5, 0],
  ],
  head: [
    [0, 30, 20, 0],
    [36, 28, 21, -3],
    [54, -22, -10, -6],
    [70, -18, -11, -6],
    [84, 40, 14, 2],
    [98, 42, 16, 3],
  ],
  gaze: [
    [0, 0.2, -0.5],
    [40, 0.2, -0.4],
    [50, -0.5, 0.6],
    [68, -0.3, 0.7],
    [76, 0.8, -0.3],
    [98, 0.4, -0.4],
  ],
  face: [
    [0, -0.6, -0.2, 0],
    [40, -0.5, -0.2, 0],
    [60, 0.3, 0, 0.1],
    [80, 0.4, 0.2, 0.1],
    [90, 1, 0.7, 0.35],
  ],
  arms: {
    R: arm([
      [0, HIP, "hip"],
      [98, [0.1, -0.57, 0.12], "hip"],
    ]),
    L: arm([
      [0, HIP, "hip"],
      [98, [0.1, -0.555, 0.13], "hip"],
    ]),
  },
  blinks: [20, 47, 79],
});

/** 3018-3178: back at the bar he lifts one egg and makes up his mind. */
export const h9 = stand(bar, 160, 25, {
  weight: sway(bar, [
    [10, -0.03],
    [60, 0.03],
    [150, 0.01],
  ]),
  chestYaw: [
    [0, -8],
    [30, -10],
    [60, 16],
    [110, 8],
    [159, 4],
  ],
  chestLean: [
    [0, 5, 0],
    [40, 3, 0],
    [70, 4, 0],
    [110, -1, 0],
  ],
  head: [
    [0, -34, 21, -2],
    [36, -32, 20, -3],
    [58, 36, 18, 2],
    [82, 26, 10, 2],
    [104, 20, 2, 3],
    [128, 18, 1, 4],
    [146, 2, -1, 3],
  ],
  gaze: [
    [0, -0.2, -0.5],
    [40, -0.2, -0.4],
    [50, 0.8, -0.3],
    [90, 0.4, -0.2],
    [128, 0.4, 0],
    [138, 0, 0.1],
  ],
  face: [
    [0, -0.3, 0, 0],
    [50, 0.2, 0.2, 0],
    [84, 0.6, 0.5, 0.1],
    [146, 0.7, 1, 0.15],
  ],
  arms: {
    R: arm([
      [0, barReach("R", [-0.25, 1.08, 0.21]), "rest"],
      [159, barReach("R", [-0.22, 1.08, 0.21]), "rest"],
    ]),
    L: arm([
      [0, barReach("L", [0.36, 1.1, 0.18]), "egg"],
      [44, barReach("L", [0.4, 1.12, 0.2]), "egg"],
      [84, barReach("L", [0.56, 1.24, 0.12]), "show"],
      [108, barReach("L", [0.6, 1.28, 0.1]), "show"],
      [159, barReach("L", [0.6, 1.27, 0.11]), "show"],
    ]),
  },
  blinks: [28, 54, 120],
});

// --- Kitchen -------------------------------------------------------------
type Step = Performance["steps"][number];
/** Turns on the spot after a walk: one foot, then the other. */
const pivot = (
  steps: readonly Step[],
  at: readonly [number, number],
  yaw: number,
  start: number,
): Step[] => {
  const out = steps.map((s) => ({ ...s }));
  const last = (foot: Side) =>
    out.filter((s) => s.foot === foot).sort((a, b) => b.strike - a.strike)[0];
  const order: Side[] =
    last("L").strike < last("R").strike ? ["L", "R"] : ["R", "L"];
  order.forEach((foot, i) => {
    const target = standSteps(at, yaw).find((s) => s.foot === foot);
    const from = last(foot);
    if (!target) return;
    from.lift = start + i * 18;
    from.offPitch = 24;
    out.push({
      ...target,
      strike: start + i * 18 + 14,
      strikePitch: -4,
      clearance: 0.03,
    });
  });
  return out;
};

const cook: Spot = { build: "male", at: [0.06, -0.2], yaw: 4 };
const cookReach = (side: Side, target: V3, max?: number) =>
  aim("male", cook.at, cook.yaw, side, target, max);

const k1walk = enter({ build: "male", from: [-1.5, -0.2], to: cook.at, start: -24 });
/** 930-1026: walks to the table, turns to it and opens a hand to the bowl. */
export const k1 = createPerformance(90, {
  duration: 96,
  proportions: BODY.male,
  steps: pivot(k1walk.steps, cook.at, 34, 46),
  weight: [k1walk.weight[0], [92, cook.at[0] + 0.01, cook.at[1]]],
  seed: 5,
  pelvisYaw: [
    [0, 90],
    [42, 88],
    [62, 66],
    [80, 38],
  ],
  chestYaw: [
    [0, 90],
    [36, 86],
    [56, 50],
    [74, 26],
    [95, 22],
  ],
  chestLean: [
    [0, 3, 0],
    [40, 1, 0],
    [72, 7, 0],
  ],
  head: [
    [0, 88, 6, 0],
    [28, 78, 14, 0],
    [48, 40, 16, 0],
    [66, 4, 17, -2],
    [95, 2, 18, -3],
  ],
  gaze: [
    [0, 0, -0.1],
    [26, -0.4, -0.4],
    [60, -0.1, -0.5],
  ],
  face: [
    [0, 0.1, 0.2, 0],
    [66, 0.7, 0.5, 0.1],
  ],
  arms: {
    L: arm(
      [
        [0, HANG, "hang"],
        [44, HANG, "hang"],
        [62, [0.2, -0.76, 0.42], "rest"],
        [95, [0.2, -0.76, 0.43], "rest"],
      ],
      k1walk.swing,
    ),
    R: arm(
      [
        [0, HANG, "hang"],
        [46, HANG, "hang"],
        [58, [0.18, -0.62, 0.45], "open"],
        [72, [0.16, -0.4, 0.7], "open"],
        [95, [0.17, -0.42, 0.7], "open"],
      ],
      k1walk.swing,
      0.9,
    ),
  },
  blinks: [20, 50],
});

const WHISK_PERIOD = 13;
/** Wrist path of the whisking hand: small quick circles over the bowl. */
const whisking = (duration: number, x: number, z: number): ArmKey[] =>
  Array.from({ length: Math.ceil(duration / 2) + 1 }, (_, i): ArmKey => {
    const f = i * 2;
    const a = (f / WHISK_PERIOD) * Math.PI * 2;
    const r = 0.026 + 0.005 * Math.sin(f * 0.07);
    return [
      f,
      cookReach("R", [x + r * Math.cos(a), 1.13, z + 0.7 * r * Math.sin(a)]),
      "grip",
    ];
  });
export const whiskPhase = (f: number) => (f / WHISK_PERIOD) * Math.PI * 2;

/** 1026-1139: whips the yolks, one hand steadying the bowl. */
export const k2 = stand(cook, 113, 7, {
  weight: sway(cook, [
    [10, -0.02],
    [56, 0.015],
    [112, -0.015],
  ]),
  chestYaw: [
    [0, 2],
    [60, -2],
    [112, 3],
  ],
  chestLean: [
    [0, 9, 0],
    [60, 11, 0],
    [112, 9, 0],
  ],
  head: [
    [0, 0, 18, -2],
    [40, -8, 19, -4],
    [70, 6, 17, 3],
    [92, 2, 6, 3],
    [112, 0, 8, 2],
  ],
  gaze: [
    [0, 0, -0.5],
    [76, 0, -0.5],
    [90, 0, 0],
  ],
  face: [
    [0, -0.2, 0, 0],
    [60, 0.1, 0.2, 0.1],
    [94, 0.7, 0.7, 0.15],
  ],
  arms: {
    R: arm(whisking(113, -0.06, 0.2)),
    L: arm([
      [0, cookReach("L", [0.24, 0.98, 0.2]), "steady"],
      [112, cookReach("L", [0.24, 0.98, 0.2]), "steady"],
    ]),
  },
  blinks: [18, 66, 101],
});

/** 1139-1254: egg here, coffee there? He bends to look into the bowl. */
export const k3 = stand(cook, 115, 12, {
  weight: sway(cook, [
    [10, 0.03],
    [46, -0.03],
    [90, 0],
  ]),
  crouch: [
    [0, 0],
    [66, 0],
    [92, -0.03],
  ],
  chestYaw: [
    [0, 0],
    [28, 20],
    [56, -4],
    [90, -2],
  ],
  chestLean: [
    [0, 4, 0],
    [60, 4, 0],
    [92, 14, 0],
    [114, 15, 0],
  ],
  head: [
    [0, -2, 17, 0],
    [16, 0, 16, 2],
    [32, 42, 15, 4],
    [46, 40, 14, 4],
    [60, 2, 2, 7],
    [72, 0, 6, 5],
    [94, -10, 21, 0],
    [114, -8, 22, -3],
  ],
  gaze: [
    [0, 0, -0.5],
    [22, 0.7, -0.3],
    [48, 0, 0],
    [66, 0, 0],
    [78, 0, -0.6],
  ],
  face: [
    [0, 0, 0, 0],
    [34, 0.4, 0, 0.1],
    [58, 0.9, 0.2, 0.3],
    [94, 0.6, 0.2, 0.1],
  ],
  arms: {
    R: arm([
      [0, cookReach("R", [-0.24, 0.92, 0.18]), "rest"],
      [10, cookReach("R", [-0.2, 1.05, 0.2]), "open"],
      [22, cookReach("R", [-0.17, 1.12, 0.24]), "open"],
      [56, cookReach("R", [-0.24, 1.12, 0.22]), "open"],
      [78, cookReach("R", [-0.27, 0.92, 0.18]), "rest"],
      [114, cookReach("R", [-0.28, 0.91, 0.18]), "rest"],
    ]),
    L: arm([
      [0, cookReach("L", [0.33, 0.92, 0.16]), "rest"],
      [18, cookReach("L", [0.36, 0.96, 0.18]), "rest"],
      [36, cookReach("L", [0.47, 1.1, 0.24]), "open"],
      [58, cookReach("L", [0.44, 1.11, 0.24]), "open"],
      [80, cookReach("L", [0.37, 0.92, 0.18]), "rest"],
      [114, cookReach("L", [0.38, 0.91, 0.18]), "rest"],
    ]),
  },
  blinks: [26, 52, 76],
});

const wash: Spot = { build: "male", at: [-0.84, -0.2], yaw: -22 };
const washReach = (side: Side, target: V3) =>
  aim("male", wash.at, wash.yaw, side, target);
/** Frames in which the soap foam swells; hand and eyes follow it up. */
export const FOAM_RISE = [44, 90] as const;
/** 1437-1546: one hand on the table, the other rises with the soap foam. */
export const k6 = stand(wash, 109, 16, {
  weight: sway(wash, [
    [10, 0.02],
    [50, -0.02],
    [108, -0.01],
  ]),
  chestYaw: [
    [0, -20],
    [30, -28],
    [90, -22],
  ],
  pelvisYaw: [
    [0, -20],
    [40, -24],
  ],
  chestLean: [
    [0, 5, 0],
    [36, 7, 0],
    [92, 1, 0],
  ],
  head: [
    [0, -30, 18, 0],
    [14, -44, 22, -2],
    [44, -46, 22, -3],
    [84, -46, 6, -3],
    [100, -10, 1, 3],
  ],
  gaze: [
    [0, -0.4, -0.4],
    [14, -0.2, -0.5],
    [44, -0.2, -0.5],
    [84, -0.2, -0.2],
    [92, 0.4, 0],
    [102, 0, 0],
  ],
  face: [
    [0, 0.2, 0.2, 0],
    [44, 0.4, 0.4, 0.1],
    [82, 1, 0.6, 0.3],
    [102, 0.8, 1, 0.2],
  ],
  arms: {
    R: arm([
      [0, washReach("R", [-1.1, 0.98, 0.1]), "level"],
      [18, washReach("R", [-1.16, 0.96, 0.14]), "level"],
      [FOAM_RISE[0], washReach("R", [-1.16, 0.97, 0.14]), "level"],
      [FOAM_RISE[1], washReach("R", [-1.34, 1.2, 0]), "level"],
      [108, washReach("R", [-1.34, 1.19, 0]), "level"],
    ]),
    L: arm([
      [0, washReach("L", [-0.55, 0.91, 0.17]), "rest"],
      [108, washReach("L", [-0.55, 0.91, 0.17]), "rest"],
    ]),
  },
  blinks: [12, 60, 95],
});

/** 1530-1622: the bowl has become cream, and he beams at it. */
export const k7 = stand(cook, 92, 18, {
  weight: sway(cook, [
    [8, -0.02],
    [44, 0.03],
    [91, 0.02],
  ]),
  chestLean: [
    [0, 9, 0],
    [34, 5, 0],
    [60, -2, 0],
  ],
  head: [
    [0, -4, 19, -2],
    [30, 0, 18, 3],
    [48, 2, 0, 3],
    [70, -2, 2, 4],
    [91, 0, 14, 2],
  ],
  gaze: [
    [0, 0, -0.5],
    [34, 0, -0.4],
    [44, 0, 0.1],
    [76, 0, -0.3],
  ],
  face: [
    [0, 0.2, 0.3, 0],
    [36, 1, 0.8, 0.5],
    [60, 0.8, 1, 0.3],
    [91, 0.5, 1, 0.1],
  ],
  arms: {
    R: arm([
      [0, cookReach("R", [-0.24, 0.93, 0.2]), "rest"],
      [24, cookReach("R", [-0.26, 0.98, 0.2]), "open"],
      [44, cookReach("R", [-0.32, 1.16, 0.2]), "open"],
      [91, cookReach("R", [-0.3, 1.13, 0.22]), "open"],
    ]),
    L: arm([
      [0, cookReach("L", [0.34, 0.93, 0.18]), "rest"],
      [30, cookReach("L", [0.36, 1, 0.18]), "open"],
      [50, cookReach("L", [0.45, 1.17, 0.18]), "open"],
      [91, cookReach("L", [0.43, 1.14, 0.2]), "open"],
    ]),
  },
  blinks: [16, 43, 80],
});

/** 1622-1722: points out the plain yolk, then turns to the soup. */
export const k8 = stand(cook, 100, 22, {
  weight: sway(cook, [
    [8, 0.02],
    [46, 0.035],
    [90, -0.025],
  ]),
  chestYaw: [
    [0, 6],
    [24, 18],
    [68, 14],
    [94, -12],
  ],
  chestLean: [
    [0, 3, 0],
    [28, 8, 0],
    [66, 4, 0],
    [94, 6, 0],
  ],
  head: [
    [0, 4, 6, 0],
    [18, 26, 24, 2],
    [44, 26, 23, 2],
    [58, 4, 1, 0],
    [72, 2, 0, 0],
    [88, -36, 20, -2],
    [99, -38, 21, -2],
  ],
  gaze: [
    [0, 0.3, 0],
    [12, 0.6, -0.4],
    [46, 0.2, -0.4],
    [56, 0, 0],
    [74, 0, 0],
    [82, -0.7, -0.3],
  ],
  face: [
    [0, 0.2, 0.4, 0],
    [56, 0.7, 0.5, 0.3],
    [76, 0.4, 0.4, 0.1],
    [99, 0.2, 0.1, 0],
  ],
  arms: {
    L: arm([
      [0, cookReach("L", [0.33, 0.93, 0.18]), "rest"],
      [10, cookReach("L", [0.34, 0.98, 0.18]), "rest"],
      [28, cookReach("L", [0.33, 1.14, 0.16]), "point"],
      [52, cookReach("L", [0.34, 1.12, 0.17]), "point"],
      [68, cookReach("L", [0.35, 1.13, 0.16]), "point"],
      [90, cookReach("L", [0.34, 0.93, 0.18]), "rest"],
      [99, cookReach("L", [0.34, 0.93, 0.18]), "rest"],
    ]),
    R: arm([
      [0, cookReach("R", [-0.29, 0.92, 0.16]), "rest"],
      [76, cookReach("R", [-0.29, 0.93, 0.16]), "rest"],
      [96, cookReach("R", [-0.32, 1.1, 0.2]), "open"],
      [99, cookReach("R", [-0.32, 1.1, 0.2]), "open"],
    ]),
  },
  blinks: [14, 54, 80],
});

/** 1998-2071: lifts the whisk and watches the cream fall in one ribbon. */
export const k11 = stand(cook, 73, 26, {
  weight: sway(cook, [
    [8, -0.02],
    [40, -0.03],
    [72, 0],
  ]),
  chestLean: [
    [0, 9, 0],
    [40, 5, 0],
  ],
  head: [
    [0, -4, 18, -2],
    [24, -8, 16, -4],
    [48, -6, 16, -4],
    [66, 2, 4, 2],
  ],
  gaze: [
    [0, 0, -0.5],
    [48, 0, -0.4],
    [60, 0, 0],
  ],
  face: [
    [0, 0.2, 0.3, 0],
    [30, 0.8, 0.7, 0.2],
    [66, 0.7, 1, 0.1],
  ],
  arms: {
    R: arm([
      [0, cookReach("R", [-0.08, 1.13, 0.2]), "grip"],
      [26, cookReach("R", [-0.09, 1.24, 0.22]), "grip"],
      [44, cookReach("R", [-0.08, 1.25, 0.22]), "grip"],
      [72, cookReach("R", [-0.08, 1.235, 0.22]), "grip"],
    ]),
    L: arm([
      [0, cookReach("L", [0.24, 0.98, 0.2]), "steady"],
      [72, cookReach("L", [0.24, 0.98, 0.2]), "steady"],
    ]),
  },
  blinks: [20, 57],
});

const host: Spot = { build: "male", at: [0.5, -0.2], yaw: -24 };
const hostReach = (side: Side, target: V3, max?: number) =>
  aim("male", host.at, host.yaw, side, target, max);
const friendWalk = enter({ build: "male", from: [-2.0, 0.02], to: [-0.8, 0.02], start: -22 });

/** 2187-2267: hears the friend, turns and offers the cup. */
export const k13host = stand(host, 80, 9, {
  weight: sway(host, [
    [8, 0.02],
    [40, -0.03],
  ]),
  chestYaw: [
    [0, -14],
    [20, -34],
    [60, -30],
  ],
  chestLean: [
    [0, 5, 0],
    [24, 0, 0],
    [48, 5, 0],
  ],
  head: [
    [0, -20, 24, 0],
    [14, -68, 2, 0],
    [38, -66, 0, -2],
    [52, -38, 18, 0],
    [66, -64, 1, -3],
  ],
  gaze: [
    [0, 0, -0.5],
    [6, -0.8, 0],
    [20, -0.1, 0],
    [46, 0.2, -0.4],
    [62, -0.2, 0],
  ],
  face: [
    [0, 0, 0.3, 0],
    [18, 0.7, 0.9, 0.3],
    [60, 0.6, 0.9, 0.2],
  ],
  arms: {
    R: arm([
      [0, hostReach("R", [0.28, 0.92, 0.16]), "rest"],
      [30, hostReach("R", [0.28, 0.93, 0.16]), "rest"],
      [48, hostReach("R", [0.18, 1.12, 0.22]), "open"],
      [79, hostReach("R", [0.18, 1.1, 0.22]), "open"],
    ]),
    L: arm([
      [0, hostReach("L", [0.72, 0.92, 0.18]), "rest"],
      [79, hostReach("L", [0.72, 0.92, 0.18]), "rest"],
    ]),
  },
  blinks: [11, 50],
});
/** The friend walks in, stops at the table and eyes the odd cup. */
export const k13friend = createPerformance(90, {
  duration: 80,
  proportions: BODY.male,
  steps: friendWalk.steps,
  weight: friendWalk.weight,
  seed: 13,
  chestYaw: [
    [0, 90],
    [20, 88],
    [50, 70],
  ],
  chestLean: [
    [0, 3, 0],
    [30, 0, 0],
    [66, 7, 0],
  ],
  head: [
    [0, 86, 2, 0],
    [36, 84, 0, 0],
    [56, 72, 20, 0],
    [79, 70, 23, 3],
  ],
  gaze: [
    [0, 0, 0],
    [40, 0, 0],
    [50, 0, -0.5],
  ],
  face: [
    [0, 0.2, 0.7, 0],
    [40, 0.3, 0.6, 0],
    [64, 0.7, 0, 0.1],
  ],
  arms: {
    L: arm([[0, HANG, "hang"]], friendWalk.swing),
    R: arm([[0, HANG, "hang"]], friendWalk.swing, 0.9),
  },
  blinks: [26, 60],
});

const guestSpot: Spot = { build: "male", at: [-0.8, 0.02], yaw: 86 };
/** Far hand just under the lips, chest turned to yaw 60. */
const SIP = aim("male", guestSpot.at, 60, "L", [-0.57, 1.35, 0.1]);
/** 2267-2357: hesitates over the cup, sips, and is taken by surprise. */
export const k14friend = stand(guestSpot, 90, 19, {
  weight: sway(guestSpot, [
    [10, 0.01],
    [89, -0.01],
  ]),
  chestYaw: [
    [0, 62],
    [89, 60],
  ],
  pelvisYaw: [[0, 74]],
  chestLean: [
    [0, 4, 0],
    [18, 1, 0],
    [32, 4, 0],
    [44, 3, 0],
    [56, -5, 0],
    [78, -3, 0],
  ],
  head: [
    [0, 60, 20, 3],
    [12, 56, 18, 6],
    [22, 60, 10, 2],
    [32, 62, -5, 0],
    [42, 62, -7, 0],
    [50, 52, 0, 0],
    [58, 38, -5, -2],
    [72, 40, -3, -3],
    [89, 58, 2, -4],
  ],
  gaze: [
    [0, 0, -0.5],
    [20, 0, -0.5],
    [32, 0, -0.2],
    [46, 0, -0.2],
    [54, 0, 0.1],
    [72, 0, 0],
    [82, 0.4, 0],
  ],
  face: [
    [0, 0.6, -0.4, 0],
    [20, 0.5, -0.4, 0.1],
    [32, 0, 0, 0.15],
    [45, 0, 0, 0],
    [55, 2.3, -0.5, 1],
    [68, 2.2, -0.3, 0.9],
    [82, 1, 1, 0.3],
  ],
  arms: {
    L: arm([
      [0, [-0.1, -0.35, 0.66], "cup"],
      [14, [-0.1, -0.33, 0.66], "cup"],
      [32, SIP, "cup"],
      [44, SIP, "cup"],
      [60, [0.02, -0.34, 0.66], "cup"],
      [89, [0.02, -0.36, 0.65], "cup"],
    ]),
    R: arm([
      [0, [0.14, -0.95, 0.1], "hang"],
      [50, [0.14, -0.95, 0.12], "hang"],
      [66, [0.3, -0.5, 0.52], "open"],
      [89, [0.3, -0.48, 0.52], "open"],
    ]),
  },
  blinks: [18, 40, 76],
});

// --- Café ----------------------------------------------------------------
const owner: Spot = { build: "female", at: [0.62, -0.18], yaw: -14 };
const ownerReach = (side: Side, target: V3, max?: number) =>
  aim("female", owner.at, owner.yaw, side, target, max);
const OWNER_L: V3 = [0.86, 1.08, 0.12];
const OWNER_R: V3 = [0.48, 1.08, 0.1];
/** Relaxed hand held out toward the bowl, clear of the cup and its handle. */
const OWNER_POINT: V3 = [0.5, 1.15, 0.13];

/** 2357-2480: looks up from the cup, greets, then a hand to her heart. */
export const c1 = stand(owner, 123, 31, {
  weight: sway(owner, [
    [8, 0.02],
    [50, -0.025],
    [110, 0.015],
  ]),
  chestYaw: [
    [0, -20],
    [30, -4],
    [122, -2],
  ],
  chestLean: [
    [0, 7, 0],
    [28, 0, 0],
    [38, 3, 0],
    [54, 0, 0],
  ],
  head: [
    [0, -34, 25, 0],
    [12, -30, 22, 0],
    [28, -2, -1, 0],
    [38, -2, 7, 0],
    [50, -2, -1, 3],
    [76, -4, 0, 4],
    [92, -42, -6, 2],
    [106, -42, -6, 2],
    [120, -4, 0, 3],
  ],
  gaze: [
    [0, -0.2, -0.5],
    [10, 0, -0.3],
    [18, 0.3, 0.2],
    [30, 0, 0],
    [78, 0, 0],
    [86, -0.6, 0.3],
    [106, -0.4, 0.3],
    [114, 0, 0],
  ],
  face: [
    [0, 0, 0.3, 0],
    [28, 0.7, 0.9, 0.3],
    [60, 0.5, 1, 0.1],
    [96, 0.4, 0.8, 0],
    [122, 0.5, 1, 0.15],
  ],
  arms: {
    R: arm([
      [0, ownerReach("R", OWNER_R), "rest"],
      [16, ownerReach("R", OWNER_R), "rest"],
      [30, [0.4, -0.12, 0.42], "wave"],
      [38, [0.52, 0.1, 0.27], "wave"],
      [45, [0.4, 0.12, 0.31], "wave"],
      [52, [0.53, 0.1, 0.27], "wave"],
      [59, [0.42, 0.04, 0.34], "wave"],
      [70, [0.08, -0.2, 0.52], "heart"],
      [84, [-0.26, -0.32, 0.47], "heart"],
      [122, [-0.26, -0.33, 0.47], "heart"],
    ]),
    L: arm([
      [0, ownerReach("L", OWNER_L), "rest"],
      [122, ownerReach("L", OWNER_L), "rest"],
    ]),
  },
  blinks: [15, 70, 112],
});

const visitorAt = [-0.5, 0.08] as const;
const c2walk = enter({ build: "male", from: [-1.55, 0.08], to: visitorAt, start: 1 });
/** 2480-2606: comes in, bends to the cup in its bowl, turns to ask her. */
export const c2guest = createPerformance(90, {
  duration: 126,
  proportions: BODY.male,
  steps: c2walk.steps,
  weight: [
    ...c2walk.weight,
    [90, visitorAt[0] - 0.01, visitorAt[1] + 0.02],
    [124, visitorAt[0], visitorAt[1] - 0.02],
  ],
  seed: 34,
  chestYaw: [
    [0, 90],
    [c2walk.end, 86],
    [c2walk.end + 24, 70],
  ],
  chestLean: [
    [0, 3, 0],
    [c2walk.end, 0, 0],
    [76, 2, 0],
    [94, 14, 0],
    [102, 14, 0],
    [118, 2, 0],
  ],
  head: [
    [0, 84, -4, 0],
    [22, 66, -8, 0],
    [46, 86, 0, 0],
    [68, 84, 4, 0],
    [80, 72, 20, 0],
    [98, 70, 24, 4],
    [114, 84, -2, 4],
    [125, 84, 0, 7],
  ],
  gaze: [
    [0, 0, 0.2],
    [40, 0.2, 0],
    [68, 0, 0],
    [76, 0, -0.5],
    [100, 0, -0.5],
    [107, 0.3, 0.1],
  ],
  face: [
    [0, 0.2, 0.4, 0],
    [56, 0.4, 0.9, 0.2],
    [80, 0.5, 0.4, 0],
    [96, 1, 0.3, 0.2],
    [114, 1.1, 0.5, 0.4],
  ],
  arms: {
    L: arm(
      [
        [0, HANG, "hang"],
        [98, [0.14, -0.94, 0.14], "hang"],
        [116, [0.16, -0.46, 0.5], "open"],
        [125, [0.16, -0.43, 0.51], "open"],
      ],
      c2walk.swing,
    ),
    R: arm(
      [
        [0, HANG, "hang"],
        [92, HANG, "hang"],
        [112, [0.13, -0.93, 0.18], "hang"],
      ],
      c2walk.swing,
      0.9,
    ),
  },
  blinks: [30, 78, 100],
});
/** Notices the visitor, welcomes and shows the cup. */
export const c2owner = stand(owner, 126, 31, {
  weight: sway(owner, [
    [8, 0.015],
    [60, -0.03],
    [124, -0.02],
  ]),
  chestYaw: [
    [0, -4],
    [24, -24],
    [70, -32],
    [124, -30],
  ],
  chestLean: [
    [0, 0, 0],
    [46, 5, 0],
    [60, 0, 0],
    [96, 5, 0],
  ],
  head: [
    [0, -6, 2, 0],
    [16, -62, 0, 0],
    [44, -64, 8, 0],
    [58, -64, 0, -2],
    [74, -44, 20, 0],
    [94, -46, 18, 0],
    [112, -64, 4, -3],
  ],
  gaze: [
    [0, 0, 0],
    [6, -0.8, 0],
    [24, -0.1, 0],
    [66, 0.1, -0.4],
    [100, -0.2, 0],
  ],
  face: [
    [0, 0.2, 0.5, 0],
    [24, 0.7, 1, 0.3],
    [80, 0.4, 0.8, 0.2],
    [116, 0.6, 1, 0.1],
  ],
  arms: {
    R: arm([
      [0, [-0.26, -0.33, 0.47], "heart"],
      [20, [0.02, -0.4, 0.45], "heart"],
      [40, ownerReach("R", OWNER_R), "rest"],
      [68, ownerReach("R", OWNER_R), "rest"],
      [88, ownerReach("R", [0.46, 1.07, 0.07]), "rest"],
      [125, ownerReach("R", [0.46, 1.07, 0.07]), "rest"],
    ]),
    L: arm([
      [0, ownerReach("L", OWNER_L), "rest"],
      [124, ownerReach("L", OWNER_L), "rest"],
    ]),
  },
  blinks: [10, 64, 104],
});

const visitor: Spot = { build: "male", at: visitorAt, yaw: 82 };
/** 2666-2815: hears why, then holds a palm over the steam to feel it. */
export const c3guest = stand(visitor, 149, 34, {
  weight: sway(visitor, [
    [10, 0.01],
    [80, 0.02],
    [140, -0.01],
  ]),
  pelvisYaw: [[0, 80]],
  chestYaw: [
    [0, 66],
    [50, 66],
    [84, 58],
    [130, 64],
  ],
  chestLean: [
    [0, 4, 0],
    [40, 1, 0],
    [82, 9, 0],
    [108, 9, 0],
    [130, 1, 0],
  ],
  head: [
    [0, 72, 14, 0],
    [16, 82, 0, 2],
    [44, 82, 2, 5],
    [68, 66, 22, 0],
    [104, 64, 23, 4],
    [122, 80, 0, 0],
    [136, 80, 3, 2],
  ],
  gaze: [
    [0, 0, -0.4],
    [9, 0.2, 0],
    [54, 0.1, -0.1],
    [62, 0, -0.5],
    [106, 0, -0.4],
    [114, 0.3, 0],
  ],
  face: [
    [0, 0.6, 0.4, 0],
    [24, 1, 0.3, 0.25],
    [60, 0.6, 0.4, 0],
    [88, 0.9, 0.6, 0.25],
    [122, 0.8, 1, 0.3],
  ],
  arms: {
    L: arm([
      [0, HANG, "hang"],
      [58, [0.14, -0.93, 0.18], "hang"],
      [70, [0.12, -0.7, 0.45], "rest"],
      [84, [0.02, -0.02, 0.9], "level"],
      [108, [0.03, 0.02, 0.9], "level"],
      [130, [0.1, -0.3, 0.68], "open"],
      [148, [0.1, -0.31, 0.68], "open"],
    ]),
    R: arm([[0, HANG, "hang"]]),
  },
  blinks: [11, 56, 116],
});
/** Shakes her head at "không phải để cho đẹp", then points out the bowl. */
export const c3owner = stand(owner, 149, 36, {
  weight: sway(owner, [
    [8, -0.02],
    [60, -0.035],
    [148, 0.01],
  ]),
  chestYaw: [
    [0, -30],
    [148, -28],
  ],
  chestLean: [
    [0, 1, 0],
    [48, 0, 0],
    [72, 6, 0],
    [104, 5, 0],
    [122, 0, 0],
  ],
  head: [
    [0, -60, 3, 0],
    [10, -56, 1, 0],
    [19, -70, 1, 0],
    [28, -56, 2, 0],
    [38, -66, 2, -3],
    [52, -62, 4, -2],
    [66, -46, 18, 0],
    [98, -47, 17, 0],
    [116, -66, 1, -4],
    [130, -65, 5, -4],
    [142, -66, 0, -4],
  ],
  gaze: [
    [0, -0.1, 0],
    [52, -0.2, 0],
    [60, 0, -0.4],
    [102, 0, -0.4],
    [110, -0.2, 0],
  ],
  face: [
    [0, 0.6, 0.8, 0.1],
    [24, 0.8, 0.7, 0.3],
    [52, 0.4, 0.8, 0],
    [74, 0.5, 0.7, 0.25],
    [118, 0.6, 1, 0.15],
  ],
  arms: {
    R: arm([
      [0, ownerReach("R", OWNER_R), "rest"],
      [54, ownerReach("R", OWNER_R), "rest"],
      [70, ownerReach("R", OWNER_POINT), "level"],
      [84, ownerReach("R", [0.49, 1.13, 0.15]), "level"],
      [98, ownerReach("R", OWNER_POINT), "level"],
      [116, ownerReach("R", OWNER_R), "rest"],
      [148, ownerReach("R", OWNER_R), "rest"],
    ]),
    L: arm([
      [0, ownerReach("L", OWNER_L), "rest"],
      [148, ownerReach("L", OWNER_L), "rest"],
    ]),
  },
  blinks: [32, 57, 108],
});

/** 2815-2895: both look at the cup; he asks, she already knows. */
export const c5guest = stand(visitor, 80, 38, {
  weight: sway(visitor, [
    [10, -0.01],
    [60, 0.015],
  ]),
  pelvisYaw: [[0, 80]],
  chestYaw: [
    [0, 64],
    [79, 68],
  ],
  chestLean: [
    [0, 5, 0],
    [40, 1, 0],
  ],
  head: [
    [0, 68, 22, 0],
    [20, 68, 21, 4],
    [36, 82, 0, 5],
    [79, 82, 1, 6],
  ],
  gaze: [
    [0, 0, -0.5],
    [26, 0.1, -0.3],
    [34, 0.2, 0],
  ],
  face: [
    [0, 0.3, 0.3, 0],
    [40, 0.9, 0.5, 0.35],
    [60, 0.7, 0.5, 0.1],
  ],
  arms: {
    L: arm([[0, HANG, "hang"]]),
    R: arm([
      [0, HANG, "hang"],
      [22, HANG, "hang"],
      [44, [0.3, -0.46, 0.55], "open"],
      [66, [0.3, -0.45, 0.55], "open"],
      [79, [0.24, -0.6, 0.5], "open"],
    ]),
  },
  blinks: [28, 58],
});
export const c5owner = stand(owner, 80, 39, {
  weight: sway(owner, [
    [8, -0.02],
    [60, 0.02],
  ]),
  chestYaw: [
    [0, -26],
    [60, -14],
  ],
  head: [
    [0, -44, 20, 0],
    [28, -44, 18, 0],
    [44, -64, 1, 3],
    [58, -62, 2, 4],
    [76, 22, 16, 2],
  ],
  gaze: [
    [0, 0, -0.5],
    [36, -0.2, 0],
    [58, -0.1, 0],
    [68, 0.7, -0.3],
  ],
  face: [
    [0, 0.2, 0.6, 0],
    [48, 0.6, 0.9, 0.1],
    [79, 0.4, 0.9, 0.1],
  ],
  arms: {
    R: arm([
      [0, ownerReach("R", OWNER_R), "rest"],
      [79, ownerReach("R", [0.4, 1.08, 0.13]), "rest"],
    ]),
    L: arm([
      [0, ownerReach("L", OWNER_L), "rest"],
      [79, ownerReach("L", OWNER_L), "rest"],
    ]),
  },
  blinks: [39, 66],
});

/** 2895-3018: she shows the empty bottle; he answers with a happy sip. */
export const c6owner = stand(owner, 123, 41, {
  weight: sway(owner, [
    [8, 0.03],
    [60, 0.02],
    [122, -0.02],
  ]),
  chestYaw: [
    [0, 4],
    [40, 6],
    [74, -24],
  ],
  chestLean: [
    [0, 4, 0],
    [60, 0, 0],
  ],
  head: [
    [0, 24, 18, 2],
    [34, 22, 18, 2],
    [56, -62, 1, 0],
    [94, -64, 0, -3],
    [106, -64, 8, 0],
    [118, -64, 0, 0],
  ],
  gaze: [
    [0, 0.3, -0.4],
    [38, 0.2, -0.3],
    [48, -0.8, 0],
    [66, -0.1, 0],
  ],
  face: [
    [0, 0.3, 0.6, 0.1],
    [60, 0.6, 0.8, 0.1],
    [104, 0.8, 1, 0.4],
  ],
  arms: {
    L: arm([
      [0, ownerReach("L", [0.84, 1.1, 0.14]), "rest"],
      [16, ownerReach("L", [0.86, 1.2, 0.17]), "point"],
      [44, ownerReach("L", [0.87, 1.19, 0.17]), "point"],
      [68, ownerReach("L", OWNER_L), "rest"],
      [122, ownerReach("L", OWNER_L), "rest"],
    ]),
    R: arm([
      [0, ownerReach("R", [0.44, 1.08, 0.12]), "rest"],
      [122, ownerReach("R", OWNER_R), "rest"],
    ]),
  },
  blinks: [12, 50, 99],
});
export const c6guest = stand(visitor, 123, 42, {
  weight: sway(visitor, [
    [10, 0.01],
    [90, -0.012],
  ]),
  pelvisYaw: [[0, 76]],
  chestYaw: [
    [0, 62],
    [122, 60],
  ],
  chestLean: [
    [0, 2, 0],
    [66, 3, 0],
    [96, -3, 0],
  ],
  head: [
    [0, 80, 6, 0],
    [44, 80, 7, 3],
    [58, 62, 14, 0],
    [74, 62, -5, 0],
    [84, 62, -6, 0],
    [98, 66, 6, 0],
    [112, 80, -1, -4],
  ],
  gaze: [
    [0, 0.4, -0.2],
    [44, 0.3, -0.1],
    [54, 0, -0.5],
    [90, 0, -0.2],
    [104, 0.3, 0.1],
  ],
  face: [
    [0, 0.5, 0.4, 0],
    [60, 0.2, 0.4, 0.1],
    [90, 0.1, 0.5, 0],
    [104, 0.9, 1, 0.3],
  ],
  arms: {
    L: arm([
      [0, [-0.1, -0.35, 0.66], "cup"],
      [54, [-0.1, -0.34, 0.66], "cup"],
      [74, SIP, "cup"],
      [86, SIP, "cup"],
      [104, [-0.1, -0.22, 0.65], "cup"],
      [122, [-0.1, -0.24, 0.65], "cup"],
    ]),
    R: arm([[0, HANG, "hang"]]),
  },
  blinks: [26, 82, 94],
});

/** 3178-3250: the question goes to the viewer. */
export const c7owner = stand(owner, 72, 44, {
  weight: sway(owner, [
    [8, -0.02],
    [50, 0.01],
  ]),
  chestYaw: [
    [0, -26],
    [30, -8],
  ],
  chestLean: [
    [0, 2, 0],
    [36, 5, 0],
  ],
  head: [
    [0, -50, 14, 0],
    [16, -8, 0, 0],
    [40, -8, 1, 4],
    [71, -8, 0, 5],
  ],
  gaze: [
    [0, 0, -0.4],
    [8, 0.6, 0],
    [20, 0, 0],
  ],
  face: [
    [0, 0.2, 0.7, 0],
    [24, 0.8, 0.9, 0.3],
    [71, 0.6, 1, 0.1],
  ],
  arms: {
    R: arm([
      [0, ownerReach("R", OWNER_R), "rest"],
      [10, ownerReach("R", OWNER_R), "rest"],
      [32, [-0.02, -0.27, 0.7], "open"],
      [71, [0, -0.29, 0.7], "open"],
    ]),
    L: arm([[0, ownerReach("L", OWNER_L), "rest"]]),
  },
  blinks: [12, 52],
});
export const c7guest = stand(visitor, 72, 45, {
  weight: sway(visitor, [
    [10, 0.01],
    [60, -0.01],
  ]),
  pelvisYaw: [[0, 66]],
  chestYaw: [
    [0, 62],
    [46, 42],
  ],
  chestLean: [
    [0, 7, 0],
    [40, 0, 0],
  ],
  head: [
    [0, 68, 24, 0],
    [18, 70, 22, 0],
    [42, 16, 0, -3],
    [71, 14, 0, -4],
  ],
  gaze: [
    [0, 0, -0.5],
    [20, 0, -0.3],
    [28, -0.7, 0],
    [44, 0, 0],
  ],
  face: [
    [0, 0.2, 0.5, 0],
    [44, 0.6, 0.8, 0.1],
    [71, 0.6, 1, 0.1],
  ],
  arms: {
    L: arm([[0, HANG, "hang"]]),
    R: arm([[0, HANG, "hang"]]),
  },
  blinks: [24, 60],
});
