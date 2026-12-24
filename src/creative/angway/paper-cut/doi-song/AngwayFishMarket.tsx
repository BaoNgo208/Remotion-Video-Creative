import React, { useMemo } from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Vector3 } from "three";
import {
  bakePerformance,
  gripMatrix,
  type Pose,
  type Projector,
} from "../../../../characters/human";
import {
  PaperShot,
  cut,
  doiSong,
  Paper,
  type XY,
} from "../../../../style/angway/paper-cut";
import { dress, lens } from "../../../../style/museum";
import { DURATION, iceWorker } from "./performance";
import { createScoop, MOUTH } from "./scoop";

// The museum's own drawing of people; only the setting is cut paper.
const SELLER = dress({
  build: "female",
  garment: "apron",
  main: "#c25a42",
  accent: "#3f6b5e",
  trousers: "#2f3d5c",
  shoe: "#2b2630",
  haircut: "bob",
});

/** World position of the scoop's mouth for a pose. */
const scoopMouth = (pose: Pose) =>
  new Vector3(MOUTH, 0, 0).applyMatrix4(
    gripMatrix(pose.arms.R, "R", "handle", SELLER.handScale),
  );

// [frame, value]: whether the scoop carries ice.
const TILT = [0, 38, 44, 64, 70, 108, 114, 128, 134, 180];
const LOAD = [0, 0, 1, 1, 0, 0, 1, 1, 0, 0];
/** Frames at which the blade tips over the fish. */
const POURS = [66, 130];

const ICE = "M0 -3l4 1 1 4 -5 2 -3 -4z";

const sheet = (points: XY[], seed: string) => cut(points, seed);
const rect = (x: number, y: number, w: number, h: number, seed: string) =>
  sheet(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    seed,
  );

const LINES = [
  { from: 8, text: "4 giờ sáng ở chợ cá." },
  { from: 96, text: "Đá phải đầy trước khi chợ đông." },
];

const camera = (frame: number) => {
  const push = interpolate(frame, [0, DURATION], [0, 1], {
    extrapolateRight: "clamp",
  });
  return lens(-0.07, 1.72 - push * 0.16, -0.16 + push * 0.08, doiSong.eye);
};

