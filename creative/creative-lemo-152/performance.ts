import {
  createPerformance,
  FEMALE,
  MALE,
  relaxedArm,
  standSteps,
  walkSteps,
  type ArmTrack,
  type Key,
  type Performance,
} from "./human";
import plan from "./visual-plan.json";

export const shots = plan.scenes.flatMap((scene) => scene.shots);
const length = (id: string) => {
  const shot = shots.find((s) => s.id === id)!;
  return shot.end_frame - shot.start_frame;
};
type Acting = Partial<Performance>;
const stand = (
  id: string,
  x: number,
  yaw: number,
  seed: number,
  acting: Acting = {},
  z = 0,
) =>
  createPerformance(yaw, {
    duration: length(id),
    steps: standSteps([x, z], yaw),
    seed,
    proportions: [1, 4, 6].includes(seed) ? MALE : FEMALE,
    blinks: [17 + seed * 6, 100 + seed * 5],
    ...acting,
  });
const arm = (
  hand: Key[],
  elbow: Key[],
  fingers = 0.1,
  palm: Key[] = [[0, -0.7, 0.5, 0]],
): ArmTrack => ({
  ...relaxedArm(),
  hand,
  elbow,
  palm,
  fingers: [[0, 0.32, fingers, fingers + 0.04, fingers + 0.1, fingers + 0.15]],
});
const down: Key[] = [[0, 0.35, -0.9, -0.55]];
const eyesUp: Acting = {
  head: [[0, -54, -36, -3]],
  gaze: [[0, -0.53, 0.84]],
  face: [[0, 0.65, 0.05, 0.24]],
};
const lift = (t: number, from: number, to: number): Acting => ({
  gaze: [
    [0, 0.1, -0.2],
    [t, 0, -0.1],
    [t + 5, -0.95, 0.9],
    [t + 28, -0.53, 0.78],
  ],
  head: [
    [0, from, 6, 1],
    [t + 4, from, 6, 1],
    [t + 20, to, -39, -4],
    [t + 28, to, -34, -2],
  ],
  face: [
    [0, 0.15, 0.27, 0],
    [t, 0.1, 0.22, 0.02],
    [t + 10, 0.94, 0.01, 0.53],
    [t + 27, 0.5, 0.04, 0.22],
  ],
  blinks: [t - 6, t + 58],
});
const driver = (id: string, acting: Acting = eyesUp, x = 0) => stand(id, x, -58, 1, acting);
const buyer = (id: string, acting: Acting = {}, x = -0.54) =>
  stand(id, x, 20, 2, {
    head: [[0, 43, 10, -1]],
    arms: { L: arm([[0, 0.46, -0.44, 0.72]], down, 0.02, [[0, 0, 1, 0]]), R: relaxedArm() },
    ...acting,
  });
const seller = (id: string, acting: Acting = {}, x = 0.54) =>
  stand(id, x, -24, 3, {
    head: [[0, -43, 11, 0]],
    face: [[0, 0.15, 0.56, 0]],
    arms: { R: arm([[0, 0.42, -0.15, 0.74]], down, 0.55), L: relaxedArm() },
    ...acting,
  });
const grips = arm([[0, 0.15, -0.69, 0.63]], down, 0.75);
const uncle = (id: string, acting: Acting = {}, x = 0) =>
  stand(id, x, -66, 4, {
    arms: { L: grips, R: relaxedArm() },
    ...acting,
  });
export const hookDriver = driver("catch", lift(0, -62, -55));
export const hookBuyer = buyer("catch");
export const hookSeller = seller("catch", {
  arms: {
    L: relaxedArm(),
    R: arm(
      [
        [0, 0.32, -0.08, 0.68],
        [15, 0.42, -0.15, 0.74],
        [24, 0.42, -0.14, 0.74],
      ],
      down,
      0.55,
    ),
  },
});
export const orderBuyer = buyer("cart", {
  arms: {
    L: arm(
      [
        [0, 0.16, -0.72, 0.43],
        [9, 0.14, -0.76, 0.4],
        [40, 0.46, -0.44, 0.72],
      ],
      down,
    ),
    R: relaxedArm(),
  },
});
export const orderSeller = seller("cart", {
  arms: {
    L: relaxedArm(),
    R: arm(
      [
        [0, 0.07, -0.42, 0.56],
        [15, 0.02, -0.33, 0.55],
        [42, 0.4, -0.13, 0.71],
        [53, 0.42, -0.15, 0.74],
      ],
      down,
      0.6,
    ),
  },
});
const walk = walkSteps({
  from: [1.8, 0],
  to: [0, 0],
  start: -15,
  stepFrames: 16,
  stepLength: 0.46,
});
const swing: Key[] = [
  [0, 1],
  [43, 1],
  [71, 0],
];
export const passing = createPerformance(walk.yaw, {
  duration: length("halt"),
  steps: walk.steps,
  weight: walk.weight,
  seed: 1,
  proportions: MALE,
  ...lift(63, -86, -69),
  arms: { L: relaxedArm(swing), R: relaxedArm(swing, 0.74) },
  chestYaw: [
    [0, -90],
    [54, -90],
    [84, -76],
  ],
  chestLean: [
    [0, 5, 0],
    [57, 4, 0],
    [83, -3, 0],
  ],
});
export const waitingBuyer = buyer("palm", lift(37, 34, -42));
export const waitingSeller = seller("palm");
export const notPointing = driver("noPoint", { ...eyesUp, blinks: [28] });
export const searching = buyer("which", {
  ...eyesUp,
  head: [
    [0, -42, -34, 0],
    [44, -32, -28, -6],
  ],
  gaze: [
    [0, -0.85, 0.8],
    [21, -0.85, 0.8],
    [25, 0.51, 0.94],
    [43, 0.5, 0.8],
    [48, -0.82, 0.86],
  ],
});

