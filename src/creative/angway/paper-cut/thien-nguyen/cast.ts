import { createPerformance, walkSteps } from "../../../../characters/human";
import { createCrowd, createPerson } from "../../../../crowd";

export const DURATION = 150;

// Main characters stand in front; the generator keeps their spots free.
export const front = createCrowd({
  seed: "volunteers-front",
  duration: DURATION,
  count: 3,
  area: { x: [-0.9, 0.45], z: [-0.1, 0.35] },
  actions: ["work", "talk"],
  spacing: 0.75,
  focus: [0, 1.5],
  avoid: [[1.05, 0.15]],
});

/** The one still missing: walks in and takes the free place. */
export const SPOT = [1.05, 0.15] as const;
export const ARRIVAL = { start: 26, settled: 100 };

const walk = walkSteps({
  from: [2.1, SPOT[1]],
  to: [SPOT[0], SPOT[1]],
  start: ARRIVAL.start,
  stepLength: 0.4,
  stepFrames: 22,
});
const person = createPerson("volunteers-new", 12, false);
export const newcomer = {
  look: person.look,
  worn: person.worn,
  performance: createPerformance(walk.yaw, {
    duration: DURATION,
    proportions: person.proportions,
    seed: 200,
    steps: walk.steps,
    weight: walk.weight,
  }),
};

export const middle = createCrowd({
  seed: "volunteers-middle",
  duration: DURATION,
  count: 7,
  first: 3,
  area: { x: [-1.8, 1.8], z: [-2.1, -0.9] },
  actions: ["stand", "talk", "look", "work"],
  spacing: 0.7,
  walkers: [{ z: -2.8, from: -2.6, to: 1.6 }],
});
