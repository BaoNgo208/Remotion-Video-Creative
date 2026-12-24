/** One scoop of ice, from the bucket onto the fish, in 4 seconds. */
import {
  type Key,
  keyed,
  type Performance,
  relaxedArm,
  standSteps,
} from "../../../characters/human";
import { FEMALE } from "../../../characters/human/look";

export const DURATION = 120;

/** [frame, degrees] of the scoop on screen: 0 points right, 90 straight down. */
export const TILT: Key[] = [
  [0, -22],
  [9, -28],
  [26, 52],
  [31, 50],
  [40, 8],
  [54, -56],
  [63, -60],
  [79, 26],
  [91, 32],
  [111, -20],
  [119, -22],
];
/** [frame, amount] of ice in the scoop. */
export const LOAD: Key[] = [
  [0, 0],
  [30, 0],
  [36, 1],
  [77, 1],
  [88, 0],
];
export const POUR = 77;
export const tiltAt = keyed(TILT);
export const loadAt = keyed(LOAD);

/** Fitted to the bucket and the fish: [frame, out, up, forward]. */
export const HAND: Key[] = [
  [0, -0.248, -0.267, 0.487],
  [9, -0.218, -0.227, 0.453],
  [26, -0.018, -0.238, 0.474],
  [31, -0.031, -0.251, 0.496],
  [40, -0.245, -0.264, 0.508],
  [54, -0.375, -0.319, 0.613],
  [63, -0.334, -0.289, 0.608],
  [79, -0.202, -0.045, 0.628],
  [91, -0.234, -0.05, 0.658],
  [111, -0.247, -0.256, 0.489],
  [119, -0.245, -0.265, 0.487],
];

/**
 * The elbow swings out while she dips and pours, so the forearm points where the
 * scoop points and the wrist stays nearly straight.
 */
const ELBOW: Key[] = [
  [0, 0.25, -0.85, -0.45],
  [6, 0.25, -0.85, -0.45],
  [25, 0.94, 0.02, 0.01],
  [32, 0.94, 0.02, 0.01],
  [41, 0.62, -0.38, -0.2],
  [54, 0.25, -0.85, -0.45],
  [63, 0.25, -0.85, -0.45],
  [79, 0.91, -0.02, -0.01],
  [92, 0.91, -0.02, -0.01],
  [113, 0.25, -0.85, -0.45],
];

export const scooping: Performance = {
  duration: DURATION,
  proportions: FEMALE,
  seed: 3,
  steps: standSteps([0, 0], 74),
  weight: [
    [27, 0.045, 0],
    [56, -0.015, 0],
    [82, 0.05, 0],
    [112, 0, 0],
  ],
  crouch: [
    [0, -0.02],
    [28, -0.05],
    [56, -0.012],
    [82, -0.03],
    [112, -0.02],
  ],
  pelvisYaw: [[0, 74]],
  chestYaw: [
    [0, 62],
    [27, 66],
    [56, 58],
    [82, 72],
    [112, 62],
  ],
  chestLean: [
    [0, 5, 0],
    [27, 11, 0],
    [56, 1, 0],
    [82, 10, 0],
    [112, 5, 0],
  ],
  head: [
    [0, 82, 6, 0],
    [22, 82, 15, 0],
    [36, 82, 14, 0],
    [54, 82, -2, 0],
    [64, 82, 0, 0],
    [78, 82, 12, 0],
    [94, 82, 11, 0],
    [112, 82, 6, 0],
  ],
  arms: {
    L: { ...relaxedArm(), hand: [[0, 0.1, -0.6, 0.55]] },
    R: { ...relaxedArm(), hand: HAND, elbow: ELBOW },
  },
  gaze: [[0, 0, 0]],
  face: [[0, 0, 0.2, 0]],
  blinks: [12, 68],
};
