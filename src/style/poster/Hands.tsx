/** Hands as flat planes: separate fingers, one dark plane where they curl. */
import React from "react";
import { C } from "./palette";
import type { P } from "./rig";

/** Heel of the gripping hand in its own frame, where the wrist joins. */
export const HEEL: readonly [P, P] = [
  [-50, 17],
  [-50, -15],
];

/**
 * Fist round a handle, seen from the back of the hand. The handle runs along x
 * through (0, 0): scoop side to the right, thumb on top.
 */
export const Fist: React.FC = () => (
  <>
    {/* Thumb lies along the handle */}
    <path d="M-14 -22L22 -20Q42 -18 44 -9Q43 -2 32 -2L-6 -2Z" fill={C.tan} />
    <path
      d="M-54 -15Q-36 -27 -14 -29Q14 -30 24 -20Q31 -12 30 0L27 17Q24 25 17 24Q13 29 4 27Q-1 31 -9 28Q-14 31 -21 27Q-28 26 -29 18L-54 17Z"
      fill={C.skin}
    />
    {/* Finger ends turn under the handle */}
    <path
      d="M29 9L27 17Q24 25 17 24Q13 29 4 27Q-1 31 -9 28Q-14 31 -21 27Q-28 26 -29 18L-28 11Z"
      fill={C.tan}
    />
    <path
      d="M16 -13L14 24M2 -14L0 27M-12 -13L-14 28"
      stroke={C.clay}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </>
);

/** Back of a hand reaching over a rim from behind; (0, 0) is on the rim. */
export const RimHand: React.FC = () => (
  <path d="M-29 12L-28 -8Q-20 -27 2 -29Q24 -27 28 -8L28 12Z" fill={C.tan} />
);

/** The same hand's fingers. Draw them after the thing it holds. */
export const RimFingers: React.FC = () => (
  <>
    <path
      d="M-29 -4H28V20Q27 28 21 28Q15 28 14 24Q13 33 6 33Q0 33 -1 27Q-2 34 -8 34Q-14 34 -15 27Q-17 31 -22 31Q-28 31 -29 24Z"
      fill={C.tan}
    />
    <path
      d="M14 2V24M-1 2V27M-15 2V27"
      stroke={C.clay}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </>
);

/** Ice scoop in the fist's frame: a wooden handle, then the cup. */
export const Scoop: React.FC<{
  /** Ice in the cup, 0 to 1. */
  load: number;
}> = ({ load }) => (
  <>
    <path d="M-38 -6H66V6H-38Z" fill={C.bark} />
    <g
      transform={`translate(134 0) scale(${load.toFixed(3)}) translate(-134 0)`}
    >
      <path d="M130 -34L154 -26L148 -8L170 4L150 20L130 34Z" fill={C.ice} />
      <path d="M130 4L170 4L150 20L130 34Z" fill={C.sea} />
    </g>
    <path d="M58 -13L68 -23L140 -35L135 35L68 21L58 11Z" fill={C.sea} />
    <path d="M58 1L137 5L135 35L68 21L58 11Z" fill={C.dusk} />
  </>
);
