import React from "react";
import { interpolate } from "remotion";
import {
  createPerformance,
  FEMALE,
  relaxedArm,
  standSteps,
  type Key,
  type Performance,
} from "../../../../characters/human";
import {
  PaperShot,
  ChoiceCard,
  cut,
  dinhHuong,
  Paper,
} from "../../../../style/angway/paper-cut";
import { dress, lens } from "../../../../style/museum";

export const DURATION = 150;

const LOOK = dress({
  build: "female",
  garment: "sweater",
  main: "#3d6f93",
  accent: "#f1dfc2",
  trousers: "#3a3440",
  haircut: "bob",
});

const HANG = [0.14, -0.965, 0.07] as const;
const POINT = [0.72, -0.3, 0.42] as const;

// Weigh one side, then the other, then point at the choice (screen right,
// which is their own left).
export const chooser: Performance = createPerformance(0, {
  duration: DURATION,
  proportions: FEMALE,
  seed: 7,
  steps: standSteps([0, 0], 0),
  head: [
    [0, 0, 0, 0],
    [18, 0, 0, 0],
    [34, -30, 4, -3],
    [52, -30, 4, -3],
    [68, 30, 4, 3],
    [86, 30, 4, 3],
    [104, 6, 0, 2],
    [150, 6, 0, 2],
  ],
  face: [
    [0, 0, 0, 0],
    [96, 0, 0, 0],
    [116, 0.1, 0.7, 0],
  ],
  arms: {
    L: {
      ...relaxedArm(),
      hand: [
        [0, ...HANG],
        [88, ...HANG],
        [112, ...POINT],
        [150, ...POINT],
      ] as Key[],
      fingers: [
        [0, 0.2, 0.25, 0.3, 0.35, 0.4],
        [88, 0.2, 0.25, 0.3, 0.35, 0.4],
        [108, 0.6, 0, 0.85, 0.9, 0.9],
      ],
    },
    R: relaxedArm([[0, 0]], 0.92),
  },
});

const Phone: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-8} y={-15} width={16} height={28} rx={3} fill={dinhHuong.ink} />
    <rect x={-6} y={-11} width={12} height={19} fill="#cfe6ee" />
  </g>
);

export const AngwayOrientation: React.FC = () => (
  <PaperShot
    variant={dinhHuong}
    camera={lens(0, 1.9, -0.65, dinhHuong.eye)}
    cast={[{ look: LOOK, performance: chooser }]}
    lines={[
      { from: 8, text: "Dạy mẹ gọi video thế nào?" },
      { from: 100, text: "Để mẹ tự cầm máy." },
    ]}
    backdrop={(p, frame) => {
      const picked = interpolate(frame, [104, 120], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <>
          <g transform={p.plane(-0.6)}>
            <Paper
              id="wall"
              d={cut(
                [
                  [-200, -215],
                  [200, -215],
                  [200, 0],
                  [-200, 0],
                ],
                "wall",
              )}
              fill={dinhHuong.far}
            />
          </g>
          <g transform={p.plane(-0.3)}>
            <ChoiceCard
              id="left"
              x={-62}
              y={-174}
              label="Làm hộ mẹ"
              dimmed={picked}
            >
              <Phone x={0} />
              <path
                d="M-19 2h11M19 2h-11"
                stroke={dinhHuong.accent}
                strokeWidth={3}
              />
            </ChoiceCard>
            <ChoiceCard
              id="right"
              x={62}
              y={-174}
              label="Mẹ tự bấm"
              picked={picked}
            >
              <Phone x={0} />
              <circle cy={0} r={4} fill={dinhHuong.accent} />
            </ChoiceCard>
          </g>
          <g transform={p.plane(0)}>
            <Paper
              id="floor"
              d={cut(
                [
                  [-220, -2],
                  [220, -2],
                  [220, 160],
                  [-220, 160],
                ],
                "floor",
              )}
              fill={dinhHuong.ground}
            />
          </g>
        </>
      );
    }}
  />
);
