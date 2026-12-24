import { ramp, type Actor, type Look } from "../../../../style/angway/pen-wash";

export const LOOKS = {
  mother: {
    outfit: { main: "#cdb8e2", collar: "shirt", print: true },
    hair: "bun",
    old: true,
    glasses: true,
  },
  daughter: {
    outfit: { main: "#f3c66c", shade: "#cf8a45" },
    hair: "long",
  },
} satisfies Record<string, Look>;

/** The mother's finger lands on the button. */
export const TAP = 4.15;
export const press = (t: number) =>
  ramp(t, TAP - 0.04, TAP + 0.05) - ramp(t, TAP + 0.12, TAP + 0.3);
export const call = (t: number) => ramp(t, TAP + 0.25, TAP + 0.85);

const mother: Actor = {
  person: { at: [258, 590], half: 88, head: 1.1 },
  script: {
    seed: 6,
    left: {
      path: [
        [0, 284, 866, 4],
        [2.2, 284, 866, 4],
        [3.6, 290, 868, 4],
        [5.6, 286, 866, 4],
      ],
      shape: [[0, "rest"]],
      dir: [[0, 44]],
    },
    // The hand next to the phone hesitates, waits, then calls.
    right: {
      path: [
        [0, 412, 872, 5],
        [0.6, 418, 875, 3],
        [1.1, 410, 872, 5],
        [1.4, 392, 868, 5],
        [1.7, 378, 860, 0],
        [3.2, 378, 860, 0],
        [3.5, 402, 874, 8],
        [3.78, 426, 868, 12],
        [TAP, 440, 868, 6],
        [TAP + 0.12, 440, 868, 6],
        [4.65, 420, 868, 9],
        [4.95, 400, 870, 6],
        [5.6, 378, 860, 0],
        [8, 378, 860, 0],
      ],
      shape: [
        [0, "point"],
        [1.1, "point"],
        [1.45, "rest"],
        [3.2, "rest"],
        [3.6, "point"],
        [4.6, "point"],
        [4.95, "rest"],
      ],
      dir: [
        [0, 66],
        [1.1, 66],
        [1.7, 84],
        [3.2, 84],
        [TAP, 60],
        [4.7, 66],
        [5.6, 84],
      ],
    },
    lean: [
      [0, 0.6, 0],
      [3.4, 0.4, 0],
      [TAP, 1.8, 0],
      [5.2, 0.2, 0],
    ],
    head: [
      [0, 9, 0.6, 0],
      [0.8, 11, 0.8, 0],
      [1.7, 8, 0.5, 0.3],
      [3.2, 9, 0.7, 0.2],
      [TAP, 12, 1, 0],
      [4.9, 8, 0.4, 0],
      [5.8, 5, 0.2, 0.2],
      [8, 7, 0.3, 0.2],
    ],
    gaze: [
      [0, 0.7, 0.9],
      [6.0, 0.7, 0.9],
      [6.2, 0.8, 0.4],
    ],
    lids: [
      [0, 0.72],
      [4.3, 0.72],
      [4.8, 0.95],
      [6, 0.85],
    ],
    mouth: [
      [4.7, 0],
      [5.1, 0.6],
      [7, 0.45],
    ],
    brow: [
      [0, -0.3],
      [3.8, 0.1],
      [4.5, 0.2],
      [4.9, 1],
      [7, 0.5],
    ],
    blinks: [0.7, 2.4, 4.5, 6.4],
  },
};

/** She shows the button once, waits, and lets her mother do it. */
const daughter: Actor = {
  person: { at: [462, 540], half: 92, head: 1.1, facing: -1 },
  script: {
    seed: 7,
    // Around her mother's back: only the fingers show, on the far shoulder.
    left: {
      path: [[0, 216, 606, 190]],
      shape: [[0, "rest"]],
    },
    right: {
      path: [
        [0, 574, 860, 4],
        [1.3, 574, 860, 4],
        [1.75, 524, 806, 62],
        [2.2, 462, 866, 14],
        [2.42, 470, 852, 28],
        [2.65, 462, 866, 14],
        [2.9, 474, 846, 34],
        [3.45, 552, 832, 34],
        [3.8, 574, 860, 4],
        [8, 574, 860, 4],
      ],
      shape: [
        [0, "rest"],
        [1.75, "point"],
        [3.0, "point"],
        [3.5, "rest"],
      ],
      dir: [
        [0, 98],
        [1.3, 98],
        [2.1, 148],
        [2.9, 146],
        [3.8, 98],
      ],
    },
    lean: [
      [0, -0.8, 0],
      [1.4, -0.8, 0],
      [2.2, -2, 0],
      [3.6, -0.8, 0],
      [5, -1.8, 0],
    ],
    head: [
      [0, -8, 0.3, 0],
      [1.4, -7, 0.3, 0],
      [2.1, -10, 0.8, 0],
      [3.2, -8, 0.3, 0],
      [4.2, -9, 0.6, 0],
      [5.0, -13, 0.3, 0],
      [8, -12, 0.3, 0],
    ],
    gaze: [
      [0, 0.8, 0.3],
      [1.3, 0.8, 0.3],
      [1.6, 0.2, 0.9],
      [2.9, 0.2, 0.9],
      [3.2, 0.8, 0.3],
      [3.8, 0.3, 0.9],
      [4.8, 0.3, 0.9],
      [5.1, 0.8, 0.2],
    ],
    lids: [
      [0, 0.92],
      [1.3, 0.92],
      [1.7, 0.7],
      [2.9, 0.7],
      [3.2, 0.92],
      [3.9, 0.72],
      [4.8, 0.8],
      [5.2, 1],
    ],
    mouth: [
      [4.6, 0],
      [5.1, 0.5],
      [7, 0.35],
    ],
    blinks: [1.34, 3.0, 4.95, 6.9],
  },
};
export const cast = { mother, daughter };
