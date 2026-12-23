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
  sway,
  type V3,
} from "../../src/style/museum";

const reachOf =
  (s: Spot) =>
  (side: Side, t: V3, max?: number): V3 =>
    aim(s.build, s.at, s.yaw, side, t, max);
/** Weight keys must start after frame 0, where the engine sets its own. */
const shift = (s: Spot, keys: readonly (readonly [number, number])[]) =>
  sway(s, keys.map(([f, d]) => [Math.max(8, f), d] as const));
const relaxed = [[0, HANG, "hang"]] as const;
const hip = [[0, HIP, "hip"]] as const;
/** Hand over the heart, and a forward way-point that keeps elbows open. */
const HEART: V3 = [-0.28, -0.35, 0.4];
const VIA: V3 = [0.24, -0.55, 0.55];

/* ---------- Shot 1, frames 0-130: the queue before the empty wall ---------- */
const s1P: Spot = { build: "male", at: [-0.86, -0.3], yaw: 118 };
const r1P = reachOf(s1P);
/** Painter: finds the hooks and points them out on "xếp hàng dài". */
export const s1Painter = stand(s1P, 130, 3, {
  weight: shift(s1P, [[10, 0], [60, 0.025], [120, 0]]),
  chestYaw: [[0, 112], [40, 124]],
  head: [[0, 112, -4, 0], [26, 128, -14, 0], [84, 118, -10, 2], [112, 128, -14, 0]],
  gaze: [[0, 0, 0.2], [80, -0.3, 0], [110, 0, 0.3]],
  face: [[0, 0.3, 0.1, 0], [30, 0.7, 0.2, 0.2], [70, 0.4, 0.2, 0]],
  arms: {
    L: arm([[8, HANG, "hang"], [21, VIA, "point"], [36, r1P("L", [-0.2, 1.86, -0.9]), "point"], [82, r1P("L", [-0.2, 1.83, -0.9]), "point"], [97, VIA, "point"], [112, HANG, "hang"]]),
    R: arm(relaxed),
  },
});
const s1L: Spot = { build: "female", at: [-0.12, -0.35], yaw: 168 };
/** Lady: still, face lifted, tips her head on "bức tường trống". */
export const s1Lady = stand(s1L, 130, 8, {
  weight: shift(s1L, [[8, -0.02], [70, 0.025], [125, 0.01]]),
  head: [[0, 160, -12, 0], [50, 140, -14, 0], [84, 172, -15, 6]],
  chestYaw: [[0, 168], [60, 160]],
});
const s1G: Spot = { build: "male", at: [0.52, 0], yaw: -22 };
const r1G = reachOf(s1G);
/** Guest: compares the newspaper with the wall. */
export const s1Guest = stand(s1G, 130, 12, {
  weight: shift(s1G, [[8, 0.02], [66, -0.02], [120, 0.01]]),
  chestLean: [[0, 5, 0]],
  head: [[0, -20, 24, 0], [70, -24, 22, 0], [90, -70, -4, 0], [122, -66, -8, 0]],
  gaze: [[0, 0, -0.5], [66, 0, -0.5], [82, -0.6, 0.3]],
  face: [[0, 0.1, 0, 0], [92, 0.8, 0.1, 0.2]],
  arms: {
    L: arm([[0, r1G("L", [0.6, 1.1, 0.3]), "grip"]]),
    R: arm([[0, r1G("R", [0.34, 1.1, 0.3]), "grip"]]),
  },
});
const s1B: Spot = { build: "male", at: [1.16, -0.85], yaw: -14 };
/** Guard: at the edge of the wall, watching the queue. */
export const s1Guard = stand(s1B, 130, 17, {
  weight: shift(s1B, [[8, 0], [90, -0.02]]),
  head: [[0, -34, 2, 0], [52, -52, 0, 0], [96, -8, 6, -2]],
  gaze: [[0, -0.4, 0], [46, -0.6, 0], [88, 0.2, -0.2]],
  face: [[0, 0, 0.1, 0], [96, 0.5, 0, 0]],
});

/* ---------- Shot 2, frames 130-258: the last round of the evening before ---------- */
const w2 = enter({ build: "male", from: [-1.75, -0.35], to: [0.2, -0.35], start: -10 });
/** Guard: strolls past the portrait, stops, gives it a nod. */
export const s2Guard = createPerformance(w2.yaw, {
  duration: 128, proportions: BODY.male, steps: w2.steps, weight: w2.weight, seed: 21,
  arms: { L: arm(relaxed, w2.swing), R: arm(relaxed, w2.swing, 0.9) },
  pelvisYaw: [[0, 90], [w2.end, 90], [w2.end + 26, 104]],
  chestYaw: [[0, 90], [w2.end - 4, 90], [w2.end + 20, 124]],
  head: [[0, 90, 0, 0], [22, 90, 0, 0], [46, 112, -6, 0], [w2.end + 14, 162, -12, 0], [w2.end + 30, 170, -10, 0], [w2.end + 40, 174, 0, 0]],
  face: [[0, 0, 0.2, 0]],
});

/* ---------- Shot 3, frames 258-380: Monday, Peruggia comes in ---------- */
const w3 = enter({ build: "male", from: [-1.75, -0.4], to: [-0.38, -0.4], start: -6 });
/** Peruggia: stops, checks both sides, then the frame ("từng làm việc ở đây"). */
export const s3Peruggia = createPerformance(w3.yaw, {
  duration: 122, proportions: BODY.male, steps: w3.steps, weight: w3.weight, seed: 31,
  arms: {
    L: arm([[0, HANG, "hang"], [98, HANG, "hang"], [118, aim("male", [-0.38, -0.4], 122, "L", [-0.12, 1.5, -1]), "steady"]], w3.swing),
    R: arm(relaxed, w3.swing, 0.9),
  },
  pelvisYaw: [[0, 90], [w3.end + 22, 90], [w3.end + 44, 108]],
  chestYaw: [[0, 90], [w3.end - 2, 90], [w3.end + 14, 68], [w3.end + 28, 78], [w3.end + 44, 122]],
  head: [[0, 90, 0, 0], [30, 90, 2, 0], [w3.end + 10, 20, 2, 0], [w3.end + 20, 20, 2, 0], [w3.end + 38, 142, -14, 0]],
  gaze: [[0, 0, 0], [w3.end - 4, 0.7, 0], [w3.end + 8, 0.2, 0], [w3.end + 24, -0.6, 0], [w3.end + 38, 0, 0.3]],
  face: [[0, 0.1, 0, 0], [w3.end + 6, 0.5, 0, 0.1], [w3.end + 40, 0.3, 0, 0]],
});

