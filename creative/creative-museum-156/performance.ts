import { createPerformance, type Side } from "../../src/characters/human";
import {
  aim,
  arm,
  BODY,
  enter,
  HANG,
  HIP,
  type Spot,
  stand,
  sway as swayKeys,
  type V3,
} from "../../src/style/museum";

/** The standing pose already owns frame 0, so weight keys start after it. */
const sway: typeof swayKeys = (spot, keys) =>
  swayKeys(
    spot,
    keys.filter(([f]) => f > 0),
  );

const reach = (s: Spot, side: Side, target: V3, yaw = s.yaw) =>
  aim(s.build, s.at, yaw, side, target);

// ---------------------------------------------------------------- kitchen
const mid: Spot = { build: "female", at: [0.08, 0], yaw: 0 };
/** 0-150: compares the loaf on the table with the one in the fridge. */
export const compares = stand(mid, 150, 3, {
  pelvisYaw: [[0, -18], [36, -18], [60, 20], [72, 18], [96, -18], [112, -14], [136, 24]],
  chestYaw: [[0, -42], [32, -42], [57, 44], [69, 42], [92, -44], [109, -40], [132, 50]],
  head: [[0, -86, 14, 0], [31, -86, 14, 0], [55, 98, 6, 0], [68, 98, 6, 0], [91, -88, 14, 0], [108, -86, 14, 2], [131, 104, 5, 0]],
  gaze: [[0, -0.4, -0.3], [28, -0.4, -0.3], [36, 0.4, -0.1], [70, 0.4, -0.1], [76, -0.4, -0.3], [106, -0.4, -0.3], [113, 0.4, -0.1]],
  weight: sway(mid, [[0, -0.02], [36, -0.02], [60, 0.03], [80, 0.03], [98, -0.03], [114, -0.03], [136, 0.03]]),
  face: [[0, 0.1, 0.3, 0], [84, 0.3, 0.3, 0], [126, 0.5, 0.15, 0.1]],
  arms: {
    R: arm([[0, HANG, "hang"], [76, HANG, "hang"], [94, reach(mid, "R", [-0.55, 1.12, 0.02], -44), "open"], [112, reach(mid, "R", [-0.55, 1.1, 0.02], -44), "open"], [130, HANG, "hang"]]),
    L: arm([[0, HANG, "hang"], [112, HANG, "hang"], [132, reach(mid, "L", [0.62, 1.16, -0.05], 50), "open"]]),
  },
  blinks: [34, 74, 112, 143],
});

/** 150-272: wonders which one is harder, then is sure it is the one outside. */
export const guesses = stand(mid, 122, 5, {
  pelvisYaw: [[0, 8], [60, 4], [82, -16]],
  chestYaw: [[0, 12], [58, 8], [78, -32]],
  chestLean: [[0, 2, 0], [60, 0, 0], [84, -4, 0]],
  head: [[0, 34, 4, 0], [16, 20, -10, 7], [48, 14, -8, 7], [68, -62, 10, 0], [94, -56, 10, -3], [106, -8, -2, -4]],
  gaze: [[0, 0.3, 0], [12, 0.4, 0.5], [46, 0.2, 0.5], [60, -0.5, -0.2], [94, -0.4, -0.2], [102, 0, 0]],
  weight: sway(mid, [[0, 0.03], [60, 0.02], [84, -0.03]]),
  face: [[0, 0.5, 0, 0], [16, 0.7, 0.1, 0.1], [60, 0.2, 0.3, 0], [80, 0.5, 0.8, 0.1]],
  arms: {
    R: arm([[0, HANG, "hang"], [66, HANG, "hang"], [84, reach(mid, "R", [-0.75, 1.1, -0.05], -32), "point"], [122, reach(mid, "R", [-0.75, 1.09, -0.05], -32), "point"]]),
    L: arm([[0, HANG, "hang"], [58, HANG, "hang"], [76, HIP, "hip"]]),
  },
  blinks: [10, 57, 99],
});

const cold: Spot = { build: "female", at: [0.16, -0.1], yaw: 88 };
/** 272-394: greens, meat, and so surely bread too. */
export const lists = stand(cold, 122, 7, {
  chestYaw: [[0, 92], [30, 98]],
  head: [[0, 96, 6, 0], [22, 108, -9, 0], [50, 108, -7, 0], [62, 106, 24, 0], [84, 104, 22, 0], [98, 108, 12, 3], [116, 76, 6, 5]],
  gaze: [[0, 0.1, 0], [16, 0.2, 0.3], [54, 0.2, -0.5], [90, 0.2, -0.2]],
  weight: sway(cold, [[0, 0], [30, 0.02], [70, -0.01], [100, 0.02]]),
  face: [[0, 0.3, 0.4, 0], [60, 0.4, 0.4, 0.1], [100, 0.6, 0.8, 0]],
  arms: {
    R: arm([[0, HANG, "hang"], [12, HANG, "hang"], [32, reach(cold, "R", [0.62, 1.5, -0.5], 98), "point"], [50, reach(cold, "R", [0.64, 1.48, -0.5], 98), "point"], [66, reach(cold, "R", [0.62, 1.02, -0.45], 98), "point"], [82, reach(cold, "R", [0.62, 1.02, -0.45], 98), "point"], [100, reach(cold, "R", [0.6, 1.2, -0.4], 98), "open"]]),
    L: arm([[0, HIP, "hip"]]),
  },
  blinks: [18, 56, 92],
});

