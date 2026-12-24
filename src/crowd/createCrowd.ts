/**
 * Generates a cast of different-looking people with short looping actions.
 * The same seed always gives the same crowd.
 */
import { random } from "remotion";
import {
  createPerformance,
  relaxedArm,
  standSteps,
  walkSteps,
  type ArmTrack,
  type Key,
  type Performance,
  type Look,
  type WornProp,
} from "../characters/human";
import { createPerson } from "./people";

export type CrowdAction = "stand" | "talk" | "look" | "work";

export type CrowdMember = {
  performance: Performance;
  look: Look;
  worn: WornProp[];
};

export type CrowdOptions = {
  seed: string;
  /** Frames at 30 fps. */
  duration: number;
  /** Standing people. */
  count: number;
  /**
   * Wardrobe position of the first person. When a scene uses several calls,
   * pass the number already made so that outfits do not repeat.
   */
  first?: number;
  /** Floor rectangle in metres, [min, max]. z is negative away from camera. */
  area: { x: readonly [number, number]; z: readonly [number, number] };
  /** Where people tend to face, [x, z]. Default: toward the camera side. */
  focus?: readonly [number, number];
  actions?: readonly CrowdAction[];
  /** Metres kept between neighbours. */
  spacing?: number;
  /** One passer-by per lane. Keep lanes outside `area` so nobody collides. */
  walkers?: readonly { z: number; from: number; to: number }[];
  /** Keep these floor spots free, e.g. for the main characters. */
  avoid?: readonly (readonly [number, number])[];
};

/** Frames of each beat of a repeating action, offset per person. */
const beats = (duration: number, period: number, offset: number) => {
  const list: number[] = [];
  for (let t = offset + 8; t + period * 0.8 < duration; t += period) {
    list.push(Math.round(t));
  }
  return list;
};

const HANG = [0.14, -0.965, 0.07] as const;

const gesture = (starts: readonly number[], reach: readonly number[]) => {
  const hand: Key[] = [[0, ...HANG]];
  for (const t of starts) {
    hand.push(
      [t, ...HANG],
      [t + 16, reach[0], reach[1], reach[2]],
      [t + 30, reach[0] * 0.7, reach[1] + 0.06, reach[2]],
      [t + 46, ...HANG],
    );
  }
  return hand;
};

const act = (
  action: CrowdAction,
  heading: number,
  duration: number,
  r: (key: string) => number,
): Partial<Performance> => {
  const offset = r("offset") * 30;
  const head: Key[] = [[0, heading, 0, 0]];
  const arms: Record<"L" | "R", ArmTrack> = {
    L: relaxedArm(),
    R: relaxedArm([[0, 0]], 0.92),
  };
  const out: Partial<Performance> = { head, arms };
  if (action === "talk") {
    const side = r("hand") < 0.5 ? "L" : "R";
    const starts = beats(duration, 70, offset);
    arms[side] = { ...arms[side], hand: gesture(starts, [0.2, -0.55, 0.5]) };
    for (const t of starts) {
      head.push([t + 14, heading + 6, 6, 3], [t + 34, heading - 4, -2, -2]);
    }
    out.face = [[0, 0.1, 0.5, 0]];
  } else if (action === "look") {
    beats(duration, 55, offset).forEach((t, i) => {
      const turn = (i % 2 ? -1 : 1) * (18 + r("turn") * 22);
      head.push([t + 16, heading + turn, 2, 0], [t + 36, heading + turn, 2, 0]);
    });
  } else if (action === "work") {
    for (const side of ["L", "R"] as const) {
      const hand: Key[] = [[0, 0.1, -0.7, 0.5]];
      beats(duration, 36, offset + (side === "R" ? 9 : 0)).forEach((t) => {
        hand.push([t + 10, 0.02, -0.62, 0.62], [t + 26, 0.14, -0.74, 0.48]);
      });
      arms[side] = { ...arms[side], hand, elbow: [[0, 0.9, -0.2, -0.6]] };
    }
    out.chestLean = [[0, 15, 0]];
    out.head = [[0, heading, 14, 0]];
    out.gaze = [[0, 0, -0.4]];
  }
  return out;
};

export const createCrowd = (options: CrowdOptions): CrowdMember[] => {
  const {
    seed,
    duration,
    count,
    first = 0,
    area,
    focus = [0, 3],
    actions = ["stand", "talk", "look"],
    spacing = 0.6,
    walkers = [],
    avoid = [],
  } = options;
  const taken: (readonly [number, number])[] = [...avoid];
  const members: CrowdMember[] = [];

  for (let i = 0; i < count; i++) {
    const r = (key: string) => random(`${seed}-${i}-${key}`);
    let spot: [number, number] | null = null;
    for (let attempt = 0; attempt < 40 && !spot; attempt++) {
      const x = area.x[0] + r(`x${attempt}`) * (area.x[1] - area.x[0]);
      const z = area.z[0] + r(`z${attempt}`) * (area.z[1] - area.z[0]);
      if (taken.every(([a, b]) => Math.hypot(a - x, b - z) >= spacing)) {
        spot = [x, z];
      }
    }
    // The area is full: fewer people is better than people inside each other.
    if (!spot) continue;
    taken.push(spot);
    const toFocus =
      (Math.atan2(focus[0] - spot[0], focus[1] - spot[1]) * 180) / Math.PI;
    const heading = toFocus + (r("heading") - 0.5) * 40;
    const action = actions[Math.floor(r("action") * actions.length)];
    const { look, proportions, worn } = createPerson(seed, first + i, true);
    const sway = 0.012 + r("sway") * 0.014;
    const phase = 20 + Math.round(r("phase") * 30);
    const weight: Key[] = [];
    for (let t = phase, n = 0; t < duration; t += 48, n++) {
      weight.push([t, spot[0] + (n % 2 ? -sway : sway), spot[1]]);
    }
    members.push({
      look,
      worn,
      performance: createPerformance(heading, {
        duration,
        proportions,
        seed: i + 1,
        steps: standSteps(spot, heading),
        weight,
        blinks: [20, 95, 170, 262, 350].map(
          (b) => b + Math.round(r("blink") * 40),
        ),
        ...act(action, heading, duration, r),
      }),
    });
  }

  walkers.forEach((lane, i) => {
    const r = (key: string) => random(`${seed}-walker${i}-${key}`);
    const walk = walkSteps({
      from: [lane.from, lane.z],
      to: [lane.to, lane.z],
      start: -Math.round(r("start") * 12),
      stepLength: 0.48 + r("stride") * 0.08,
      stepFrames: 16 + Math.round(r("pace") * 3),
    });
    const { look, proportions, worn } = createPerson(
      `${seed}-walk`,
      first + count + i,
      false,
    );
    members.push({
      look,
      worn,
      performance: createPerformance(walk.yaw, {
        duration,
        proportions,
        seed: 100 + i,
        steps: walk.steps,
        weight: walk.weight,
        arms: {
          L: relaxedArm([[0, 1]]),
          R: relaxedArm([[0, 1]], 0.9),
        },
      }),
    });
  });

  return members;
};