/* ---------- Shot 4, frames 380-474: he takes her off the wall ---------- */
const s4: Spot = { build: "male", at: [0, -0.92], yaw: 180 };
const r4 = reachOf(s4);
/** Peruggia: hands to the frame on "gỡ" (local 35), lifts, lowers. */
export const s4Peruggia = stand(s4, 94, 41, {
  weight: shift(s4, [[10, 0], [50, 0.015], [90, -0.01]]),
  head: [[0, 176, -18, 0], [16, 150, -4, 0], [34, 180, -20, 0], [70, 180, -14, 0], [92, 180, -6, 0]],
  crouch: [[0, 0], [44, 0], [58, 0.01], [90, -0.025]],
  arms: {
    L: arm([[0, HANG, "hang"], [14, VIA, "steady"], [30, r4("L", [-0.36, 1.77, -1.3]), "steady"], [44, r4("L", [-0.36, 1.77, -1.3]), "steady"], [58, r4("L", [-0.36, 1.83, -1.28]), "steady"], [90, r4("L", [-0.37, 1.58, -1.3]), "steady"]]),
    R: arm([[4, HANG, "hang"], [18, VIA, "steady"], [33, r4("R", [0.36, 1.77, -1.3]), "steady"], [44, r4("R", [0.36, 1.77, -1.3]), "steady"], [58, r4("R", [0.36, 1.83, -1.28]), "steady"], [90, r4("R", [0.37, 1.58, -1.3]), "steady"]]),
  },
});

/* ---------- Shot 5, frames 474-526: and carries her away ---------- */
const w5 = enter({ build: "male", from: [-0.55, -0.2], to: [2.05, -0.2], start: -14 });
/** Peruggia: walks out right with the wrapped panel, one glance back. */
export const s5Peruggia = createPerformance(w5.yaw, {
  duration: 52, proportions: BODY.male, steps: w5.steps, weight: w5.weight, seed: 51,
  arms: { L: arm(relaxed), R: arm(relaxed, w5.swing) },
  head: [[0, 90, 2, 0], [8, 90, 2, 0], [22, 32, 0, 0], [32, 34, 0, 0], [46, 92, 4, 0]],
  gaze: [[0, 0, 0], [18, 0.6, 0], [36, 0, 0]],
  face: [[0, 0.3, 0, 0]],
});

/* ---------- Shot 6, frames 526-652: the painter finds four hooks ---------- */
const w6 = enter({ build: "male", from: [-1.9, -0.3], to: [-0.5, -0.3], start: -6 });
/** Painter: arrives, looks up at local 62, jolts, points on "mấy cái móc". */
export const s6Painter = createPerformance(w6.yaw, {
  duration: 126, proportions: BODY.male, steps: w6.steps, weight: w6.weight, seed: 61,
  arms: {
    L: arm([[0, HANG, "hang"], [80, HANG, "hang"], [100, aim("male", [-0.5, -0.3], 122, "L", [0, 1.88, -1.1]), "point"]], w6.swing),
    R: arm(relaxed, w6.swing, 0.9),
  },
  pelvisYaw: [[0, 90], [w6.end + 6, 90], [w6.end + 28, 106]],
  chestYaw: [[0, 90], [w6.end, 90], [w6.end + 20, 122]],
  chestLean: [[0, 2, 0], [72, 1, 0], [82, -7, 0], [106, -3, 0]],
  head: [[0, 90, 2, 0], [44, 90, 2, 0], [64, 140, -16, 0], [74, 140, -14, 0], [82, 142, -20, 0], [122, 134, -16, 3]],
  face: [[0, 0, 0.3, 0], [70, 0.2, 0.3, 0], [82, 1, -0.1, 0.5], [120, 0.8, 0, 0.25]],
});
const s6B: Spot = { build: "male", at: [0.85, -0.7], yaw: -20 };
/** Guard: bored, notices the pointing hand, looks at the man, not the wall. */
export const s6Guard = stand(s6B, 126, 65, {
  weight: shift(s6B, [[8, 0.02], [70, -0.02]]),
  head: [[0, 14, 4, 0], [40, 10, 6, 0], [60, -52, 0, 0], [104, -58, 0, 3]],
  gaze: [[0, 0.2, -0.2], [52, -0.5, 0]],
});

/* ---------- Shot 7, frames 652-786: "chắc người ta mang đi chụp ảnh thôi" ---------- */
const s7P: Spot = { build: "male", at: [-0.4, -0.25], yaw: 72 };
const r7P = reachOf(s7P);
/** Painter: asks at local 2-33, hand toward the hooks, then waits, unconvinced. */
export const s7Painter = stand(s7P, 134, 71, {
  weight: shift(s7P, [[10, 0], [60, 0.02], [120, -0.02]]),
  chestLean: [[0, 4, 0], [70, 2, 0], [110, -2, 0]],
  head: [[0, 90, -6, 0], [16, 74, 0, 0], [74, 74, 0, -3], [104, 120, -14, 0], [124, 78, 0, 4]],
  gaze: [[0, 0, 0.2], [14, 0, 0], [98, -0.4, 0.3], [120, 0, 0]],
  face: [[0, 0.8, 0, 0.4], [30, 0.8, 0, 0.1], [90, 0.2, 0, 0], [124, 0.9, -0.1, 0.1]],
  arms: {
    L: arm([[0, r7P("L", [-0.05, 1.7, -0.75]), "point"], [28, r7P("L", [-0.05, 1.68, -0.75]), "point"], [42, VIA, "point"], [57, HANG, "hang"]]),
    R: arm([[0, HANG, "hang"], [6, HANG, "hang"], [24, r7P("R", [0, 1.12, 0.12]), "open"], [44, r7P("R", [0, 1.1, 0.12]), "open"], [66, HANG, "hang"]]),
  },
});
const s7B: Spot = { build: "male", at: [0.42, -0.3], yaw: -52 };
const r7B = reachOf(s7B);
/** Guard: one glance at the wall, then an easy open palm from local 74. */
export const s7Guard = stand(s7B, 134, 75, {
  weight: shift(s7B, [[10, 0.01], [64, -0.02], [120, 0.02]]),
  head: [[0, -62, 0, 0], [26, -118, -10, 0], [42, -116, -10, 0], [60, -62, 0, 0], [90, -58, 4, 5], [126, -60, 2, 0]],
  gaze: [[0, 0, 0], [22, -0.5, 0.3], [56, 0, 0]],
  face: [[0, 0, 0.1, 0], [66, 0.3, 0.6, 0.15], [100, 0.5, 0.7, 0.2], [130, 0.1, 0.6, 0]],
  arms: {
    L: arm([[0, HANG, "hang"], [58, HANG, "hang"], [78, r7B("L", [0.2, 1.14, 0.12]), "open"], [98, r7B("L", [0.27, 1.2, 0.18]), "open"], [114, r7B("L", [0.22, 1.12, 0.14]), "open"], [132, HANG, "hang"]]),
    R: arm(relaxed),
  },
  blinks: [12, 68, 100],
});