const behind: Spot = { build: "female", at: [-0.76, -0.74], yaw: 0 };
const onPaper = reach(behind, "R", [-0.95, 1.07, -0.42]);
const onPlate = reach(behind, "L", [-0.55, 1.08, -0.42]);
const up = ([x, y, z]: V3, d: number): V3 => [x, y + d, z - d * 0.4];
/** 394-512: presses the table loaf (soft), then the fridge loaf (hard). */
export const presses = stand(behind, 118, 9, {
  chestLean: [[0, 6, 0], [14, 11, -2], [36, 9, 0], [50, 12, 2], [62, 3, 0], [84, 14, 3]],
  chestYaw: [[0, -6], [34, -4], [48, 8], [80, 10]],
  head: [[0, -20, 22, 0], [32, -20, 22, 0], [44, 20, 22, 0], [58, 20, 20, 0], [66, 8, 2, 4], [78, 12, 6, 3], [92, 20, 26, 0]],
  gaze: [[0, -0.3, -0.5], [30, -0.3, -0.5], [38, 0.3, -0.5], [60, 0.3, -0.3], [66, 0, 0.1], [80, 0.2, -0.3], [90, 0.3, -0.5]],
  face: [[0, 0.1, 0.5, 0], [44, 0.1, 0.4, 0], [60, 0.9, 0, 0.35], [90, 0.8, -0.1, 0.15]],
  arms: {
    R: arm([[0, up(onPaper, 0.12), "level"], [12, onPaper, "level"], [28, onPaper, "level"], [44, up(onPaper, 0.1), "rest"], [118, up(onPaper, 0.08), "rest"]]),
    L: arm([[0, up(onPlate, 0.16), "rest"], [30, up(onPlate, 0.16), "level"], [44, onPlate, "level"], [56, onPlate, "level"], [70, up(onPlate, 0.2), "level"], [86, up(onPlate, 0.14), "level"], [96, onPlate, "level"], [118, onPlate, "level"]]),
  },
  blinks: [6, 40, 63, 88],
});

/** 1474-1586: what does the fridge do? She feels the cold air. */
export const feelsCold = stand(cold, 112, 11, {
  chestYaw: [[0, 84], [54, 96]],
  chestLean: [[0, 0, 0], [70, 7, 0]],
  head: [[0, 66, 2, 6], [30, 70, 0, 7], [50, 104, 10, 0], [80, 106, 15, 0]],
  gaze: [[0, 0.2, 0.2], [44, 0.3, -0.2]],
  weight: sway(cold, [[0, 0], [60, 0.02]]),
  face: [[0, 0.5, 0, 0], [60, 0.3, 0.1, 0.1], [90, 0.8, 0, 0.2]],
  arms: {
    R: arm([[0, HANG, "hang"], [44, HANG, "hang"], [66, reach(cold, "R", [0.58, 1.24, -0.42], 96), "level"], [112, reach(cold, "R", [0.6, 1.27, -0.42], 96), "level"]]),
    L: arm([[0, HIP, "hip"]]),
  },
  blinks: [26, 47, 88],
});

/** 1586-1698: the fridge pile races, the table pile dawdles. */
export const measures = stand(mid, 112, 13, {
  pelvisYaw: [[0, 24], [56, 22], [76, -18]],
  chestYaw: [[0, 50], [52, 48], [72, -44]],
  head: [[0, 104, 6, 0], [48, 102, 6, 0], [66, -88, 14, 0], [88, -86, 14, 0], [104, -24, 0, 5]],
  gaze: [[0, 0.4, -0.1], [46, 0.4, -0.1], [54, -0.4, -0.3], [90, -0.4, -0.3], [100, 0, 0]],
  weight: sway(mid, [[0, 0.03], [54, 0.03], [76, -0.03]]),
  face: [[0, 0.4, 0, 0.1], [30, 0.9, 0.1, 0.3], [80, 0.7, 0.1, 0.1], [106, 0.6, 0.3, 0]],
  arms: {
    L: arm([[0, HANG, "hang"], [8, HANG, "hang"], [26, reach(mid, "L", [0.62, 1.16, -0.05], 50), "open"], [48, reach(mid, "L", [0.62, 1.16, -0.05], 50), "open"], [68, HANG, "hang"]]),
    R: arm([[0, HANG, "hang"], [56, HANG, "hang"], [76, reach(mid, "R", [-0.55, 1.12, 0.02], -44), "open"], [112, reach(mid, "R", [-0.55, 1.1, 0.02], -44), "open"]]),
  },
  blinks: [20, 58, 97],
});

