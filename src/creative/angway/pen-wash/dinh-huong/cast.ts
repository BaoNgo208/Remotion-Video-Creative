import {
  clamp,
  ramp,
  track,
  type Actor,
  type Held,
  type Look,
} from "../../../../style/angway/pen-wash";

export const LOOK: Look = {
  outfit: { main: "#f7f0dc", shade: "#a99a8e", apron: "#6fa394" },
  hair: "short",
  man: true,
};

/** Writes three words, one after another, then a tick. */
const WRITE = [0.5, 1.15, 1.8, 2.35];
export const words = (t: number) =>
  WRITE.slice(0, 3).reduce((n, at) => n + clamp((t - at) / 0.45), 0);
export const TICK = 2.75;
export const tick = (t: number) => clamp((t - TICK) / 0.32);

const writing = (t: number) => {
  const [x, y, up] = track(t, [
    [0, 424, 842, 14],
    [0.4, 428, 840, 12],
    [0.5, 430, 842, 8],
    [0.95, 454, 841, 8],
    [1.05, 444, 844, 14],
    [1.15, 432, 854, 8],
    [1.6, 464, 853, 8],
    [1.7, 448, 856, 14],
    [1.8, 434, 866, 8],
    [2.25, 460, 865, 8],
    [2.5, 470, 850, 18],
    [TICK, 474, 856, 8],
    [2.87, 482, 865, 8],
    [3.07, 497, 847, 9],
    [3.45, 492, 838, 24],
    [4.1, 420, 850, 10],
    [8, 420, 850, 10],
  ]);
  // Small strokes of the pencil while it is on a word.
  const on = clamp(words(t) % 1 > 0 ? 1 : 0);
  return [x, y + on * Math.sin(t * 34) * 1.3, up] as const;
};

/** The glass around his hand: held low, so the coffee shows above it. */
export const GLASS: Held = [-34, -72, 14, 30];

/** He looks up, thinks it over, then lifts the glass to look at it. */
const owner: Actor = {
  person: { at: [384, 604], half: 96, head: 1.16 },
  script: {
    seed: 5,
    left: {
      path: writing,
      shape: [[0, "write"]],
      dir: [
        [0, 34],
        [3.1, 30],
        [4.1, 40],
      ],
    },
    // The first glass he made waits in his other hand.
    right: {
      path: [
        [0, 446, 772, 84],
        [1.7, 447, 769, 86],
        [3.6, 446, 772, 84],
        [4.0, 447, 777, 80],
        [4.8, 440, 736, 118],
        [5.3, 439, 733, 121],
        [6.2, 440, 735, 119],
        [6.9, 442, 746, 108],
        [8, 442, 746, 108],
      ],
      shape: [[0, "hold"]],
      dir: [
        [0, 184],
        [4.0, 183],
        [4.4, 189],
        [4.8, 198],
        [6.2, 198],
        [6.9, 190],
      ],
    },
    lean: [
      [0, 1.4, 0],
      [3.1, 1.6, 0],
      [3.7, -0.6, 0],
      [4.6, -1, 0],
      [8, -0.6, 0],
    ],
    head: [
      [0, 10, 0.8, 0],
      [1.0, 8, 0.8, 0],
      [1.7, 11, 0.9, 0],
      [2.9, 9, 1, 0],
      [3.4, 3, -0.2, 0.6],
      [3.9, 5, 0, 0.8],
      [4.6, 9, 0.5, 0.2],
      [5.8, 6, 0.4, 0.2],
      [6.5, 1, -0.3, 0.6],
      [8, 3, -0.2, 0.6],
    ],
    gaze: [
      [0, 0.3, 0.9],
      [2.4, 0.7, 0.9],
      [3.1, 0.7, 0.9],
      [3.3, 0.8, -0.2],
      [3.9, 0.9, 0.4],
      [4.4, 0.6, 0.8],
      [6.1, 0.6, 0.8],
      [6.35, 0.8, -0.1],
    ],
    lids: [
      [0, 0.66],
      [3.1, 0.66],
      [3.35, 1],
      [4.2, 0.95],
      [4.6, 0.78],
      [6.1, 0.78],
      [6.4, 1],
    ],
    mouth: [
      [6.2, 0],
      [6.6, 0.4],
    ],
    brow: [
      [0, -0.2],
      [3.1, -0.2],
      [3.5, 0.8],
      [4.6, 0.2],
      [6.4, 0.5],
    ],
    blinks: [1.02, 3.14, 4.25, 6.14, 7.4],
  },
  holds: { right: GLASS },
};
export const cast = { owner };

/** He tips the glass a little to look through it. */
export const glassTilt = (t: number) =>
  -5 * (ramp(t, 4.3, 5) - ramp(t, 6.2, 6.8));
