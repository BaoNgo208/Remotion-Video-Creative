import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import {
  bakePerformance,
  keyed,
  minJerk,
  type Performance,
} from "../../../characters/human";
import { BacklitFrame } from "../BacklitFrame";
import { PINCH } from "../Hand";
import * as act from "./handover";
import { CATCH, FarTown, IceTub, Stall } from "./Market";
import {
  BUYER_BUILD,
  CHILD_BUILD,
  MovingBuyer,
  MovingChild,
  MovingSeller,
  SELLER_BUILD,
} from "../MovingPeople";
import {
  add,
  type Build,
  figureAt,
  handAt,
  inHand,
  mix,
  type P,
  spin,
} from "../rig";
import { Shadow } from "../Shadow";

const LINES = [{ from: 0, text: "4 giờ sáng ở chợ cá." }];
/** String between the two hands. */
const GAP = 34;

const bake = (
  performance: Performance,
  build: Build,
  wrist: (frame: number) => number[],
  palm: 1 | -1,
) => {
  const poses = bakePerformance(performance);
  return poses.map((pose, i) => {
    const figure = figureAt(pose, poses[0], build);
    return { figure, hand: handAt(figure.arm, build, wrist(i)[0], palm) };
  });
};

/** 0 while the seller holds the string, 1 once the buyer does. */
const passed = (frame: number) => minJerk((frame - act.PASS + 4) / 8);

/** The fish hang from whoever holds them and swing a little late. */
const swing = (hold: P[]) => {
  let angle = 0;
  let speed = 0;
  return hold.map((_, i) => {
    const x = (k: number) => hold[Math.max(0, Math.min(hold.length - 1, k))][0];
    const push = (x(i + 1) - 2 * x(i) + x(i - 1)) * 900;
    for (let k = 0; k < 4; k++) {
      speed += (-34 * angle + push / 105 - 2.6 * speed) / 120;
      angle += speed / 120;
    }
    return (angle * 180) / Math.PI;
  });
};

/** Moving example: two fish change hands in 5 seconds. */
export const BacklitHandover: React.FC = () => {
  const frame = Math.min(useCurrentFrame(), act.DURATION - 1);
  const film = useMemo(() => {
    const seller = bake(act.seller, SELLER_BUILD, keyed(act.SELLER_WRIST), 1);
    const buyer = bake(act.buyer, BUYER_BUILD, keyed(act.BUYER_WRIST), -1);
    const child = bake(act.child, CHILD_BUILD, keyed(act.CHILD_WRIST), -1);
    const pivot = seller.map((s, i) =>
      mix(
        inHand(s.hand, PINCH),
        add(inHand(buyer[i].hand, PINCH), [0, -GAP]),
        passed(i),
      ),
    );
    return { seller, buyer, child, pivot, angle: swing(pivot) };
  }, []);
  const angle = film.angle[frame];
  const top = film.pivot[frame];
  // Hangs from the seller's hand, then sits in the buyer's.
  const knot = add(top, spin([0, GAP], [0, 0], angle * (1 - passed(frame))));
  // The free end of the string tips over when the seller lets go.
  const fall = minJerk((frame - act.PASS - 3) / 14);
  const end = add(
    knot,
    spin([0, -GAP * (1 - 0.45 * fall)], [0, 0], 150 * fall),
  );
  return (
    <BacklitFrame
      lines={LINES}
      behind={
        <>
          <FarTown />
          <Stall />
        </>
      }
    >
      <Shadow dx={-4}>
        <IceTub />
      </Shadow>
      <Shadow dx={0}>
        <path
          d={`M${end.join(" ")}Q${knot[0] + 10 * fall} ${knot[1] - 14} ${knot.join(" ")}`}
          fill="none"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <g
          transform={`translate(${knot.join(" ")}) rotate(${angle}) scale(0.94) translate(-391 -636)`}
        >
          <path d={CATCH.string} fill="none" strokeWidth={3} />
          <g strokeWidth={0}>
            {CATCH.fish.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      </Shadow>
      <Shadow dx={-4}>
        <MovingSeller
          {...film.seller[frame]}
          pinch={keyed(act.SELLER_PINCH)(frame)[0]}
        />
      </Shadow>
      <Shadow dx={4}>
        <MovingBuyer
          {...film.buyer[frame]}
          pinch={keyed(act.BUYER_PINCH)(frame)[0]}
        />
      </Shadow>
      <Shadow dx={3}>
        <MovingChild {...film.child[frame]} pinch={0} />
      </Shadow>
    </BacklitFrame>
  );
};