const near: Spot = { build: "female", at: [0.12, -0.08], yaw: 34 };
/** 1698-1806: thought she was keeping it; she was hurrying it along. */
export const realises = stand(near, 108, 15, {
  chestLean: [[0, 0, 0], [40, 0, 0], [62, 4, 2]],
  head: [[0, 30, 0, 0], [36, 28, 2, -3], [54, 88, 12, 0], [78, 88, 13, 2], [96, 40, 6, 7]],
  gaze: [[0, 0, 0.1], [44, 0.1, 0], [50, 0.5, -0.2], [84, 0.4, -0.2], [92, 0, -0.1]],
  face: [[0, 0.3, 0.4, 0], [40, 0.3, 0.4, 0], [58, 0.9, -0.1, 0.3], [96, 0.5, 0.3, 0.05]],
  arms: {
    R: arm([[0, HANG, "hang"], [4, HANG, "hang"], [24, [-0.32, -0.32, 0.42], "heart"], [108, [-0.32, -0.33, 0.42], "heart"]]),
    L: arm([[0, HANG, "hang"]]),
  },
  blinks: [14, 48, 90],
});

const home = enter({ build: "female", from: [-1.5, 0.14], to: [0.06, 0.06], start: -8 });
/** 2522-2648: walks to the fridge, stops, looks back at the loaf. */
export const returns = createPerformance(home.yaw, {
  duration: 126,
  proportions: BODY.female,
  steps: home.steps,
  weight: home.weight,
  seed: 17,
  arms: { L: arm([[0, HANG, "hang"]], home.swing), R: arm([[0, HANG, "hang"]], home.swing, 0.9) },
  chestYaw: [[0, home.yaw], [home.end - 6, home.yaw], [home.end + 12, 60]],
  head: [[0, home.yaw, 2, 0], [home.end - 8, home.yaw, 2, 0], [home.end + 8, 2, 10, 0], [Math.max(98, home.end + 12), 0, 10, 2], [116, 98, 0, 0]],
  gaze: [[0, 0, 0], [home.end - 12, 0, 0], [home.end - 4, -0.8, -0.3], [100, -0.8, -0.3], [107, 0.4, 0.1]],
  face: [[0, 0, 0.3, 0], [home.end + 8, 0.3, 0.5, 0]],
  blinks: [30, home.end - 5, 104],
});

/** 2648-2726: searches the shelves one by one; holds on the last frames. */
export const searches = stand(cold, 78, 19, {
  chestYaw: [[0, 92], [16, 100]],
  chestLean: [[0, 0, 0], [16, -3, 0], [40, 1, 0]],
  head: [[0, 100, 2, 0], [14, 110, -13, 0], [28, 108, -12, 0], [40, 108, 8, 0], [54, 108, 8, 4], [66, 106, 20, 5]],
  gaze: [[0, 0.2, 0.1], [10, 0.2, 0.5], [30, 0.2, -0.1], [58, 0.2, -0.5]],
  face: [[0, 0.4, 0.3, 0], [20, 0.7, 0.2, 0.1], [62, 0.4, 0.7, 0]],
  arms: {
    R: arm([[0, HANG, "hang"], [2, HANG, "hang"], [20, reach(cold, "R", [0.62, 1.52, -0.5], 100), "point"], [30, reach(cold, "R", [0.62, 1.5, -0.5], 100), "point"], [44, reach(cold, "R", [0.62, 1.24, -0.45], 100), "point"], [54, reach(cold, "R", [0.62, 1.24, -0.45], 100), "point"], [68, reach(cold, "R", [0.62, 1.02, -0.45], 100), "point"]]),
    L: arm([[0, HANG, "hang"], [10, HANG, "hang"], [28, HIP, "hip"]]),
  },
  blinks: [8, 35, 60],
});

// ---------------------------------------------------------------- bakery
const guest: Spot = { build: "female", at: [-0.62, 0.06], yaw: 62 };
const baker: Spot = { build: "male", at: [0.44, -0.16], yaw: -12 };
const regular: Spot = { build: "male", at: [-0.1, -0.72], yaw: 125 };
const listener: Spot = { build: "male", at: [-0.1, -0.66], yaw: 16 };
const TOTE: V3 = [-0.02, -0.4, 0.6];