export const earlyBuyer = stand("wait", -0.36, 41, 2, {
  arms: { R: arm([[0, 0.15, -0.64, 0.64]], down), L: arm([[0, -0.18, -0.68, 0.52]], down) },
  head: [
    [0, 55, 0, 0],
    [26, 51, 6, 4],
    [35, 52, 0, 3],
  ],
  face: [[0, 0, 0.8, 0]],
});
export const earlyFriend = stand("wait", 0.36, -41, 5, {
  arms: { L: arm([[0, 0.12, -0.64, 0.65]], down), R: arm([[0, -0.14, -0.69, 0.49]], down) },
  head: [
    [0, -51, 1, -4],
    [25, -55, -4, 0],
    [49, -48, 1, 4],
  ],
  face: [
    [0, 0.1, 0.7, 0.08],
    [13, 0.45, 0.8, 0.57],
    [25, 0.5, 0.68, 0],
    [41, 0.26, 0.67, 0.31],
    [54, 0.1, 0.7, 0],
  ],
});
const circles: Key[] = Array.from({ length: 19 }, (_, i) => [
  i * 6,
  0.065 + 0.071 * Math.cos((i * Math.PI) / 2),
  -0.38 + 0.018 * Math.sin((i * Math.PI) / 2),
  0.76 + 0.075 * Math.sin((i * Math.PI) / 2),
]);
export const spoon = stand("stir", 0, 0, 5, {
  head: [
    [0, 4, 0, 0],
    [20, -1, 4, 3],
    [39, 2, 0, 0],
    [48, 2, 0, 0],
    [70, -32, -2, 3],
    [82, -29, 0, 2],
  ],
  gaze: [
    [0, 0.05, -0.1],
    [34, 0, 0],
    [39, -1, 0.12],
    [71, -0.76, 0.1],
  ],
  face: [
    [0, 0.15, 0.6, 0.4],
    [12, 0.4, 0.51, 0.05],
    [23, 0.24, 0.65, 0.45],
    [34, 0.1, 0.57, 0.05],
    [44, 1, 0.04, 0.18],
    [78, 0.55, 0.63, 0.04],
  ],
  blinks: [15, 76],
  arms: { L: arm(circles, down, 0.59), R: relaxedArm() },
});
export const reader = stand("notice", 0.23, -5, 2, {
  arms: { R: arm([[0, 0.19, -0.51, 0.7]], down), L: arm([[0, 0.16, -0.59, 0.65]], down) },
  gaze: [
    [0, 0.12, 0.06],
    [13, 0, 0],
    [19, -1, 0.06],
  ],
  head: [
    [0, 4, 2, -2],
    [62, 4, 2, -2],
    [90, -33, 1, 0],
  ],
  blinks: [52],
  face: [
    [0, 0, 0.6, 0.2],
    [32, 0.78, 0.05, 0.08],
  ],
});
const entrance = walkSteps({
  from: [-0.93, 0],
  to: [0.03, 0],
  start: 12,
  stepLength: 0.45,
  stepFrames: 17,
});
export const arrival = createPerformance(entrance.yaw, {
  duration: length("peek"),
  seed: 6,
  proportions: MALE,
  steps: entrance.steps,
  weight: entrance.weight,
  arms: {
    L: relaxedArm([
      [0, 0],
      [12, 0.7],
      [38, 0.7],
      [60, 0],
    ]),
    R: relaxedArm([
      [0, 0],
      [13, 0.6],
      [38, 0.6],
      [60, 0],
    ]),
  },
  gaze: [
    [0, 0.6, 0],
    [33, 0.6, 0],
    [40, -0.77, 0],
    [68, 0.28, 0],
  ],
  head: [
    [0, 78, 3, 0],
    [39, 78, 3, 0],
    [58, 27, 0, -8],
    [72, 22, 0, -5],
  ],
  chestYaw: [
    [0, 90],
    [44, 90],
    [69, 60],
  ],
  face: [
    [0, 0, 0.15, 0],
    [49, 0.3, 0.2, 0],
    [69, 0.78, 0.9, 0.34],
  ],
  blinks: [31, 81],
});
export const greeting = stand("hello", -0.07, 29, 6, {
  head: [
    [0, 22, 0, -5],
    [35, 17, -4, 1],
    [54, 25, 1, 5],
  ],
  face: [
    [0, 0.58, 0.75, 0.3],
    [44, 0.4, 1, 0.45],
    [72, 0.42, 0.86, 0.08],
  ],
  arms: {
    R: relaxedArm(),
    L: arm(
      [
        [0, 0.14, -0.965, 0.07],
        [7, 0.19, -0.93, 0.01],
        [21, 0.56, -0.49, 0.41],
        [33, 0.59, 0.16, 0.38],
        [43, 0.42, 0.53, 0.31],
        [52, 0.57, 0.47, 0.26],
        [62, 0.39, 0.52, 0.33],
        [78, 0.51, 0.46, 0.33],
      ],
      [
        [0, 0.3, 0, -1],
        [24, 1, -0.3, -0.6],
        [43, 1, -0.6, -0.33],
      ],
      0.01,
    ),
  },
});
const glance = (t: number): Acting => ({
  gaze: [
    [0, 0.2, 0],
    [t, 0.1, 0],
    [t + 5, -1, -0.1],
  ],
  head: [
    [0, 0, 0, 0],
    [t + 10, 0, 0, 0],
    [t + 25, -26, 1, 2],
  ],
  face: [
    [0, 0.02, 0.18, 0.02],
    [t + 11, 0.65, 0.24, 0.12],
    [t + 36, 0.43, 0.83, 0.08],
  ],
  blinks: [t + 46],
});
export const relayBuyer = stand("relay", 0, 0, 2, glance(48));
export const relayFriend = stand("relay", 0, 0, 5, glance(12));
export const relayLate = stand("relay", 0, 15, 6, {
  head: [[0, 27, 0, -6]],
  face: [[0, 0.3, 0.93, 0.16]],
});
export const far = driver("across", lift(45, -67, -78));
export const profile = stand("angle", 0, -36, 1, {
  head: [
    [0, 7, 3, -2],
    [33, 7, 3, -2],
    [66, -70, 4, 0],
    [73, -70, 4, 0],
    [92, -71, -39, -1],
    [101, -71, -36, -2],
  ],
  gaze: [
    [0, 0, 0],
    [23, 0, 0],
    [30, -1, 0.1],
    [64, -0.42, 0.1],
    [70, -0.66, 0.93],
  ],
  chestYaw: [
    [0, -11],
    [44, -11],
    [74, -57],
  ],
  pelvisYaw: [
    [0, -34],
    [60, -34],
    [88, -46],
  ],
  blinks: [18, 68],
});

