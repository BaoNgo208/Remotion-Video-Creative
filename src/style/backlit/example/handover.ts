/** The seller hands over two fish, the buyer takes them, the child reaches up. */
import {
  type Key,
  type Performance,
  relaxedArm,
  standSteps,
} from "../../../characters/human";
import { FEMALE } from "../../../characters/human/look";

export const DURATION = 150;
/** The fish change hands. */
export const PASS = 62;

/** Fitted to the points in the picture: [frame, out, up, forward]. */
export const SELLER_HAND: Key[] = [
  [0, -0.05, -0.338, 0.427],
  [13, -0.056, -0.37, 0.417],
  [50, -0.137, -0.062, 0.566],
  [70, -0.112, -0.072, 0.556],
  [104, -0.019, -0.43, 0.35],
  [149, -0.017, -0.441, 0.346],
];
export const BUYER_HAND: Key[] = [
  [0, -0.018, -0.445, 0.331],
  [22, -0.032, -0.449, 0.326],
  [54, -0.142, -0.185, 0.594],
  [72, -0.124, -0.198, 0.596],
  [104, -0.053, -0.25, 0.533],
  [149, -0.052, -0.259, 0.536],
];
export const CHILD_HAND: Key[] = [
  [0, -0.101, 0.033, 0.552],
  [20, -0.104, 0.025, 0.568],
  [46, -0.116, 0.386, 0.668],
  [78, -0.117, 0.403, 0.671],
  [98, -0.117, 0.343, 0.646],
  [120, -0.112, 0.522, 0.602],
  [149, -0.111, 0.531, 0.601],
];

/** [frame, degrees] of each wrist towards the palm. */
export const SELLER_WRIST: Key[] = [
  [0, 12],
  [50, 8],
  [70, 8],
  [106, 22],
];
export const BUYER_WRIST: Key[] = [
  [0, 20],
  [54, 6],
  [74, 6],
  [106, 12],
];
export const CHILD_WRIST: Key[] = [[0, 0]];

/** [frame, 0 open to 1 pinched] */
export const SELLER_PINCH: Key[] = [
  [0, 1],
  [PASS + 2, 1],
  [PASS + 12, 0],
  [118, 0.15],
];
export const BUYER_PINCH: Key[] = [
  [0, 0.4],
  [34, 0],
  [48, 0],
  [PASS - 4, 1],
];

const base = {
  duration: DURATION,
  proportions: FEMALE,
  crouch: [[0, -0.02]] as Key[],
  gaze: [[0, 0, 0]] as Key[],
  face: [[0, 0, 0, 0]] as Key[],
  blinks: [],
};
const elbow: Key[] = [[0, 0.25, -0.9, -0.35]];

export const seller: Performance = {
  ...base,
  seed: 3,
  steps: standSteps([0, 0], 84),
  weight: [
    [14, -0.008, 0],
    [54, 0.035, 0],
    [72, 0.035, 0],
    [108, 0, 0],
  ],
  pelvisYaw: [[0, 84]],
  chestYaw: [
    [0, 78],
    [52, 72],
    [106, 80],
  ],
  chestLean: [
    [0, 2, 0],
    [14, 0.5, 0],
    [52, 8, 0],
    [72, 7, 0],
    [106, 2, 0],
  ],
  head: [
    [0, 86, 6, 0],
    [16, 86, 2, 0],
    [50, 86, 8, 0],
    [74, 86, 6, 0],
    [94, 86, 15, 0],
    [116, 86, 5, 0],
  ],
  arms: { L: relaxedArm(), R: { ...relaxedArm(), hand: SELLER_HAND, elbow } },
};

export const buyer: Performance = {
  ...base,
  seed: 8,
  steps: standSteps([0, 0], -84),
  weight: [
    [22, 0, 0],
    [56, -0.03, 0],
    [76, -0.025, 0],
    [110, 0, 0],
  ],
  pelvisYaw: [[0, -84]],
  chestYaw: [
    [0, -80],
    [56, -72],
    [108, -80],
  ],
  chestLean: [
    [0, 2, 0],
    [20, 2, 0],
    [56, 7, 0],
    [78, 5, 0],
    [110, 3, 0],
  ],
  head: [
    [0, -86, 3, 0],
    [30, -86, 7, 0],
    [66, -86, 5, 0],
    [86, -86, 14, 0],
    [104, -86, 10, 0],
    [124, -86, 16, 0],
  ],
  arms: { L: { ...relaxedArm(), hand: BUYER_HAND, elbow }, R: relaxedArm() },
};

export const child: Performance = {
  ...base,
  seed: 5,
  steps: standSteps([0, 0], -84),
  weight: [
    [18, 0, 0],
    [44, -0.03, 0],
    [100, -0.02, 0],
    [120, -0.045, 0],
  ],
  pelvisYaw: [[0, -84]],
  chestYaw: [[0, -76]],
  chestLean: [
    [0, 2, 0],
    [44, -4, 0],
    [96, -2, 0],
    [120, 1, 0],
  ],
  head: [
    [0, -86, 4, 0],
    [24, -86, 2, 0],
    [48, -86, -5, 0],
    [84, -86, -3, 0],
    [118, -86, 0, 0],
  ],
  arms: { L: { ...relaxedArm(), hand: CHILD_HAND, elbow }, R: relaxedArm() },
};