const shop = enter({ build: "female", from: [-1.7, 0.1], to: [-0.68, 0.06], start: -6 });
export const BAG: V3 = [-0.12, -0.5, 0.5];
/** 512-636: carries both loaves in and greets bác Tư. */
export const carries = createPerformance(shop.yaw, {
  duration: 124,
  proportions: BODY.female,
  steps: shop.steps,
  weight: shop.weight,
  seed: 21,
  arms: {
    R: arm([[0, BAG, "egg"]]),
    L: arm([[0, HANG, "hang"], [84, HANG, "hang"], [102, [0.12, -0.42, 0.62], "open"]], shop.swing, 0.8),
  },
  head: [[0, shop.yaw, 4, 0], [40, shop.yaw, 0, 0], [92, 88, -3, 0], [104, 88, 3, 0], [114, 88, -3, 3]],
  face: [[0, 0.3, 0.1, 0], [96, 0.6, 0.5, 0.2]],
  blinks: [22, 70, 109],
});
/** 512-636: bác Tư tidies the cloths, then sees her. */
export const greeted = stand(baker, 124, 23, {
  chestYaw: [[0, 10], [58, 8], [78, -22]],
  chestLean: [[0, 8, 0], [56, 8, 0], [76, 1, 0]],
  head: [[0, 24, 24, 0], [48, 20, 24, 0], [64, -58, 2, 0], [100, -60, 2, 0], [110, -60, 10, 0], [120, -60, 2, 0]],
  gaze: [[0, 0.2, -0.5], [46, 0.2, -0.5], [54, -0.5, 0]],
  face: [[0, 0, 0.1, 0], [70, 0.5, 0.8, 0.1]],
  arms: {
    L: arm([[0, reach(baker, "L", [0.72, 1.16, 0.12], 10), "level"], [24, reach(baker, "L", [0.66, 1.16, 0.14], 10), "level"], [50, reach(baker, "L", [0.72, 1.16, 0.12], 10), "level"], [78, HANG, "hang"]]),
    R: arm([[0, reach(baker, "R", [0.42, 1.14, 0.16], 10), "level"], [30, reach(baker, "R", [0.48, 1.14, 0.16], 10), "level"], [60, reach(baker, "R", [0.42, 1.14, 0.16], 10), "level"], [84, reach(baker, "R", [0.14, 1.2, 0.14], -22), "open"]]),
  },
  blinks: [30, 57, 98],
});
/** 512-636: the regular studies the shelves, then hears the visitor. */
export const browses = stand(regular, 124, 25, {
  head: [[0, 150, -10, 0], [36, 150, -10, 0], [54, 160, 6, 0], [92, 156, 6, 0], [112, 60, 0, 0]],
  chestYaw: [[0, 135], [94, 135], [116, 98]],
  arms: { R: arm([[0, TOTE, "cup"]]), L: arm([[0, HANG, "hang"]]) },
  blinks: [96],
});

/** 636-780: looks closely, laughs softly, explains with stacked palms. */
export const explains = stand(baker, 144, 27, {
  chestYaw: [[0, -14], [40, -16], [52, -26]],
  chestLean: [[0, 6, 0], [14, 15, 0], [32, 14, 0], [48, 0, 0]],
  head: [[0, -30, 20, 0], [12, -26, 28, 0], [30, -34, 24, 3], [46, -64, 2, 0], [60, -58, 2, 4], [72, -64, 2, -3], [86, -62, 5, 0], [126, -62, 1, 0], [136, -62, 8, 0]],
  gaze: [[0, -0.2, -0.5], [34, -0.2, -0.5], [42, -0.4, 0], [84, -0.2, -0.4], [112, -0.4, 0]],
  face: [[0, 0.2, 0, 0], [16, 0.4, 0.2, 0], [30, 0.4, 0.9, 0.15], [76, 0.5, 0.7, 0.2], [120, 0.6, 0.8, 0.05]],
  arms: {
    R: arm([[0, reach(baker, "R", [0.1, 1.14, 0.1], -16), "rest"], [36, reach(baker, "R", [0.12, 1.14, 0.12], -16), "rest"], [56, reach(baker, "R", [0.04, 1.24, 0.12], -26), "open"], [74, reach(baker, "R", [0.06, 1.2, 0.12], -26), "open"], [92, [0, -0.38, 0.66], "level"], [106, [0, -0.28, 0.68], "level"], [120, [0, -0.18, 0.7], "level"], [144, [0, -0.2, 0.68], "level"]]),
    L: arm([[0, reach(baker, "L", [0.62, 1.14, 0.1], -16), "rest"], [62, reach(baker, "L", [0.6, 1.14, 0.1], -16), "rest"], [84, [-0.02, -0.5, 0.62], "open"], [144, [-0.02, -0.5, 0.62], "open"]]),
  },
  blinks: [9, 44, 88, 130],
});
/** 636-780: worried, then puzzled by the answer. */
export const asks = stand(guest, 144, 29, {
  head: [[0, 78, 14, 0], [22, 78, 14, 0], [36, 84, -2, 0], [84, 84, 0, 0], [104, 76, 20, 6], [128, 82, 0, 7]],
  gaze: [[0, 0.2, -0.4], [26, 0.3, 0], [90, 0.2, -0.5], [120, 0.3, 0]],
  chestLean: [[0, 5, 0], [40, 0, 0], [96, 7, 0], [124, 2, 0]],
  weight: sway(guest, [[0, 0.01], [50, -0.02], [100, 0.03]]),
  face: [[0, 0.6, -0.1, 0], [56, 0.4, 0.3, 0], [92, 0.9, 0, 0.25], [130, 0.8, 0.1, 0.05]],
  arms: {
    R: arm([[0, reach(guest, "R", [-0.36, 1.14, 0.3]), "open"], [20, reach(guest, "R", [-0.36, 1.14, 0.3]), "open"], [42, HANG, "hang"]]),
    L: arm([[0, HANG, "hang"], [92, HANG, "hang"], [114, [-0.2, -0.36, 0.5], "heart"]]),
  },
  blinks: [31, 82, 122],
});
/** 636-780: turns round, curious. */
export const overhears = stand(listener, 144, 31, {
  head: [[0, 72, 0, 0], [24, 70, 0, 0], [40, -28, 10, 0], [66, -26, 10, 0], [84, 48, 6, 0], [118, 44, 8, 5]],
  gaze: [[0, 0.3, 0], [30, -0.4, -0.2], [74, 0.4, 0]],
  chestYaw: [[0, 36], [30, 34], [50, 4], [90, 20]],
  face: [[0, 0.1, 0, 0], [44, 0.7, 0.2, 0], [100, 0.7, 0.4, 0.1]],
  arms: { R: arm([[0, TOTE, "cup"]]), L: arm([[0, HANG, "hang"]]) },
  blinks: [28, 78, 110],
});