export const first = driver("wave", eyesUp, -1.2);
export const second = buyer("wave", lift(0, 18, -42));
export const third = seller("wave", lift(32, -47, -62));
const push = walkSteps({
  from: [2.81, 0],
  to: [1.43, 0],
  start: -5,
  stepLength: 0.46,
  stepFrames: 20,
});
export const walkingBike = createPerformance(push.yaw, {
  duration: length("bike"),
  proportions: MALE,
  steps: push.steps,
  weight: push.weight,
  seed: 4,
  arms: {
    L: grips,
    R: relaxedArm([
      [0, 0.55],
      [43, 0.55],
      [70, 0],
    ]),
  },
  head: [
    [0, -83, 8, -4],
    [32, -83, 8, -4],
    [62, -65, 0, 1],
    [95, -67, -6, 0],
  ],
  gaze: [
    [0, -0.2, -0.35],
    [24, -0.2, -0.35],
    [32, -0.79, 0.12],
    [79, -0.72, 0.32],
  ],
  face: [
    [0, 0.05, 0.12, 0],
    [69, 0.82, 0.03, 0.14],
  ],
  blinks: [16, 87],
});
const customerUp: Acting = { ...eyesUp, head: [[0, -42, -35, -3]] };
export const groupDriver = driver("bike", eyesUp, -1.2);
export const groupBuyer = buyer("bike", customerUp);
export const groupVendor = seller("bike", eyesUp);
export const fourth = uncle("squint", {
  ...lift(58, -66, -65),
  head: [
    [0, -65, -5, 0],
    [29, -59, 0, 2],
    [60, -64, -2, 1],
    [81, -65, -41, 0],
    [90, -65, -35, -1],
  ],
  blinks: [34, 92],
});

