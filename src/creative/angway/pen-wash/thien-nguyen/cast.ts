import {
  mix,
  ramp,
  speech,
  track,
  type Actor,
  type Look,
  type P,
} from "../../../../style/angway/pen-wash";

const CREAM = "#fff3d6";

export const LOOKS = {
  cook: {
    outfit: { main: "#8fb4cf", shade: "#4f6f92", apron: CREAM },
    hair: "cap",
    cover: CREAM,
    man: true,
    old: true,
  },
  packer: {
    outfit: { main: "#ee9f86", shade: "#b85f4e", apron: CREAM },
    hair: "scarf",
    cover: "#6fa394",
  },
  girl: {
    outfit: { main: "#a9c48a", shade: "#5f8c4c", apron: CREAM },
    hair: "bob",
  },
} satisfies Record<string, Look>;

/** One scoop: dip in the pot, lift, carry, tip into the box, come back. */
const CYCLE = 3.5;
const START = 1.1;
export const scoops = (t: number) => {
  const c = (t + START) % CYCLE;
  const [x, y, up, tilt] = track(c, [
    [0, 118, 800, 44, 4],
    [0.35, 128, 812, 34, 12],
    [0.62, 146, 800, 50, 4],
    [1.05, 164, 762, 88, -4],
    [1.55, 200, 822, 72, -16],
    [1.9, 207, 852, 48, -42],
    [2.15, 206, 848, 50, -40],
    [2.75, 172, 768, 84, -8],
    [3.5, 118, 800, 44, 4],
  ]);
  const full = c > 0.5 && c < 1.86;
  const done = Math.floor((t + START) / CYCLE) + ramp(c, 1.8, 2.05);
  return { hand: [x, y, up] as const, tilt, full, rice: Math.min(1, done / 2) };
};

const cook: Actor = {
  person: { at: [138, 598], half: 90 },
  script: {
    seed: 1,
    left: { path: (t) => scoops(t).hand, shape: [[0, "grip"]], dir: [[0, 18]] },
    right: { path: [[0, 262, 856, 6]], shape: [[0, "rest"]], dir: [[0, 74]] },
    head: [
      [0, 8, 0.5, 0],
      [2.7, 8, 0.5, 0],
      [3.3, 3, 0, 0.7],
      [4.6, 3, 0, 0.7],
      [5.3, 9, 0.6, 0],
    ],
    gaze: [
      [0, 0.1, 0.9],
      [2.6, 0.1, 0.9],
      [2.9, 0.9, 0],
      [4.6, 0.9, 0],
      [4.9, 0.2, 0.9],
    ],
    lids: [
      [0, 0.66],
      [2.6, 0.66],
      [2.95, 0.95],
      [4.6, 0.95],
      [4.95, 0.66],
    ],
    blinks: [1.3, 2.62, 4.7, 6.4],
  },
};

/** How far each side of the lid is pressed down. */
export const lid = (t: number) => ({
  left: ramp(t, 0.35, 0.7),
  right: ramp(t, 0.95, 1.3),
});
const packer: Actor = {
  person: { at: [360, 566], half: 82 },
  script: {
    seed: 2,
    left: {
      path: [
        [0, 326, 850, 26],
        [0.3, 326, 844, 34],
        [0.7, 326, 858, 16],
        [1.5, 326, 858, 16],
        [2.1, 318, 862, 14],
        [2.6, 326, 858, 16],
        [7.5, 326, 858, 16],
      ],
      shape: [[0, "flat"]],
      dir: [[0, 62]],
    },
    right: {
      path: [
        [0, 406, 850, 26],
        [0.85, 406, 842, 36],
        [1.3, 406, 858, 16],
        [1.9, 406, 858, 16],
        [2.4, 414, 862, 14],
        [2.9, 406, 858, 16],
        [7.5, 406, 858, 16],
      ],
      shape: [[0, "flat"]],
      dir: [[0, 118]],
    },
    head: [
      [0, 6, 0.8, 0],
      [1.4, 6, 0.8, 0],
      [1.9, 3, 0, 0.8],
      [3.7, 3, 0, 0.8],
      [4.0, 5, 1, 0.8],
      [4.35, 2, -0.1, 0.8],
      [4.7, 4, 0.7, 0.8],
      [5.1, 3, 0, 0.8],
    ],
    gaze: [
      [0, 0, 0.9],
      [1.3, 0.2, 0.9],
      [1.6, 0.9, 0.2],
      [7, 0.9, 0.1],
    ],
    lids: [
      [0, 0.64],
      [1.3, 0.64],
      [1.65, 1],
    ],
    mouth: [
      [3.8, 0],
      [4.2, 0.4],
      [6, 0.3],
    ],
    blinks: [1.36, 3.5, 5.6],
  },
};