const bakerR: Spot = { ...baker, yaw: 14 };
/** 780-914: points to the hot tray, then down to the cloths. */
export const pointsTray = stand(bakerR, 134, 33, {
  chestYaw: [[0, 0], [12, 28], [64, 26], [84, 8]],
  head: [[0, -40, 2, 0], [10, 58, 18, 0], [40, 56, 18, 0], [56, -36, 2, 0], [78, -36, 3, 0], [92, 26, 24, 0], [114, 20, 22, 0], [126, -44, 3, 3]],
  gaze: [[0, 0.4, -0.2], [36, 0.3, -0.4], [48, -0.4, 0], [84, 0.2, -0.5], [120, -0.4, 0]],
  face: [[0, 0.4, 0.6, 0.1], [60, 0.6, 0.6, 0.2], [120, 0.5, 0.8, 0]],
  arms: {
    L: arm([[0, [0.05, -0.6, 0.5], "rest"], [16, reach(bakerR, "L", [0.96, 1.22, 0.2], 28), "point"], [62, reach(bakerR, "L", [0.96, 1.21, 0.2], 28), "point"], [88, reach(bakerR, "L", [0.72, 1.24, 0.16], 8), "open"], [134, reach(bakerR, "L", [0.72, 1.23, 0.16], 8), "open"]]),
    R: arm([[0, HIP, "hip"]]),
  },
  blinks: [6, 47, 85, 122],
});
/** 780-914: follows his hand. */
export const follows = stand(guest, 134, 35, {
  head: [[0, 84, 0, 0], [16, 84, 0, 0], [30, 80, 10, 0], [66, 82, 8, 0], [76, 84, -2, 0], [96, 84, -2, 0], [110, 78, 14, 4]],
  gaze: [[0, 0.3, 0], [22, 0.4, -0.3], [66, 0.3, 0.1], [100, 0.3, -0.4]],
  chestLean: [[0, 0, 0], [34, 7, 0], [70, 2, 0], [114, 6, 0]],
  weight: sway(guest, [[0, 0], [34, 0.03], [80, -0.01], [114, 0.03]]),
  face: [[0, 0.5, 0.1, 0], [32, 0.7, 0.6, 0.1]],
  arms: { R: arm([[0, HANG, "hang"]]), L: arm([[0, [-0.2, -0.36, 0.5], "heart"], [20, [-0.2, -0.36, 0.5], "heart"], [44, HANG, "hang"]]) },
  blinks: [19, 72, 104],
});
/** 780-914: listens from the back. */
export const listens = stand(listener, 134, 37, {
  head: [[0, 46, 6, 0], [24, 46, 6, 0], [42, 68, 12, 0], [96, 66, 12, 4]],
  face: [[0, 0.4, 0.3, 0], [48, 0.6, 0.6, 0]],
  arms: { R: arm([[0, TOTE, "cup"]]), L: arm([[0, HANG, "hang"]]) },
  blinks: [36, 90],
});

/** 1012-1112: throws both hands up like shaking out towels. */
export const tosses = stand(baker, 100, 39, {
  chestLean: [[0, 7, 0], [26, 9, 0], [44, -3, 0], [70, 0, 0]],
  chestYaw: [[0, 8], [40, -6]],
  head: [[0, 24, 22, 0], [22, 22, 22, 0], [40, -40, -3, 0], [64, -50, 0, 4], [86, 14, 18, 0]],
  gaze: [[0, 0.2, -0.5], [30, -0.4, 0], [78, 0.2, -0.4]],
  face: [[0, 0.3, 0.5, 0.1], [40, 0.8, 0.9, 0.35], [80, 0.4, 0.8, 0]],
  arms: {
    L: arm([[0, [0.1, -0.44, 0.6], "level"], [26, [0.02, -0.52, 0.58], "level"], [44, [0.42, -0.08, 0.6], "wave"], [60, [0.5, -0.16, 0.56], "wave"], [84, [0.3, -0.4, 0.62], "open"]]),
    R: arm([[0, [0.1, -0.44, 0.6], "level"], [28, [0.02, -0.52, 0.58], "level"], [47, [0.4, -0.1, 0.6], "wave"], [62, [0.48, -0.18, 0.56], "wave"], [90, [0.26, -0.44, 0.6], "open"]]),
  },
  blinks: [34, 82],
});
/** 1012-1112: delighted by the fluffy heap. */
export const delights = stand(guest, 100, 41, {
  head: [[0, 80, 14, 0], [36, 80, 12, 0], [52, 84, -4, 0], [76, 80, 12, 5]],
  gaze: [[0, 0.3, -0.4], [44, 0.3, 0.1], [70, 0.3, -0.4]],
  chestLean: [[0, 6, 0], [50, -2, 0], [78, 5, 0]],
  face: [[0, 0.5, 0.3, 0], [54, 0.8, 0.9, 0.3], [90, 0.5, 0.9, 0.05]],
  arms: { R: arm([[0, HANG, "hang"], [46, HANG, "hang"], [66, [-0.28, -0.4, 0.5], "heart"]]), L: arm([[0, HANG, "hang"]]) },
  blinks: [42, 72],
});