export const AngwayFishMarket: React.FC = () => {
  const poses = useMemo(() => bakePerformance(iceWorker), []);
  const scoop = useMemo(createScoop, []);
  scoop.ice.visible = interpolate(useCurrentFrame(), TILT, LOAD) > 0.5;

  const backdrop = (p: Projector, frame: number) => (
    <>
      {/* Sky and far roofs */}
      <g transform={p.plane(-2.4)}>
        <circle cx={110} cy={-300} r={26} fill="#ffe3a3" />
        <circle cx={122} cy={-308} r={24} fill="#1f3054" />
        {Array.from({ length: 26 }, (_, i) => (
          <circle
            key={i}
            cx={-200 + random(`sx${i}`) * 400}
            cy={-340 + random(`sy${i}`) * 130}
            r={0.8 + random(`sr${i}`)}
            fill="#dfe8ff"
            opacity={0.45 + 0.35 * Math.sin(frame / 14 + i)}
          />
        ))}
        <Paper
          id="roofs"
          d={sheet(
            [
              [-260, -170],
              [-170, -222],
              [-96, -176],
              [-40, -206],
              [30, -168],
              [96, -230],
              [170, -182],
              [260, -214],
              [260, 0],
              [-260, 0],
            ],
            "roofs",
          )}
          fill="#2b3f68"
        />
      </g>

      {/* Stall wall, awning and stacked crates */}
      <g transform={p.plane(-1.1)}>
        <Paper
          id="wall"
          d={rect(-200, -172, 400, 172, "wall")}
          fill="#46557a"
        />
        {[-150, -92, -34, 24, 82, 140].map((x) => (
          <path key={x} d={`M${x} -170V0`} stroke="#35436a" strokeWidth={3} />
        ))}
        <Paper id="post-l" d={rect(-128, -236, 9, 236, "pl")} fill="#6b4632" />
        <Paper id="post-r" d={rect(112, -236, 9, 236, "pr")} fill="#6b4632" />
        <Paper
          id="awning"
          d={sheet(
            [
              [-160, -268],
              [160, -280],
              [168, -232],
              [-168, -220],
            ],
            "awning",
          )}
          fill="#b8513c"
        />
        {Array.from({ length: 9 }, (_, i) => (
          <Paper
            key={i}
            id={`flap-${i}`}
            d={`M${-166 + i * 37} ${-221 - i * 1.3}h37q-4 26 -18 26t-19 -26z`}
            fill={i % 2 ? "#f1dfbc" : "#b8513c"}
            lift={3}
          />
        ))}
        {[
          [52, -46],
          [60, -90],
          [-118, -46],
        ].map(([x, y], i) => (
          <g key={i}>
            <Paper
              id={`box-${i}`}
              d={rect(x, y, 66, 44, `box${i}`)}
              fill="#c9d9dc"
            />
            <Paper
              id={`lid-${i}`}
              d={rect(x - 3, y, 72, 10, `lid${i}`)}
              fill="#5f8fa3"
              lift={2}
            />
          </g>
        ))}
      </g>

      {/* Hanging lamp */}
      <g transform={p.plane(-0.5)}>
        <g transform={`rotate(${Math.sin(frame / 26) * 1.6} 14 -300)`}>
          <path d="M14 -300V-214" stroke="#1a1624" strokeWidth={2} />
          <circle cx={14} cy={-198} r={62} fill="#ffd27a" opacity={0.1} />
          <circle cx={14} cy={-198} r={34} fill="#ffd27a" opacity={0.18} />
          <circle cx={14} cy={-199} r={9} fill="#fff0c2" />
          <Paper id="shade" d="M-4 -204Q14 -230 32 -204Z" fill="#3f6b5e" />
        </g>
      </g>

      {/* Wet ground */}
      <g transform={p.plane(0)}>
        <Paper
          id="ground"
          d={rect(-200, -4, 400, 130, "ground")}
          fill="#59647a"
        />
        {[
          [-70, 14, 46],
          [40, 30, 60],
          [-10, 48, 34],
        ].map(([x, y, w], i) => (
          <path
            key={i}
            d={`M${x} ${y}h${w}`}
            stroke="#aab9d0"
            strokeOpacity={0.45}
            strokeWidth={3}
            strokeLinecap="round"
          />
        ))}
        <ellipse cx={-22} cy={0} rx={34} ry={6} fill="#1b1a2c" opacity={0.4} />
      </g>
    </>
  );

  const foreground = (p: Projector, frame: number) => {
    const pose = poses[Math.min(frame, poses.length - 1)];
    const head = (x: number, y: number, z: number) => {
      const v = new Vector3(x, y, z)
        .applyQuaternion(pose.headQ)
        .add(pose.headCenter);
      return p.point(v.x, v.y, v.z).join(" ");
    };
    const cm = p.unit / 100;
    // The tub stands under the spot where the blade dips.
    const dip = scoopMouth(poses[33]);
    const [tubX, tubY] = p.point(dip.x, dip.y - 0.02, dip.z);
    const [, tubFloor] = p.point(dip.x, 0, dip.z);
    const tub = `translate(${tubX} ${tubY}) scale(${cm})`;
    return (
      <>
        <Paper
          id="hat"
          d={`M${head(-0.2, 0.048, 0)}L${head(0, 0.2, -0.01)}L${head(0.2, 0.048, 0)}Q${head(0, 0.02, 0.15)} ${head(-0.2, 0.048, 0)}Z`}
          fill="#e8c983"
          anchor={p.point(
            pose.headCenter.x,
            pose.headCenter.y,
            pose.headCenter.z,
          )}
        />
        {/* Work table: fish on ice and the ice tub */}
        <g transform={`${p.plane(0.34)} translate(0 13)`}>
          <Paper id="leg-a" d={rect(-14, -66, 7, 68, "la")} fill="#5d3d2c" />
          <Paper id="leg-b" d={rect(72, -66, 7, 68, "lb")} fill="#5d3d2c" />
          <Paper
            id="tray"
            d={sheet(
              [
                [2, -92],
                [80, -94],
                [76, -76],
                [6, -74],
              ],
              "tray",
            )}
            fill="#c9d9dc"
          />
          {Array.from({ length: 22 }, (_, i) => {
            const x = 6 + random(`ix${i}`) * 66;
            const y = -92 - random(`iy${i}`) * 6;
            // More ice lands on the fish after each scoop.
            const show = i < 11 || frame > (i < 17 ? 78 : 142);
            return show ? (
              <path
                key={i}
                d={`M${x} ${y}l6 -3 4 6 -7 4z`}
                fill={i % 3 ? "#eef8fa" : "#cfe6ee"}
              />
            ) : null;
          })}
          {[
            [26, -86],
            [48, -83],
          ].map(([x, y], i) => (
            <g key={i}>
              <Paper
                id={`fish-${i}`}
                d={`M${x - 16} ${y}q16 -11 34 -1l8 -7v15l-8 -6q-18 11 -34 -1z`}
                fill={i ? "#7f9db3" : "#90aebc"}
                lift={1.5}
              />
              <circle cx={x - 10} cy={y - 2} r={1.6} fill="#1f3054" />
            </g>
          ))}
          <Paper
            id="table"
            d={rect(-20, -76, 106, 12, "table")}
            fill="#8a5d41"
          />
        </g>

        {/* Tub: back rim and ice, then the scoop, then the front wall */}
        <g transform={tub}>
          <Paper
            id="tub-back"
            d="M-21 -3Q0 -10 21 -3L19 6H-19Z"
            fill="#2c5270"
          />
          <path d="M-19 2l5 -8 8 3 7 -7 8 6 6 -3 5 9z" fill="#eef8fa" />
        </g>

        <g transform={tub}>
          <Paper
            id="tub-front"
            d="M-22 -1Q0 6 22 -1L17 26H-17Z"
            fill="#3d6f93"
          />
          <path
            d="M-20 8Q0 14 20 8"
            fill="none"
            stroke="#f6ead0"
            strokeWidth={2}
          />
        </g>
        <Paper
          id="stool"
          d={rect(
            tubX - 14 * cm,
            tubY + 25 * cm,
            28 * cm,
            Math.max(0, tubFloor - tubY - 25 * cm),
            "stool",
          )}
          fill="#5d3d2c"
        />

        {/* Ice pouring from the blade onto the fish */}
        {POURS.flatMap((start) => {
          const from = scoopMouth(poses[start]);
          const [x, y] = p.point(from.x, from.y, from.z);
          return Array.from({ length: 9 }, (_, i) => {
            const t = frame - start - i * 0.9;
            if (t < 0 || t > 11) return null;
            const dx = random(`pour${start}-${i}`) * 9 - 2 + t * 0.9;
            const dy = -1 + random(`fall${start}-${i}`) * 5 + t * t * 0.14;
            return (
              <path
                key={`${start}-${i}`}
                d={ICE}
                fill="#f4fbfd"
                stroke="#8fb4c6"
                strokeWidth={0.6}
                transform={`translate(${x + dx * cm} ${y + dy * cm}) scale(${cm * 0.9}) rotate(${t * 22 + i * 40})`}
              />
            );
          });
        })}
      </>
    );
  };

  return (
    <PaperShot
      variant={doiSong}
      camera={camera}
      cast={[
        {
          look: SELLER,
          performance: iceWorker,
          held: [{ side: "R", grip: "handle", object: scoop.root }],
        },
      ]}
      backdrop={backdrop}
      foreground={foreground}
      lines={LINES}
    />
  );
};
