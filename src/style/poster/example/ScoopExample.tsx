import React, { useMemo } from "react";
import { random, useCurrentFrame } from "remotion";
import { bakePerformance } from "../../../characters/human";
import {
  Awning,
  BucketFront,
  BucketIce,
  Fish,
  IceBed,
  Lamp,
  LampBeam,
  NightTown,
  Table,
} from "./Market";
import { C } from "../palette";
import { PosterFrame } from "../PosterFrame";
import { RimFingers } from "../Hands";
import { add, figureAt, gripAt, spin } from "../rig";
import { DURATION, loadAt, POUR, scooping, tiltAt } from "./scooping";
import { Worker } from "../Worker";

const LINES = [{ from: 0, text: "4 giờ sáng ở chợ cá." }];
/** The worker stands this far left of the still drawing. */
const LEFT = -130;
/** On the bucket's rim, in the worker's own pixels. */
const HOLD = [628, 867] as const;
const BUCKET = "translate(438 984) scale(0.85) translate(-129 -984)";

/** Flat shards that fall from the scoop and stay on the fish. */
const SHARDS = Array.from({ length: 9 }, (_, i) => ({
  start: POUR + i * 1.3,
  x: 548 + ((i * 5) % 9) * 17,
  rest: [836, 884, 826, 872, 842, 890, 830, 878, 850][i],
  turn: random(`turn${i}`) * 90,
  size: 1 + random(`size${i}`) * 0.45,
  tone: i % 3 ? C.ice : C.sea,
}));

/** Moving example: one scoop of ice in 4 seconds. */
export const PosterScoop: React.FC = () => {
  const frame = useCurrentFrame();
  const poses = useMemo(() => bakePerformance(scooping), []);
  const pose = poses[Math.min(frame, DURATION - 1)];
  const figure = figureAt(pose, poses[0]);
  return (
    <PosterFrame lines={LINES}>
      <NightTown />
      <LampBeam />
      <Awning />
      <Lamp />
      <g transform={BUCKET}>
        <BucketIce />
      </g>
      <g transform={`translate(${LEFT} 0)`}>
        <Worker
          figure={figure}
          tilt={tiltAt(frame)[0]}
          load={loadAt(frame)[0]}
          hold={HOLD}
          blink={pose.blink}
        />
      </g>
      <IceBed />
      <Fish x={626} y={852} r={-6} />
      <Fish x={606} y={908} s={0.92} r={2} />
      {SHARDS.map((shard, i) => {
        const age = frame - shard.start;
        if (age < 0) return null;
        const from = Math.round(shard.start);
        const arm = figureAt(poses[from], poses[0]).arm("R");
        const tilt = tiltAt(from)[0];
        const [x0, y0] = add(gripAt(arm, tilt), spin([146, 0], [0, 0], tilt));
        const land = Math.sqrt((shard.rest - y0) / 0.62);
        const t = Math.min(age, land);
        return (
          <path
            key={i}
            transform={`translate(${x0 + LEFT + (t / land) * (shard.x - x0 - LEFT)} ${y0 + 0.62 * t * t}) rotate(${shard.turn + t * 9}) scale(${shard.size})`}
            d="M-14 8L-4 -14L16 -2L8 12Z"
            fill={shard.tone}
          />
        );
      })}
      <Table />
      <g transform={BUCKET}>
        <BucketFront />
      </g>
      <g transform={`translate(${HOLD[0] + LEFT} ${HOLD[1]})`}>
        <RimFingers />
      </g>
    </PosterFrame>
  );
};
