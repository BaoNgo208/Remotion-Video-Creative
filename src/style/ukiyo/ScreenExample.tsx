/** A complete shot: she comes home at night and her shadow is not her own. */
import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import {
  bakePerformance,
  createPerformance,
  FEMALE,
  walkSteps,
  type Performance,
} from "../../characters/human";
import { CastShadow } from "./CastShadow";
import { Petals } from "./Flora";
import { curve, SHADOW } from "./ink";
import { motionAt } from "./motion";
import { Room } from "./Room";
import { UkiyoPrint } from "./UkiyoPrint";
import { Woman } from "./Woman";

export const DURATION = 270;

const path = walkSteps({
  from: [0.84, 0],
  to: [0, 0],
  start: -20,
  stepLength: 0.168,
  stepFrames: 14,
});
const ARRIVE = Math.round(path.end);

export const walk: Performance = createPerformance(path.yaw, {
  duration: DURATION,
  proportions: FEMALE,
  steps: path.steps,
  weight: path.weight,
});

const HOLD = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CLAMP = { ...HOLD, easing: Easing.inOut(Easing.sin) } as const;
const EASE = { ...HOLD, easing: Easing.inOut(Easing.cubic) } as const;

const REACH = [132, 168] as const;
const TURN = [190, 200] as const;
const RECOIL = [201, 219] as const;

const reach = (frame: number) =>
  interpolate(frame, REACH, [0, 1], EASE) *
  interpolate(frame, RECOIL, [1, 0], {
    ...HOLD,
    easing: Easing.bezier(0.4, 0, 0.25, 1),
  });
const lean = (frame: number) =>
  interpolate(frame, REACH, [0, -12], EASE) +
  interpolate(
    frame,
    [RECOIL[0], RECOIL[0] + 11, RECOIL[0] + 42],
    [0, 26, 20],
    EASE,
  );

const LINES = [
  { from: 8, text: "Khuya, cô mới về tới phòng." },
  { from: 122, text: "Bóng trên vách không phải cô." },
  { from: RECOIL[0], text: "Và nó vừa quay lại nhìn." },
];

const FOX =
  "M40 60L58 20L60 -30L48 -72L62 -150L18 -100L2 -98L-22 -156L-30 -86L-46 -50L-78 -18L-118 6L-122 16L-104 24L-62 30L-34 48L-12 70Z";

const Tails: React.FC<{ wind: number }> = ({ wind }) => (
  <>
    {[0, 1, 2].map((i) => {
      const s = wind * (1.5 + i);
      return (
        <path
          key={i}
          d={curve(
            [
              [80, -330],
              [130 + i * 6, -330 - i * 50],
              [128 + s, -430 - i * 70],
              [92 + s * 1.5 + i * 8, -540 - i * 74],
              [150 + s * 1.5, -480 - i * 60],
              [182 + s, -370 - i * 40],
              [150, -270 - i * 16],
              [84, -260],
            ],
            true,
          )}
        />
      );
    })}
  </>
);

export const ScreenExample: React.FC = () => {
  const frame = useCurrentFrame();
  const poses = useMemo(() => bakePerformance(walk), []);
  // The flame gutters twice; each time it steadies, the shadow has changed.
  const dip = Math.max(
    interpolate(frame, [98, 106, 112, 124], [0, 1, 1, 0], CLAMP),
    interpolate(frame, [184, 191, 197, 207], [0, 1, 1, 0], CLAMP),
  );
  const glow =
    (1 - dip * 0.85) *
    (0.9 + Math.sin(frame * 0.7) * 0.05 + Math.sin(frame * 0.31) * 0.05);
  const fox = interpolate(frame, [104, 114], [0, 1], CLAMP);
  const facing = interpolate(frame, TURN, [1, -1], CLAMP);
  const tilt = interpolate(
    frame,
    [0, ARRIVE, 118, 138, RECOIL[0], RECOIL[0] + 12, DURATION],
    [2, 1, 1, -5, -6, 5, 3],
    CLAMP,
  );
  const gaze = interpolate(frame, [116, 128], [0, -1], CLAMP);
  const blink = [46, 126, 178, 236].reduce(
    (m, at) => Math.max(m, 1 - Math.abs(frame - at) / 4),
    0,
  );
  const wind = Math.sin(frame / 17) * 3 + dip * 5;
  const m = motionAt(poses, frame, { reach, lean, wind });

  return (
    <UkiyoPrint
      title="BÓNG TRÊN VÁCH"
      lines={LINES}
      push={interpolate(frame, [0, DURATION], [1, 1.035], CLAMP)}
      veil={0.12 + (1 - glow) * 0.38}
    >
      <Room
        frame={frame}
        glow={glow}
        x={m.x}
        shadow={
          <CastShadow
            m={m}
            tilt={tilt}
            at={[186, 1014]}
            change={fox}
            head={
              <path
                d={FOX}
                transform={`translate(5 0) scale(${facing} 1) translate(-5 0)`}
                stroke={SHADOW}
                strokeWidth={10}
                strokeLinejoin="round"
              />
            }
            extra={<Tails wind={wind} />}
          />
        }
      />
      <g transform={`translate(${440 + m.x} 1108)`}>
        <Woman
          m={m}
          tilt={tilt}
          gaze={gaze}
          lid={Math.max(0, blink)}
          wind={wind}
          breath={Math.sin(frame / 15) * 1.2}
        />
      </g>
      <Petals frame={frame} />
    </UkiyoPrint>
  );
};