export const BAG: P = [584, 912];
const LOOPS: readonly [P, P] = [
  [BAG[0] - 25, BAG[1] - 58],
  [BAG[0] + 25, BAG[1] - 58],
];
/** Fingers close on the loops, cross, pull tight, let go. */
const TAKE = 1.5;
const LET_GO = 3.45;
export const cinch = (t: number) => ramp(t, 1.75, 2.75);
/** Where the two ends of the bag are, given the fingertips. */
export const ends = (t: number, left: P, right: P): readonly [P, P] => {
  const held = ramp(t, TAKE - 0.06, TAKE + 0.06);
  const gone = ramp(t, LET_GO, LET_GO + 0.3);
  const end = (i: 0 | 1, finger: P) =>
    mix(
      mix(LOOPS[i], finger, held),
      [BAG[0] + (i ? 31 : -31), BAG[1] - 45],
      gone,
    );
  return [end(0, left), end(1, right)];
};
/** The colour starts when the knot is tight. */
export const TIGHT = 2.75;

const girl: Actor = {
  person: { at: [584, 586], half: 82, facing: -1 },
  script: {
    seed: 3,
    // Steps in from the right and leans over the bag while she works.
    lean: [
      [0, -2, 34],
      [0.9, -1, 0],
      [1.5, -1.8, 0],
      [2.45, -1.8, 1],
      [2.75, 0.6, 1],
      [3.4, -0.4, 0],
      [4.2, 0, 0],
    ],
    left: {
      path: [
        [0, 566, 838, 6],
        [0.6, 536, 842, 2],
        [1.15, 542, 836, 34],
        [TAKE, 559, 853, 22],
        [1.8, 560, 844, 30],
        [2.15, 592, 846, 32],
        [2.4, 594, 858, 20],
        [2.75, 530, 846, 26],
        [3.0, 527, 846, 26],
        [LET_GO, 544, 862, 14],
        [3.8, 528, 852, 22],
        [4.2, 526, 866, 2],
        [7.5, 526, 866, 2],
      ],
      shape: [
        [0, "rest"],
        [TAKE, "pinch"],
        [LET_GO, "pinch"],
        [3.8, "rest"],
      ],
      dir: [
        [0, 80],
        [TAKE, 52],
        [2.4, 50],
        [2.75, 62],
        [LET_GO, 62],
        [4.2, 84],
      ],
    },
    right: {
      path: [
        [0, 652, 838, 6],
        [0.7, 634, 842, 2],
        [1.2, 628, 836, 34],
        [TAKE, 609, 853, 22],
        [1.8, 608, 846, 28],
        [2.15, 578, 862, 16],
        [2.4, 574, 866, 12],
        [2.75, 638, 846, 26],
        [3.0, 641, 846, 26],
        [LET_GO, 624, 862, 14],
        [3.85, 640, 852, 22],
        [4.25, 644, 866, 2],
        [7.5, 644, 866, 2],
      ],
      shape: [
        [0, "rest"],
        [TAKE, "pinch"],
        [LET_GO, "pinch"],
        [3.85, "rest"],
      ],
      dir: [
        [0, 100],
        [TAKE, 128],
        [2.4, 130],
        [2.75, 118],
        [LET_GO, 118],
        [4.25, 96],
      ],
    },
    head: [
      [0, -4, 0, 0.4],
      [0.9, -5, 0, 0.4],
      [1.4, -10, 0.9, 0],
      [2.4, -11, 1.1, 0],
      [2.8, -8, 0.7, 0],
      [3.3, -9, 0.8, 0],
      [3.9, -4, -0.2, 0.7],
      [4.6, -7, 0, 0.7],
      [7, -5, 0, 0.7],
    ],
    // Facing left, so + looks left toward the others.
    gaze: [
      [0, 0.8, 0.1],
      [0.9, 0.8, 0.1],
      [1.15, -0.1, 1],
      [3.4, -0.1, 1],
      [3.7, 0.8, 0],
    ],
    lids: [
      [0, 1],
      [0.9, 1],
      [1.25, 0.62],
      [3.4, 0.62],
      [3.75, 1],
    ],
    mouth: [
      ...speech(0.5, 1.0, 2),
      [3.6, 0],
      [4.0, 0.55],
      [5.8, 0.45],
      [6.6, 0.3],
    ],
    brow: [
      [0, 0.5],
      [1.1, 0],
      [3.5, 0],
      [3.9, 0.7],
      [5, 0.3],
    ],
    blinks: [1.02, 3.46, 5.3],
  },
};

export const cast = { cook, packer, girl };