/** 1112-1284: watches the cloths fold themselves, counts them down. */
export const watchesFold = stand(bakerR, 172, 43, {
  chestLean: [[0, 4, 0], [40, 9, 0], [120, 6, 0], [150, 2, 0]],
  chestYaw: [[0, 8], [40, 14]],
  head: [[0, 24, 18, 0], [30, 28, 24, 0], [80, 28, 25, 3], [96, -30, 3, 0], [116, -30, 3, 0], [132, 28, 24, 0]],
  gaze: [[0, 0.2, -0.4], [84, 0.2, -0.5], [92, -0.3, 0], [126, 0.2, -0.5]],
  face: [[0, 0.3, 0.6, 0], [60, 0.6, 0.3, 0.1], [140, 0.5, 0.6, 0]],
  arms: {
    L: arm([[0, reach(bakerR, "L", [0.74, 1.36, 0.14]), "level"], [30, reach(bakerR, "L", [0.72, 1.4, 0.14]), "level"], [120, reach(bakerR, "L", [0.72, 1.26, 0.14]), "level"], [146, reach(bakerR, "L", [0.8, 1.2, 0.14]), "point"], [172, reach(bakerR, "L", [0.8, 1.2, 0.14]), "point"]]),
    R: arm([[0, reach(bakerR, "R", [0.3, 1.14, 0.08]), "rest"]]),
  },
  blinks: [28, 90, 128, 160],
});

/** 1284-1398: from the stack to the hard loaf. */
export const connects = stand(baker, 114, 45, {
  chestYaw: [[0, 6], [20, -14]],
  chestLean: [[0, 3, 0], [22, 8, 0], [60, 2, 0]],
  head: [[0, 28, 20, 0], [16, -20, 26, 0], [44, -22, 26, 0], [60, -60, 2, 0], [80, -56, 2, 5], [96, -62, 2, -3]],
  gaze: [[0, 0.2, -0.5], [10, -0.2, -0.5], [54, -0.4, 0]],
  face: [[0, 0.3, 0.4, 0], [30, 0.5, 0.2, 0.15], [66, 0.6, 0.6, 0.15]],
  arms: {
    R: arm([[0, reach(baker, "R", [0.34, 1.2, 0.14], 6), "rest"], [22, reach(baker, "R", [0.26, 1.2, 0.16], -14), "point"], [50, reach(baker, "R", [0.26, 1.19, 0.16], -14), "point"], [72, [0.2, -0.36, 0.62], "open"], [114, [0.2, -0.38, 0.62], "open"]]),
    L: arm([[0, reach(baker, "L", [0.7, 1.24, 0.14], 6), "open"], [24, reach(baker, "L", [0.72, 1.14, 0.14], -14), "rest"]]),
  },
  blinks: [12, 56, 94],
});
/** 1284-1398: it falls into place for her. */
export const understands = stand(guest, 114, 47, {
  head: [[0, 80, 12, 0], [30, 74, 20, 0], [58, 74, 20, 0], [74, 84, -2, 0], [88, 84, 8, 0], [98, 84, -2, 0], [108, 84, 6, 0]],
  gaze: [[0, 0.3, -0.3], [24, 0.2, -0.5], [66, 0.3, 0]],
  chestLean: [[0, 2, 0], [34, 9, 0], [76, 1, 0]],
  weight: sway(guest, [[0, 0], [34, 0.03], [80, -0.01]]),
  face: [[0, 0.5, 0.2, 0], [36, 0.8, 0, 0.2], [80, 0.8, 0.8, 0.15]],
  arms: { R: arm([[0, HANG, "hang"]]), L: arm([[0, HANG, "hang"], [66, HANG, "hang"], [86, [-0.1, -0.4, 0.6], "open"]]) },
  blinks: [20, 70, 101],
});