/* ---------- Shot 8, frames 786-900: "tranh mất thật rồi" ---------- */
const s8P: Spot = { build: "male", at: [-1.1, -0.1], yaw: 72 };
/** Painter: hands on hips, "I told you so". */
export const s8Painter = stand(s8P, 114, 81, {
  weight: shift(s8P, [[10, 0], [70, 0.025]]),
  head: [[0, 80, -6, 0], [40, 78, 0, 0], [86, 70, 2, 5]],
  face: [[0, 0.3, 0, 0], [50, 0.7, -0.1, 0.1]],
  arms: { L: arm(hip), R: arm(hip) },
});
const s8B: Spot = { build: "male", at: [-0.56, -0.45], yaw: 128 };
/** Guard: stares up, freezes, turns out at local 60 with a hand to his chest. */
export const s8Guard = stand(s8B, 114, 85, {
  weight: shift(s8B, [[10, 0], [34, -0.03], [90, -0.01]]),
  pelvisYaw: [[0, 128], [48, 128], [74, 92]],
  chestYaw: [[0, 132], [44, 132], [70, 68]],
  chestLean: [[0, 0, 0], [28, 0, 0], [40, -7, 0], [80, 2, 0]],
  head: [[0, 160, -14, 0], [28, 160, -14, 0], [38, 160, -20, 0], [48, 156, -16, 0], [68, 42, 2, 0], [100, 34, 4, -4]],
  face: [[0, 0.2, 0, 0], [36, 1, -0.2, 0.5], [110, 1, -0.3, 0.4]],
  arms: {
    L: arm(relaxed),
    R: arm([[0, HANG, "hang"], [54, HANG, "hang"], [76, HEART, "heart"]]),
  },
});
const s8O: Spot = { build: "male", at: [0.52, -0.2], yaw: -48 };
const r8O = reachOf(s8O);
/** Official: sends everyone to the door on "tá hỏa". */
export const s8Official = stand(s8O, 114, 88, {
  weight: shift(s8O, [[10, 0.02], [44, -0.03], [100, -0.01]]),
  chestLean: [[0, 1, 0], [44, 6, 0], [100, 3, 0]],
  head: [[0, -110, -8, 0], [20, -104, -8, 0], [36, -66, 0, 0], [80, -60, 0, 0], [98, 20, 0, 0]],
  face: [[0, 0.4, 0, 0], [38, 0.7, -0.2, 0.6], [80, 0.5, -0.2, 0.2]],
  arms: {
    R: arm([[0, HANG, "hang"], [20, HANG, "hang"], [42, r8O("R", [-0.3, 1.4, -0.08]), "point"], [92, r8O("R", [-0.3, 1.37, -0.08]), "point"]]),
    L: arm(relaxed),
  },
});
const s8L: Spot = { build: "female", at: [1.1, -0.3], yaw: -58 };
/** Lady: looks from one man to the next. */
export const s8Lady = stand(s8L, 114, 92, {
  weight: shift(s8L, [[10, 0], [70, 0.02]]),
  head: [[0, -118, -10, 0], [22, -96, 0, 0], [48, -72, 0, 0], [84, -86, 0, 4]],
  face: [[0, 0.5, 0, 0], [50, 0.9, -0.1, 0.3]],
  arms: {
    L: arm([[0, HANG, "hang"], [40, HANG, "hang"], [62, HEART, "heart"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 9, frames 900-1028: before the theft, admired by art lovers ---------- */
const s9P: Spot = { build: "male", at: [-0.5, -0.3], yaw: 98 };
/** Painter: hand to his heart on "ngưỡng mộ". */
export const s9Painter = stand(s9P, 128, 95, {
  weight: shift(s9P, [[10, 0], [70, 0.03], [120, 0.02]]),
  chestYaw: [[0, 104], [60, 112]],
  chestLean: [[0, 0, 0], [70, -3, 0]],
  head: [[0, 116, -12, 0], [52, 124, -15, 4], [104, 118, -14, 6]],
  face: [[0, 0.3, 0.5, 0], [70, 0.7, 0.9, 0.15]],
  arms: {
    R: arm([[0, HANG, "hang"], [48, HANG, "hang"], [74, HEART, "heart"]]),
    L: arm(relaxed),
  },
});
const s9O: Spot = { build: "male", at: [0.52, -0.35], yaw: -84 };
const r9O = reachOf(s9O);
/** Gentleman: shares a connoisseur's remark, palm toward the canvas. */
export const s9Official = stand(s9O, 128, 98, {
  weight: shift(s9O, [[10, 0], [60, -0.02]]),
  head: [[0, -120, -12, 0], [40, -120, -12, 0], [62, -84, 0, 0], [92, -86, 3, 0], [116, -122, -12, 0]],
  face: [[0, 0.2, 0.4, 0], [60, 0.4, 0.7, 0.25], [110, 0.2, 0.6, 0]],
  arms: {
    L: arm([[0, HANG, "hang"], [22, HANG, "hang"], [46, r9O("L", [0.2, 1.32, -0.2]), "open"], [92, r9O("L", [0.22, 1.28, -0.2]), "open"], [114, HANG, "hang"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 10, frames 1028-1137: most people simply walked by ---------- */
const w10 = enter({ build: "female", from: [1.55, 0.1], to: [-2.1, 0.1], start: 1 });
/** Lady: crosses the room; one short glance at the portrait. */
export const s10Lady = createPerformance(w10.yaw, {
  duration: 109, proportions: BODY.female, steps: w10.steps, weight: w10.weight, seed: 101,
  arms: { L: arm(relaxed, w10.swing), R: arm(relaxed, w10.swing, 0.9) },
  head: [[0, -90, 2, 0], [34, -90, 2, 0], [50, -134, -8, 0], [62, -132, -8, 0], [78, -90, 2, 0]],
  gaze: [[0, 0, 0], [32, -0.4, 0.2], [60, -0.3, 0.2], [72, 0, 0]],
});
const s10W: Spot = { build: "male", at: [0.95, -0.6], yaw: 150 };
/** Worker, cap off indoors: prefers the still life next door. */
export const s10Worker = stand(s10W, 109, 105, {
  weight: shift(s10W, [[10, 0], [60, 0.03]]),
  head: [[0, 140, -10, 0], [56, 144, -10, 0], [80, 128, -4, 5]],
  arms: { L: arm(relaxed), R: arm(hip) },
});

/* ---------- Shot 11, frames 1137-1272: her face in every paper ---------- */
const s11S: Spot = { build: "male", at: [-0.74, -0.35], yaw: 38 };
const r11S = reachOf(s11S);
/** Seller: holds the front page out as "Gương mặt nàng" begins (local 58). */
export const s11Seller = stand(s11S, 135, 111, {
  weight: shift(s11S, [[10, -0.01], [50, 0.03]]),
  chestLean: [[0, 2, 0], [50, 6, 0]],
  head: [[0, 30, 0, 0], [40, 54, 0, 0], [96, 62, 0, 3]],
  face: [[0, 0.3, 0.4, 0.1], [40, 0.7, 0.6, 0.6], [70, 0.4, 0.6, 0.1], [100, 0.7, 0.7, 0.4]],
  arms: {
    L: arm([[0, r11S("L", [-0.44, 1.02, 0]), "show"], [22, r11S("L", [-0.44, 1.02, 0]), "show"], [48, r11S("L", [-0.28, 1.2, 0.05]), "show"]]),
    R: arm(relaxed),
  },
});
const s11L: Spot = { build: "female", at: [0.16, -0.2], yaw: -58 };
/** Lady: bends to the page and recognises the face she once passed. */
export const s11Lady = stand(s11L, 135, 114, {
  weight: shift(s11L, [[10, 0.02], [70, -0.03]]),
  chestLean: [[0, 1, 0], [46, 2, 0], [74, 13, 0], [130, 10, 0]],
  head: [[0, -60, 0, 0], [40, -66, 6, 0], [72, -66, 20, 0], [118, -62, 14, 5]],
  gaze: [[0, 0, 0], [40, 0, -0.4]],
  face: [[0, 0, 0.1, 0], [78, 0.9, 0.3, 0.3], [124, 0.6, 0.6, 0]],
});
const s11G: Spot = { build: "male", at: [0.98, -0.42], yaw: -66 };
const r11G = reachOf(s11G);
/** Guest: "that's her!", pointing over at local 92. */
export const s11Guest = stand(s11G, 135, 117, {
  weight: shift(s11G, [[10, 0], [90, -0.03]]),
  head: [[0, -72, 2, 0], [84, -74, 6, 0], [112, -62, 4, 0]],
  face: [[0, 0.1, 0.1, 0], [92, 0.8, 0.5, 0.4]],
  arms: {
    R: arm([[0, HANG, "hang"], [72, HANG, "hang"], [94, r11G("R", [0.5, 1.5, -0.65]), "point"]]),
    L: arm(relaxed),
  },
});
const w11 = enter({ build: "male", from: [2.35, 0.05], to: [1.5, 0.05], start: 4 });
/** Worker: passing by, stops to listen. */
export const s11Worker = createPerformance(w11.yaw, {
  duration: 135, proportions: BODY.male, steps: w11.steps, weight: w11.weight, seed: 119,
  arms: { L: arm(relaxed, w11.swing), R: arm(relaxed, w11.swing, 0.9) },
  head: [[0, -90, 2, 0], [40, -90, 2, 0], [68, -98, 0, 0], [110, -94, 4, -4]],
  face: [[0, 0, 0, 0], [70, 0.6, 0.2, 0.1]],
});

/* ---------- Shot 12, frames 1272-1354: he never set foot in a museum ---------- */
const s12W: Spot = { build: "male", at: [0.4, -0.2], yaw: -48 };
const r12W = reachOf(s12W);
/** Worker: knows the smile, and gets one himself at "nụ cười ấy" (local 55). */
export const s12Worker = stand(s12W, 82, 121, {
  weight: shift(s12W, [[10, 0.01], [50, -0.02]]),
  chestLean: [[0, 7, 0], [60, 3, 0]],
  head: [[0, -56, 14, 0], [44, -56, 14, 0], [62, -48, 2, 5]],
  gaze: [[0, 0, -0.4], [50, 0, -0.3], [60, 0, 0]],
  face: [[0, 0.3, 0.1, 0], [46, 0.6, 0.5, 0.2], [62, 0.5, 1, 0.2]],
  arms: {
    L: arm([[0, HANG, "hang"], [10, HANG, "hang"], [32, r12W("L", [0.2, 1.24, 0.08]), "point"], [52, r12W("L", [0.2, 1.24, 0.08]), "point"], [74, HANG, "hang"]]),
    R: arm(relaxed),
  },
});
const s12S: Spot = { build: "male", at: [-0.42, -0.35], yaw: 38 };
const r12S = reachOf(s12S);
/** Seller: keeps the page up, amused. */
export const s12Seller = stand(s12S, 82, 125, {
  weight: shift(s12S, [[10, 0], [60, 0.02]]),
  head: [[0, 56, 8, 0], [40, 58, 2, 0], [70, 56, 0, -5]],
  face: [[0, 0.3, 0.6, 0], [64, 0.5, 1, 0.2]],
  arms: { L: arm([[0, r12S("L", [0, 1.2, 0.02]), "show"], [80, r12S("L", [0, 1.22, 0.02]), "show"]]), R: arm(hip) },
});

/* ---------- Shot 13, frames 1354-1482: the crowd comes for the gap ---------- */
const w13G = enter({ build: "male", from: [-1.5, -0.2], to: [0.62, -0.2], start: -24 });
/** Guest: leads the line, stops with a hand on his hip. */
export const s13Guest = createPerformance(w13G.yaw, {
  duration: 128, proportions: BODY.male, steps: w13G.steps, weight: w13G.weight, seed: 131,
  arms: { L: arm(relaxed, w13G.swing), R: arm([[0, HANG, "hang"], [w13G.end + 8, HANG, "hang"], [w13G.end + 28, HIP, "hip"]], w13G.swing, 0.9) },
  pelvisYaw: [[0, 90], [w13G.end, 90], [w13G.end + 24, 70]],
  chestYaw: [[0, 90], [w13G.end, 90], [w13G.end + 22, 62]],
  head: [[0, 90, 0, 0], [30, 90, 0, 0], [w13G.end + 6, 150, -12, 0], [w13G.end + 16, 126, -12, 0], [w13G.end + 40, 124, -13, 4]],
});
const w13L = enter({ build: "female", from: [-1.62, -0.25], to: [-0.02, -0.25], start: -8 });
/** Lady: stops in front of the pale rectangle and looks up. */
export const s13Lady = createPerformance(w13L.yaw, {
  duration: 128, proportions: BODY.female, steps: w13L.steps, weight: w13L.weight, seed: 134,
  arms: { L: arm(relaxed, w13L.swing), R: arm(relaxed, w13L.swing, 0.9) },
  pelvisYaw: [[0, 90], [w13L.end, 90], [w13L.end + 24, 118]],
  chestYaw: [[0, 90], [w13L.end - 4, 90], [w13L.end + 18, 140]],
  head: [[0, 90, 2, 0], [34, 90, 0, 0], [w13L.end + 4, 156, -14, 0], [120, 164, -15, 5]],
});
const w13P = enter({ build: "male", from: [-2.5, -0.35], to: [-0.72, -0.35], start: 0 });
/** Painter: last in line; bows his head on "đứng lặng". */
export const s13Painter = createPerformance(w13P.yaw, {
  duration: 128, proportions: BODY.male, steps: w13P.steps, weight: w13P.weight, seed: 137,
  arms: { L: arm(relaxed, w13P.swing), R: arm(relaxed, w13P.swing, 0.9) },
  chestYaw: [[0, 90], [w13P.end, 90], [w13P.end + 20, 104]],
  head: [[0, 90, 0, 0], [50, 90, 0, 0], [w13P.end - 2, 122, -12, 0], [w13P.end + 10, 122, -12, 0], [w13P.end + 30, 108, 20, 0]],
  face: [[0, 0, 0, 0]],
});
const s13B: Spot = { build: "male", at: [1.28, -0.8], yaw: -24 };
/** Guard: cannot see what there is to see. */
export const s13Guard = stand(s13B, 128, 139, {
  weight: shift(s13B, [[10, 0], [70, 0.02]]),
  head: [[0, -60, 0, 0], [40, -48, 2, 0], [76, -92, -8, 0], [94, -92, -8, 0], [114, -34, 2, 7]],
  gaze: [[0, -0.3, 0], [70, -0.6, 0.3], [108, -0.3, 0]],
  face: [[0, 0.3, 0, 0], [80, 0.9, -0.2, 0.1]],
});

/* ---------- Shot 14, frames 1482-1628: the stall nobody notices ---------- */
const w14 = enter({ build: "female", from: [-1.8, 0.2], to: [2.0, 0.2], start: 0 });
/** Neighbour: walks past, eyes on her own way. */
export const s14Neighbour = createPerformance(w14.yaw, {
  duration: 146, proportions: BODY.female, steps: w14.steps, weight: w14.weight, seed: 141,
  arms: { L: arm(relaxed, w14.swing), R: arm(relaxed, w14.swing, 0.9) },
  head: [[0, 90, 6, 0], [50, 88, 9, 0], [88, 72, 4, 0], [120, 88, 4, 0]],
  gaze: [[0, 0, -0.2]],
  face: [[0, 0, 0.1, 0]],
});
const s14O: Spot = { build: "female", at: [-0.42, -0.72], yaw: 24 };
const r14O = reachOf(s14O);
/** Owner: looks up with a greeting that nobody returns. */
export const s14Owner = stand(s14O, 146, 145, {
  weight: shift(s14O, [[10, 0], [60, -0.02], [110, 0.02]]),
  head: [[0, 30, 14, 0], [22, 20, 10, 0], [38, -30, 0, 0], [66, 20, 0, 0], [96, 62, 0, 0], [126, 40, 14, 0]],
  gaze: [[0, 0, -0.4], [32, -0.3, 0], [100, 0.3, 0], [122, 0, -0.4]],
  face: [[0, 0, 0.2, 0], [40, 0.6, 0.9, 0.2], [100, 0.4, 0.6, 0], [130, 0, 0.1, 0]],
  arms: {
    R: arm([[0, HANG, "hang"], [22, HANG, "hang"], [36, VIA, "show"], [50, r14O("R", [-0.62, 1.38, -0.34]), "wave"], [78, r14O("R", [-0.58, 1.4, -0.34]), "wave"], [92, VIA, "show"], [108, HANG, "hang"]]),
    L: arm(relaxed),
  },
});

/* ---------- Shot 15, frames 1628-1760: closed, and the whole alley stops ---------- */
const s15U: Spot = { build: "male", at: [-0.88, -0.35], yaw: 62 };
/** Uncle: hands on hips, sizing up the shutter. */
export const s15Uncle = stand(s15U, 132, 151, {
  weight: shift(s15U, [[10, 0], [70, 0.025]]),
  head: [[0, 124, -6, 0], [40, 120, -4, 0], [62, 78, 0, 0], [104, 76, 0, 4]],
  face: [[0, 0.3, -0.1, 0], [60, 0.6, 0, 0.15]],
  arms: { L: arm(hip), R: arm(hip) },
});
const s15N: Spot = { build: "female", at: [-0.3, -0.2], yaw: 112 };
const r15N = reachOf(s15N);
/** Neighbour: stops dead, points at the shutter on "đóng cửa" (local 40). */
export const s15Neighbour = stand(s15N, 132, 154, {
  weight: shift(s15N, [[10, 0], [80, 0.02]]),
  chestYaw: [[0, 116], [66, 116], [88, 92]],
  head: [[0, 140, -4, 0], [58, 144, -4, 0], [78, 80, 0, 0], [120, 78, 0, 4]],
  face: [[0, 0.8, 0, 0.2], [80, 0.9, -0.1, 0.35], [120, 0.7, 0, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [14, HANG, "hang"], [36, r15N("L", [0.1, 1.42, -0.9]), "point"], [66, r15N("L", [0.1, 1.4, -0.9]), "point"], [90, HANG, "hang"]]),
    R: arm(relaxed),
  },
});
const s15Y: Spot = { build: "male", at: [0.42, -0.05], yaw: -52 };
const r15Y = reachOf(s15Y);
/** Young man: "chủ quán đi đâu rồi?", open palm from local 94. */
export const s15Young = stand(s15Y, 132, 157, {
  weight: shift(s15Y, [[10, 0.01], [90, -0.025]]),
  head: [[0, -110, -4, 0], [40, -104, -4, 0], [60, -66, 0, 0], [120, -62, 0, -5]],
  face: [[0, 0.4, 0, 0], [92, 0.9, 0, 0.5], [124, 0.8, 0, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [74, HANG, "hang"], [96, r15Y("L", [0.16, 1.12, 0.3]), "open"], [130, r15Y("L", [0.18, 1.15, 0.3]), "open"]]),
    R: arm(relaxed),
  },
});
const s15S: Spot = { build: "female", at: [1.02, -0.3], yaw: -88 };
/** Sister: reads the sign above, then shrugs toward the others. */
export const s15Sister = stand(s15S, 132, 159, {
  weight: shift(s15S, [[10, 0], [60, 0.02]]),
  chestYaw: [[0, -96], [80, -78]],
  head: [[0, -138, -14, 0], [64, -136, -15, 0], [90, -78, 0, 0]],
  face: [[0, 0.4, 0, 0], [92, 0.6, 0, 0.1]],
});

/* ---------- Shot 16, frames 1760-1908: an empty stool, a cold teapot ---------- */
const s16N: Spot = { build: "female", at: [-0.5, -0.35], yaw: 48 };
/** Neighbour: finally sees the empty stool ("Sự vắng mặt"). */
export const s16Neighbour = stand(s16N, 148, 161, {
  weight: shift(s16N, [[10, 0], [60, 0.025], [130, 0.01]]),
  chestLean: [[0, 1, 0], [40, 6, 0]],
  head: [[0, 90, -6, 0], [14, 88, -6, 0], [36, 68, 24, 0], [84, 66, 22, 5], [108, 74, 6, 0]],
  gaze: [[0, 0, 0.1], [28, 0, -0.5], [100, 0, 0]],
  face: [[0, 0.3, 0, 0], [40, 0.6, -0.2, 0.1], [112, 0.8, 0, 0.15]],
  arms: {
    R: arm([[0, HANG, "hang"], [36, HANG, "hang"], [62, HEART, "heart"]]),
    L: arm(relaxed),
  },
});
const s16U: Spot = { build: "male", at: [1.02, -0.45], yaw: -62 };
const r16U = reachOf(s16U);
/** Uncle: bends to the teapot as "chưa có hồi kết" starts (local 71). */
export const s16Uncle = stand(s16U, 148, 165, {
  weight: shift(s16U, [[10, 0], [80, -0.03]]),
  chestLean: [[0, 1, 0], [60, 2, 0], [88, 17, 0], [146, 14, 0]],
  crouch: [[0, 0], [60, 0], [90, -0.03]],
  head: [[0, -100, -4, 0], [40, -92, 0, 0], [70, -84, 24, 0], [100, -82, 30, 0], [132, -76, 10, 0]],
  gaze: [[0, 0, 0], [62, 0, -0.5], [126, 0, 0]],
  face: [[0, 0.2, 0, 0], [92, 0.8, 0, 0.2]],
  arms: {
    R: arm([[0, HANG, "hang"], [70, HANG, "hang"], [98, r16U("R", [0.76, 0.95, -0.6]), "open"]]),
    L: arm(relaxed),
  },
});

/* ---------- Shot 17, frames 1908-2000: attention is contagious ---------- */
const s17N: Spot = { build: "female", at: [-0.46, -0.1], yaw: 32 };
/** Neighbour: the third to turn. */
export const s17Neighbour = stand(s17N, 92, 171, {
  weight: shift(s17N, [[10, 0], [50, 0.02]]),
  head: [[0, 54, 0, 0], [34, 56, 0, 4], [54, 88, -8, 0]],
  gaze: [[0, 0, 0], [30, 0.6, 0.2], [52, 0, 0.2]],
  face: [[0, 0.3, 0, 0.2], [54, 0.9, 0.1, 0.2]],
});
const s17U: Spot = { build: "male", at: [0.02, -0.42], yaw: 24 };
/** Uncle: the second. */
export const s17Uncle = stand(s17U, 92, 174, {
  weight: shift(s17U, [[10, 0], [40, 0.02]]),
  head: [[0, -34, 2, 0], [20, -34, 2, 0], [40, 80, -8, 0]],
  gaze: [[0, -0.2, 0], [18, 0.6, 0.2], [38, 0, 0.2]],
  face: [[0, 0.2, 0, 0.1], [40, 0.9, 0, 0.3]],
});
const s17Y: Spot = { build: "male", at: [0.42, -0.12], yaw: 78 };
const r17Y = reachOf(s17Y);
/** Young man: the first, pointing at the shutter. */
export const s17Young = stand(s17Y, 92, 177, {
  weight: shift(s17Y, [[10, -0.01], [30, 0.02]]),
  head: [[0, 24, 0, 0], [8, 24, 0, 0], [26, 108, -10, 0], [80, 104, -9, 3]],
  face: [[0, 0.3, 0, 0.2], [26, 0.8, 0, 0.3]],
  arms: {
    L: arm([[0, HANG, "hang"], [10, HANG, "hang"], [32, r17Y("L", [0.68, 1.62, -0.75]), "point"], [90, r17Y("L", [0.68, 1.6, -0.75]), "point"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 18, frames 2000-2100: Florence, a dealer's back room ---------- */
const s18P: Spot = { build: "male", at: [-0.58, -0.3], yaw: 52 };
const r18P = reachOf(s18P);
/** Peruggia: presents his treasure on "tìm cách bán", then waits nervously. */
export const s18Peruggia = stand(s18P, 100, 181, {
  weight: shift(s18P, [[10, 0], [44, 0.03], [92, -0.01]]),
  head: [[0, 66, 0, 0], [36, 88, 6, 0], [58, 66, 0, 0], [92, 58, 4, 0]],
  face: [[0, 0.2, 0.4, 0.1], [44, 0.6, 0.7, 0.4], [80, 0.8, -0.1, 0]],
  arms: {
    R: arm([[0, HANG, "hang"], [22, HANG, "hang"], [44, r18P("R", [-0.24, 1.2, 0]), "open"], [76, r18P("R", [-0.24, 1.18, 0]), "open"], [96, HANG, "hang"]]),
    L: arm(relaxed),
  },
});
const s18D: Spot = { build: "male", at: [0.66, -0.35], yaw: -56 };
/** Dealer: leans in, recognises her, straightens and looks at the seller. */
export const s18Dealer = stand(s18D, 100, 185, {
  weight: shift(s18D, [[10, -0.02], [60, 0.02]]),
  chestLean: [[0, 8, 0], [34, 14, 0], [66, -3, 0]],
  head: [[0, -84, 10, 0], [40, -90, 12, 0], [60, -78, 0, 0], [84, -66, 0, 4]],
  gaze: [[0, 0, -0.2], [56, 0, 0]],
  face: [[0, 0, 0, 0], [50, 1, -0.1, 0.4], [90, 0.4, -0.1, 0]],
  arms: {
    L: arm([[0, HANG, "hang"], [44, HANG, "hang"], [70, HEART, "heart"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 19, frames 2100-2196: "và bị bắt", evening edition ---------- */
const s19S: Spot = { build: "male", at: [-0.5, -0.32], yaw: 36 };
const r19S = reachOf(s19S);
/** Seller: taps the page with his free hand. */
export const s19Seller = stand(s19S, 96, 191, {
  weight: shift(s19S, [[10, 0], [40, 0.02]]),
  head: [[0, 54, 12, 0], [30, 54, 12, 0], [48, 60, 0, 0], [84, 58, 0, -4]],
  face: [[0, 0.6, 0.3, 0.5], [36, 0.5, 0.4, 0.1], [60, 0.4, 0.8, 0.2]],
  arms: {
    L: arm([[0, r19S("L", [-0.06, 1.2, 0.02]), "show"], [90, r19S("L", [-0.06, 1.2, 0.02]), "show"]]),
    R: arm([[0, HANG, "hang"], [4, HANG, "hang"], [20, r19S("R", [-0.3, 1.2, 0.16]), "point"], [40, r19S("R", [-0.3, 1.18, 0.16]), "point"], [60, HANG, "hang"]]),
  },
});
const s19L: Spot = { build: "female", at: [0.4, -0.15], yaw: -48 };
/** Lady: reads, breathes out, hand on her heart at local 58. */
export const s19Lady = stand(s19L, 96, 195, {
  weight: shift(s19L, [[10, -0.01], [60, 0.02]]),
  chestLean: [[0, 11, 0], [38, 11, 0], [62, -2, 0]],
  head: [[0, -60, 20, 0], [38, -60, 20, 0], [60, -50, -6, 4]],
  gaze: [[0, 0, -0.4], [36, 0, -0.4], [54, 0, 0.1]],
  face: [[0, 0.3, 0, 0], [30, 0.8, 0, 0.3], [62, 0.5, 1, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [34, HANG, "hang"], [58, HEART, "heart"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 20, frames 2196-2338: home, like a star ---------- */
const s20B: Spot = { build: "male", at: [-1.14, -0.55], yaw: 38 };
const r20B = reachOf(s20B);
/** Guard: upright and proud, ushers everyone in. */
export const s20Guard = stand(s20B, 142, 201, {
  weight: shift(s20B, [[10, 0], [80, 0.02]]),
  chestLean: [[0, -3, 0]],
  head: [[0, 40, -2, 0], [22, 78, -8, 0], [58, 30, 0, 0], [104, 66, -6, 0]],
  face: [[0, 0.3, 0.7, 0], [60, 0.4, 0.9, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [6, HANG, "hang"], [30, r20B("L", [-0.8, 1.1, -0.34]), "open"], [104, r20B("L", [-0.8, 1.07, -0.34]), "open"], [130, HANG, "hang"]]),
    R: arm(relaxed),
  },
});
const s20P: Spot = { build: "male", at: [-0.42, -0.2], yaw: 104 };
/** Painter: moved, hand on his heart. */
export const s20Painter = stand(s20P, 142, 204, {
  weight: shift(s20P, [[10, 0], [70, 0.025]]),
  chestYaw: [[0, 112]],
  head: [[0, 134, -14, 0], [70, 130, -15, 5], [120, 126, -13, 3]],
  face: [[0, 0.6, 0.9, 0.1]],
  arms: {
    R: arm([[0, HANG, "hang"], [16, HANG, "hang"], [42, HEART, "heart"]]),
    L: arm(relaxed),
  },
});
const s20L: Spot = { build: "female", at: [0.16, -0.3], yaw: 158 };
const r20L = reachOf(s20L);
/** Lady: waves at the portrait as at an old friend (local 62-110). */
export const s20Lady = stand(s20L, 142, 207, {
  weight: shift(s20L, [[10, 0], [60, 0.03], [120, 0]]),
  head: [[0, 170, -14, 0], [60, 176, -15, 5], [116, 160, -14, -3]],
  arms: {
    R: arm([[0, HANG, "hang"], [36, HANG, "hang"], [49, VIA, "wave"], [64, r20L("R", [0.5, 1.5, -0.5]), "wave"], [79, r20L("R", [0.42, 1.52, -0.5]), "wave"], [94, r20L("R", [0.52, 1.5, -0.5]), "wave"], [108, VIA, "wave"], [122, HANG, "hang"]]),
    L: arm(relaxed),
  },
});
const s20G: Spot = { build: "male", at: [1.0, -0.1], yaw: -76 };
const r20G = reachOf(s20G);
/** Guest: points at the frame and retells the case. */
export const s20Guest = stand(s20G, 142, 209, {
  weight: shift(s20G, [[10, 0], [80, -0.03]]),
  head: [[0, -122, -12, 0], [92, -122, -12, 0], [116, -72, 0, 0], [138, -66, 0, 4]],
  face: [[0, 0.3, 0.4, 0], [90, 0.7, 0.7, 0.5], [130, 0.6, 0.7, 0.2]],
  arms: {
    R: arm([[0, HANG, "hang"], [82, HANG, "hang"], [95, VIA, "point"], [110, r20G("R", [0.5, 1.78, -0.8]), "point"], [140, r20G("R", [0.5, 1.75, -0.8]), "point"]]),
    L: arm(relaxed),
  },
});

/* ---------- Shot 21, frames 2338-2417: face to face with the star of a case ---------- */
const s21L: Spot = { build: "female", at: [-0.42, -0.35], yaw: 124 };
/** Lady: holds the portrait's gaze, turns to the guest's story. */
export const s21Lady = stand(s21L, 79, 211, {
  weight: shift(s21L, [[10, 0], [50, 0.02]]),
  chestYaw: [[0, 118], [50, 104]],
  head: [[0, 146, -14, 0], [28, 144, -14, 0], [52, 92, -2, 0]],
  face: [[0, 0.5, 0.6, 0], [54, 0.9, 0.7, 0.2]],
});
const s21G: Spot = { build: "male", at: [0.46, -0.3], yaw: -74 };
const r21G = reachOf(s21G);
/** Guest: palm toward her on "nhân vật chính" (local 40). */
export const s21Guest = stand(s21G, 79, 215, {
  weight: shift(s21G, [[10, 0], [44, -0.02]]),
  head: [[0, -80, 0, 0], [22, -78, 0, 0], [44, -120, -10, 0], [66, -80, 0, 3]],
  face: [[0, 0.5, 0.5, 0.4], [40, 0.8, 0.7, 0.5], [70, 0.5, 0.8, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [16, HANG, "hang"], [38, r21G("L", [0.18, 1.36, -0.2]), "open"], [76, r21G("L", [0.18, 1.34, -0.2]), "open"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 22, frames 2417-2598: Leonardo's talent is the foundation ---------- */
const s22P: Spot = { build: "male", at: [-0.56, -0.5], yaw: 100 };
const r22P = reachOf(s22P);
/** Painter: points out the brushwork on "Tài năng" (local 89). */
export const s22Painter = stand(s22P, 181, 221, {
  weight: shift(s22P, [[10, 0], [84, 0.03], [170, 0.01]]),
  chestYaw: [[0, 92], [80, 116], [150, 108]],
  head: [[0, 88, 0, 0], [50, 92, 0, 4], [78, 136, -14, 0], [126, 132, -14, 0], [148, 86, 0, 0]],
  gaze: [[0, 0, 0], [70, -0.4, 0.3], [140, 0.2, 0]],
  face: [[0, 0.2, 0.4, 0.3], [60, 0.2, 0.4, 0], [92, 0.7, 0.7, 0.4], [150, 0.4, 0.8, 0.1]],
  arms: {
    L: arm([[0, HANG, "hang"], [64, HANG, "hang"], [77, VIA, "point"], [92, r22P("L", [-0.1, 1.95, -1.15]), "point"], [112, r22P("L", [-0.12, 1.86, -1.15]), "point"], [136, r22P("L", [-0.08, 1.92, -1.15]), "point"], [150, VIA, "point"], [166, HANG, "hang"]]),
    R: arm([[0, HANG, "hang"], [10, HANG, "hang"], [28, r22P("R", [-0.2, 1.12, -0.12]), "open"], [44, r22P("R", [-0.2, 1.1, -0.12]), "open"], [66, HANG, "hang"]]),
  },
});
const s22L: Spot = { build: "female", at: [0.52, -0.25], yaw: -72 };
const r22L = reachOf(s22L);
/** Lady: old newspaper in hand, follows his finger to the canvas. */
export const s22Lady = stand(s22L, 181, 225, {
  weight: shift(s22L, [[10, 0], [90, -0.025], [170, 0]]),
  head: [[0, -78, 16, 0], [34, -76, 0, 0], [88, -82, 0, 0], [108, -124, -13, 0], [160, -120, -13, 5]],
  gaze: [[0, 0, -0.4], [28, 0, 0], [96, -0.4, 0.3], [110, 0, 0.2]],
  face: [[0, 0.1, 0.1, 0], [110, 0.8, 0.5, 0.15], [160, 0.4, 0.7, 0]],
  arms: {
    L: arm([[0, r22L("L", [0.28, 1.08, 0.02]), "show"], [90, r22L("L", [0.28, 1.08, 0.02]), "show"], [120, r22L("L", [0.3, 1.02, 0.02]), "show"]]),
    R: arm(relaxed),
  },
});

/* ---------- Shot 23, frames 2598-2737: the painting, then the story ---------- */
const s23L: Spot = { build: "female", at: [0.42, -0.35], yaw: -44 };
const r23L = reachOf(s23L);
/** Lady: reads the page, lifts her eyes to the portrait on "còn câu chuyện". */
export const s23Lady = stand(s23L, 139, 231, {
  weight: shift(s23L, [[10, 0.01], [70, -0.02], [130, 0]]),
  chestYaw: [[0, -40], [72, -46], [98, -70]],
  chestLean: [[0, 5, 0], [70, 5, 0], [100, -1, 0]],
  head: [[0, -44, 24, 0], [46, -40, 22, 3], [68, -46, 20, 0], [96, -116, -13, 0], [130, -112, -13, 5]],
  gaze: [[0, 0, -0.5], [30, 0.2, -0.5], [60, -0.2, -0.4], [84, -0.4, 0.3], [100, 0, 0.2]],
  face: [[0, 0.1, 0.1, 0], [50, 0.3, 0.3, 0], [100, 0.8, 0.8, 0.1]],
  arms: {
    L: arm([[0, r23L("L", [0.4, 1.19, 0.04]), "grip"], [130, r23L("L", [0.4, 1.15, 0.04]), "grip"]]),
    R: arm([[0, r23L("R", [0.14, 1.19, 0.04]), "grip"], [130, r23L("R", [0.14, 1.15, 0.04]), "grip"]]),
  },
  blinks: [20, 80, 126],
});

/* ---------- Shot 24, frames 2737-2860: alone; an empty frame of sun appears ---------- */
const s24L: Spot = { build: "female", at: [-0.42, -0.25], yaw: 138 };
/** Lady: with the portrait, then slowly toward the light beside it. */
export const s24Lady = stand(s24L, 123, 241, {
  weight: shift(s24L, [[10, -0.02], [90, 0.02]]),
  chestYaw: [[0, 146], [66, 146], [108, 126]],
  head: [[0, 156, -14, 0], [54, 154, -14, 0], [98, 114, -12, 0]],
  gaze: [[0, 0, 0.2], [48, 0.5, 0.2], [96, 0, 0.2]],
});

/* ---------- Shot 25, frames 2860-2996: the question ---------- */
const s25L: Spot = { build: "female", at: [-0.22, -0.35], yaw: 98 };
/** Lady: almost still. Only breath, a blink and the start of a smile. */
export const s25Lady = stand(s25L, 136, 251, {
  weight: shift(s25L, [[10, 0], [110, 0.012]]),
  head: [[0, 104, -10, 0], [70, 106, -12, 3], [130, 106, -12, 4]],
  gaze: [[0, 0, 0.2]],
  face: [[0, 0.3, 0.1, 0], [80, 0.4, 0.2, 0], [124, 0.3, 0.55, 0]],
  blinks: [34, 92],
});
