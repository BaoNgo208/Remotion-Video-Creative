import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { bakePerformance, keyed } from "../../../characters/human";
import type { HandPose } from "../Hand";
import { FarStalls, Fish, OilLamp, Tray } from "./Market";
import { MovingWoman } from "../MovingWoman";
import { figureAt } from "../rig";
import { SilkSheet } from "../SilkSheet";
import * as act from "./tending";

const LINES = [{ from: 0, text: "4 giờ sáng ở chợ cá." }];

/** Moving example: seven quiet seconds at the tray. */
export const SilkTending: React.FC = () => {
  const frame = Math.min(useCurrentFrame(), act.DURATION - 1);
  const poses = useMemo(() => bakePerformance(act.woman), []);
  const figure = figureAt(poses[frame], poses[0]);
  const hand = (side: "L" | "R"): HandPose => {
    const [angle, curl, spread] = keyed(
      side === "L" ? act.LEFT_POSE : act.RIGHT_POSE,
    )(frame);
    return { at: figure.arm(side).wrist, angle, curl, spread };
  };
  const [turn, open] = keyed(act.FACE)(frame);
  // The fish turns straight under her hand.
  const [r] = keyed([
    [16, -8],
    [38, -3],
  ])(frame);
  return (
    <SilkSheet lines={LINES}>
      <FarStalls />
      <OilLamp />
      <MovingWoman
        figure={figure}
        hands={{ L: hand("L"), R: hand("R") }}
        turn={turn}
        open={open}
      >
        <Tray>
          <Fish id="f1" x={250} y={926} r={r} />
          <Fish id="f2" x={470} y={936} r={7} />
          <Fish id="f3" x={350} y={950} r={-2} s={1.05} />
        </Tray>
      </MovingWoman>
    </SilkSheet>
  );
};