const byFreezer: Spot = { build: "male", at: [1.42, -0.2], yaw: 4 };
const asking: Spot = { build: "female", at: [0.92, 0.76], yaw: 80 };
/** 1806-1925: asks how to keep it longer. */
export const wants = stand(asking, 119, 49, {
  head: [[0, 98, 0, 0], [30, 98, -2, 5], [58, 98, 0, 5], [80, 102, 0, 0], [100, 102, 4, 0]],
  gaze: [[0, 0.3, 0], [72, 0.5, 0.1]],
  chestLean: [[0, 0, 0], [28, 5, 0], [64, 1, 0], [96, 5, 0]],
  weight: sway(asking, [[0, 0], [28, 0.02], [70, -0.02], [100, 0.02]]),
  face: [[0, 0.5, 0.2, 0.1], [26, 0.8, 0.3, 0.3], [62, 0.6, 0.2, 0], [92, 0.8, 0.5, 0.15]],
  arms: {
    R: arm([[0, HANG, "hang"], [4, HANG, "hang"], [24, [0.1, -0.4, 0.42], "open"], [58, [0.12, -0.42, 0.42], "open"], [80, HANG, "hang"]]),
    L: arm([[0, HANG, "hang"], [8, HANG, "hang"], [28, [0.16, -0.42, 0.4], "open"], [62, [0.16, -0.44, 0.4], "open"], [86, HANG, "hang"]]),
  },
  blinks: [20, 66, 104],
});
/** 1806-1925: nods, turns and points at the freezer. */
export const showsFreezer = stand(byFreezer, 119, 51, {
  chestYaw: [[0, -22], [54, -20], [72, 34]],
  pelvisYaw: [[0, -6], [58, -6], [78, 20]],
  head: [[0, -62, 3, 0], [36, -62, 3, 0], [44, -62, 11, 0], [52, -60, 2, 0], [66, 78, 2, 0], [94, 78, 2, 0], [110, -34, 2, 0]],
  gaze: [[0, -0.4, 0], [50, -0.4, 0], [57, 0.5, 0], [96, 0.5, 0], [103, -0.4, 0]],
  weight: sway(byFreezer, [[0, -0.02], [56, -0.02], [78, 0.03]]),
  face: [[0, 0.4, 0.4, 0], [48, 0.5, 0.7, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [56, HANG, "hang"], [76, reach(byFreezer, "L", [2.1, 1.42, -0.1], 34), "point"], [119, reach(byFreezer, "L", [2.1, 1.41, -0.1], 34), "point"]]),
    R: arm([[0, HIP, "hip"]]),
  },
  blinks: [24, 55, 100],
});

/** 2028-2194: today's loaf in paper; the rest sliced, wrapped, frozen. */
export const advises = stand(baker, 166, 53, {
  pelvisYaw: [[0, -14], [70, -12], [92, 4], [136, 6], [152, 12]],
  chestYaw: [[0, -20], [66, -16], [86, 18], [134, 20], [148, 30]],
  chestLean: [[0, 3, 0], [14, 7, 0], [60, 2, 0], [92, 7, 0], [136, 0, 0]],
  head: [[0, -40, 14, 0], [12, -30, 24, 0], [34, -32, 22, 0], [48, -62, 2, 0], [68, -60, 3, 4], [86, 36, 24, 0], [108, 34, 24, 0], [120, -36, 3, 0], [134, -36, 2, 0], [148, 82, 0, 0]],
  gaze: [[0, -0.2, -0.4], [40, -0.4, 0], [76, 0.3, -0.5], [114, -0.4, 0], [140, 0.5, 0]],
  face: [[0, 0.3, 0.5, 0.1], [60, 0.4, 0.7, 0.1], [90, 0.5, 0.4, 0.2], [150, 0.5, 0.8, 0]],
  arms: {
    R: arm([[0, reach(baker, "R", [0.14, 1.24, 0.1], -20), "open"], [14, reach(baker, "R", [0.06, 1.22, 0.14], -20), "open"], [60, reach(baker, "R", [0.06, 1.21, 0.14], -20), "open"], [86, reach(baker, "R", [0.2, 1.12, 0.16], 18), "rest"]]),
    L: arm([[0, HANG, "hang"], [70, HANG, "hang"], [92, reach(baker, "L", [0.84, 1.26, 0.16], 18), "level"], [126, reach(baker, "L", [0.84, 1.25, 0.16], 18), "level"], [148, reach(baker, "L", [1.25, 1.36, -0.05], 30), "point"], [166, reach(baker, "L", [1.25, 1.36, -0.05], 30), "point"]]),
  },
  blinks: [9, 44, 80, 116, 142],
});
/** 2028-2194: takes the advice in. */
export const learns = stand(guest, 166, 55, {
  head: [[0, 78, 14, 0], [44, 78, 14, 0], [60, 84, 0, 0], [70, 84, 9, 0], [80, 84, 0, 0], [104, 80, 12, 3], [130, 84, 0, 0], [158, 86, -3, 0]],
  gaze: [[0, 0.2, -0.4], [52, 0.3, 0], [94, 0.4, -0.3], [124, 0.3, 0]],
  chestLean: [[0, 5, 0], [58, 0, 0], [106, 6, 0], [140, 0, 0]],
  weight: sway(guest, [[0, 0.02], [60, -0.02], [110, 0.03]]),
  face: [[0, 0.4, 0.4, 0], [70, 0.4, 0.8, 0], [140, 0.7, 0.7, 0.15]],
  arms: { R: arm([[0, HANG, "hang"]]), L: arm([[0, HANG, "hang"], [96, HANG, "hang"], [118, [-0.2, -0.36, 0.5], "heart"]]) },
  blinks: [50, 100, 136],
});