export const backMan = uncle("backtrack", eyesUp);
export const backSeller = seller("backtrack", eyesUp, 0);
export const backBuyer = buyer("backtrack", customerUp, 0);
export const backDriver = driver("backtrack");
export const pause = driver("question", { ...eyesUp, blinks: [29] });
export const relief = driver("rub", {
  gaze: [
    [0, -0.55, 0.74],
    [8, -0.3, 0.14],
    [17, -0.1, -0.41],
    [98, -0.1, -0.25],
  ],
  head: [
    [0, -54, -36, -3],
    [6, -54, -34, -2],
    [24, -48, 6, -6],
    [39, -44, 15, -8],
    [61, -48, 11, -6],
    [79, -46, 8, -4],
    [105, -58, 0, 2],
  ],
  face: [
    [0, 0.7, 0.02, 0.2],
    [22, -0.12, 0.15, 0.08],
    [43, 0.09, 0.12, 0.16],
    [67, 0.13, 0.7, 0.35],
    [97, 0.07, 0.8, 0.02],
  ],
  chestLean: [
    [0, 1, 0],
    [13, -4, 7],
    [33, 6, 3],
    [53, 4, 0],
    [86, 1, -3],
    [108, 1, 0],
  ],
  chestYaw: [
    [0, -58],
    [17, -46],
    [39, -57],
    [84, -60],
  ],
  blinks: [13, 36, 44, 66, 91],
  arms: {
    R: relaxedArm(),
    L: arm(
      [
        [0, 0.14, -0.965, 0.07],
        [5, 0.18, -0.94, 0.03],
        [15, 0.62, -0.52, 0.06],
        [23, 0.62, 0.03, -0.2],
        [30, 0.29, 0.34, -0.47],
        [34, -0.09, 0.294, -0.49],
        [40, -0.4, 0.18, -0.335],
        [48, -0.4, 0.11, -0.35],
        [56, -0.4, 0.18, -0.335],
        [65, -0.4, 0.11, -0.35],
        [74, -0.4, 0.18, -0.335],
        [80, -0.088, 0.29, -0.495],
        [85, 0.17, 0.33, -0.468],
        [94, 0.58, 0.024, -0.2],
        [106, 0.52, -0.63, 0.1],
        [118, 0.14, -0.965, 0.07],
      ],
      [
        [0, 0.28, 0, -1],
        [20, 1, -0.72, -0.6],
        [38, 1, -0.47, 0.22],
        [78, 1, -0.47, 0.22],
        [98, 1, -0.72, -0.6],
        [119, 0.28, 0, -1],
      ],
      0.16,
    ),
  },
});
export const paid = buyer("change", {
  head: [
    [0, -42, -35, -3],
    [9, -42, -35, -3],
    [35, 43, 16, 2],
    [60, 43, 14, 2],
    [79, 36, 9, 0],
  ],
  gaze: [
    [0, -0.53, 0.78],
    [5, 0.84, -0.86],
    [39, 0.38, -0.8],
  ],
  face: [
    [0, 0.53, 0, 0.24],
    [49, 0.08, 0.73, 0],
  ],
  blinks: [19, 70],
  arms: {
    R: relaxedArm(),
    L: arm(
      [
        [0, 0.46, -0.44, 0.72],
        [33, 0.46, -0.44, 0.72],
        [53, 0.46, -0.36, 0.72],
        [60, 0.46, -0.36, 0.72],
        [79, 0.22, -0.39, 0.55],
      ],
      down,
    ),
  },
});
export const payout = seller("change", {
  head: [
    [0, -58, -35, -2],
    [18, -58, -35, 0],
    [39, -48, 10, 0],
  ],
  gaze: [
    [0, -0.47, 0.86],
    [15, -0.52, 0.79],
    [20, -0.49, -0.82],
  ],
  arms: {
    L: relaxedArm(),
    R: arm(
      [
        [0, 0.42, -0.15, 0.74],
        [32, 0.42, -0.15, 0.74],
        [51, 0.42, -0.29, 0.74],
        [58, 0.42, -0.29, 0.74],
        [75, 0.17, -0.26, 0.59],
      ],
      down,
      0.46,
    ),
  },
});
export const puzzled = uncle("linger", {
  ...eyesUp,
  head: [
    [0, -65, -35, -1],
    [33, -55, -41, 1],
    [68, -69, -32, -5],
    [94, -62, -39, -2],
  ],
  gaze: [
    [0, -0.63, 0.79],
    [21, -0.63, 0.79],
    [28, 0.48, 0.87],
    [52, 0.48, 0.87],
    [58, -0.91, 0.62],
    [90, -0.7, 0.97],
  ],
  blinks: [18, 72],
});
