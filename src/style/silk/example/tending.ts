/** She smooths a fish, looks up at the lamp, draws her scarf closer, and bends to her work again. */
import {
  type Key,
  type Performance,
  relaxedArm,
  standSteps,
} from "../../../characters/human";
import { FEMALE } from "../../../characters/human/look";

export const DURATION = 210;

/** Fitted to the points in the picture: [frame, out, up, forward]. */
export const RIGHT_HAND: Key[] = [
  [0, -0.084, -0.606, 0.312],
  [18, -0.106, -0.566, 0.327],
  [40, -0.002, -0.609, 0.371],
  [50, -0.029, -0.563, 0.362],
  [68, -0.081, -0.605, 0.311],
];
export const LEFT_HAND: Key[] = [
  [0, -0.081, -0.606, 0.312],
  [72, -0.08, -0.612, 0.305],
  [88, -0.025, -0.269, 0.531],
  [108, -0.018, 0.147, 0.56],
  [118, -0.02, 0.149, 0.561],
  [134, -0.045, 0.11, 0.562],
  [146, -0.033, 0.121, 0.562],
  [164, -0.019, -0.254, 0.537],
  [188, -0.082, -0.605, 0.314],
];

/** [frame, screen direction of the fingers in degrees, curl, spread] */
export const RIGHT_POSE: Key[] = [
  [0, 66, 0.35, 0.1],
  [16, 74, 0.15, 0.4],
  [36, 98, 0.1, 0.45],
  [66, 66, 0.35, 0.1],
];
export const LEFT_POSE: Key[] = [
  [0, 114, 0.35, 0.1],
  [70, 114, 0.35, 0.1],
  [88, 172, 0.2, 0.3],
  [108, 243, 0.1, 0.3],
  [114, 243, 0.55, 0.1],
  [142, 240, 0.55, 0.1],
  [150, 240, 0.15, 0.3],
  [166, 176, 0.2, 0.3],
  [188, 114, 0.35, 0.1],
];
/** [frame, turn of the face, 0 eyes lowered to 1 open] */
export const FACE: Key[] = [
  [0, 0, 0],
  [14, -0.45, 0],
  [44, -0.45, 0],
  [72, 0.4, 0],
  [80, 0.7, 0.9],
  [90, 0.9, 0.9],
  [116, 0.9, 0.9],
  [121, 0.9, 0],
  [126, 0.9, 0.9],
  [148, 0.8, 0.9],
  [155, 0.6, 0],
  [172, 0, 0],
];

export const woman: Performance = {
  duration: DURATION,
  proportions: FEMALE,
  seed: 4,
  steps: standSteps([0, 0], 0),
  weight: [[0, 0, 0]],
  crouch: [[0, -0.02]],
  pelvisYaw: [[0, 0]],
  chestYaw: [[0, 0]],
  chestLean: [
    [0, 4, 0],
    [24, 6, -1.5],
    [60, 4, 0],
    [92, 1, 1.5],
    [142, 1, 1.5],
    [178, 4, 0],
  ],
  head: [
    [0, 0, 14, 0],
    [24, -6, 16, -4],
    [60, 0, 12, 0],
    [90, 14, -2, 4],
    [142, 14, -1, 5],
    [174, 0, 14, 0],
  ],
  gaze: [[0, 0, 0]],
  face: [[0, 0, 0, 0]],
  blinks: [],
  arms: {
    R: { ...relaxedArm(), hand: RIGHT_HAND, elbow: [[0, 0.5, -0.8, -0.3]] },
    L: {
      ...relaxedArm(),
      hand: LEFT_HAND,
      elbow: [
        [0, 0.5, -0.8, -0.3],
        [72, 0.5, -0.8, -0.3],
        [104, 0.42, -1, -0.1],
        [148, 0.42, -1, -0.1],
        [186, 0.5, -0.8, -0.3],
      ],
    },
  },
};