const sprinkle: Spot = { ...baker, yaw: -8 };
const dip = reach(sprinkle, "R", [0.04, 1.2, 0.2]);
const over = reach(sprinkle, "R", [0.27, 1.27, 0.22]);
/** 2194-2282: dips his fingers and sprinkles the stale loaf. */
export const sprinkles = stand(sprinkle, 88, 57, {
  chestLean: [[0, 3, 0], [30, 9, 0], [60, 5, 0]],
  head: [[0, -50, 2, 0], [12, -18, 24, 0], [30, -30, 25, 0], [48, -16, 22, 0], [84, -14, 20, 3]],
  gaze: [[0, -0.3, 0], [8, -0.1, -0.5]],
  face: [[0, 0.5, 0.5, 0.15], [40, 0.2, 0.5, 0], [70, 0.4, 0.8, 0]],
  arms: {
    R: arm([[0, up(dip, 0.12), "rest"], [24, dip, "rest"], [36, dip, "rest"], [52, over, "level"], [58, up(over, 0.09), "level"], [64, over, "level"], [70, up(over, 0.09), "level"], [76, over, "level"], [84, up(over, 0.07), "level"]]),
    L: arm([[0, reach(sprinkle, "L", [0.68, 1.14, 0.08]), "rest"]]),
  },
  blinks: [10, 44, 79],
});

/** 2392-2522: eat it while it is warm. */
export const warns = stand(baker, 130, 59, {
  chestYaw: [[0, -14], [44, -20]],
  chestLean: [[0, 5, 0], [40, 0, 0], [92, 5, 0]],
  head: [[0, -28, 22, 0], [30, -32, 20, 0], [44, -62, 0, 0], [60, -62, 9, 0], [70, -62, 0, 0], [92, 26, 20, 0], [118, -50, 2, 4]],
  gaze: [[0, -0.2, -0.5], [38, -0.4, 0], [84, 0.2, -0.5], [112, -0.4, 0]],
  face: [[0, 0.3, 0.8, 0.1], [50, 0.8, 0.5, 0.25], [90, 0.4, 0.3, 0.1], [120, 0.5, 0.8, 0]],
  arms: {
    R: arm([[0, reach(baker, "R", [0.16, 1.24, 0.12], -14), "open"], [32, reach(baker, "R", [0.16, 1.24, 0.12], -14), "open"], [50, [0.14, -0.2, 0.66], "point"], [60, [0.14, -0.3, 0.68], "point"], [68, [0.14, -0.2, 0.66], "point"], [94, reach(baker, "R", [0.24, 1.14, 0.08], -20), "rest"]]),
    L: arm([[0, HIP, "hip"], [70, HIP, "hip"], [84, [0.4, -0.62, 0.36], "rest"], [100, reach(baker, "L", [0.82, 1.2, 0.18], -20), "rest"], [130, reach(baker, "L", [0.82, 1.19, 0.18], -20), "rest"]]),
  },
  blinks: [38, 87, 110],
});
/** 2392-2522: bends to the steaming loaf. */
export const smells = stand(guest, 130, 61, {
  chestLean: [[0, 4, 0], [22, 17, 0], [50, 16, 0], [68, 2, 0]],
  crouch: [[0, 0], [22, -0.03], [50, -0.03], [68, 0]],
  head: [[0, 76, 12, 0], [22, 74, 22, 0], [50, 74, 22, 0], [66, 84, -2, 0], [100, 78, 10, 5]],
  gaze: [[0, 0.2, -0.4], [56, 0.3, 0], [92, 0.3, -0.4]],
  weight: sway(guest, [[0, 0], [22, 0.03], [64, -0.01]]),
  face: [[0, 0.5, 0.6, 0], [26, 0.3, 1, 0], [72, 0.8, 0.4, 0.2], [104, 0.6, 0.6, 0]],
  arms: { R: arm([[0, HANG, "hang"]]), L: arm([[0, HANG, "hang"], [66, HANG, "hang"], [88, [-0.2, -0.36, 0.5], "heart"]]) },
  blinks: [28, 60, 96],
});
/** 2392-2522: the regular nods along. */
export const nods = stand(listener, 130, 63, {
  head: [[0, 30, 14, 0], [28, 30, 14, 0], [40, 46, 2, 0], [58, 46, 13, 0], [68, 46, 2, 0], [78, 46, 12, 0], [88, 46, 2, 0], [108, 20, 12, 4]],
  gaze: [[0, 0.2, -0.4], [36, 0.4, 0], [100, 0.2, -0.4]],
  face: [[0, 0.5, 0.5, 0], [50, 0.4, 0.9, 0]],
  arms: { R: arm([[0, TOTE, "cup"]]), L: arm([[0, HANG, "hang"]]) },
  blinks: [34, 72, 104],
});
