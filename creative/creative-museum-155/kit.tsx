import React, { useId } from "react";
import {
  bakePerformance,
  type Performance,
  type Pose,
  type Projector,
  type Side,
} from "../../src/characters/human";

/** All scenery is in centimetres, Y down from the floor. */
export const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v < to; v += step) out.push(v);
  return out;
};
export const useSafeId = () => `k${useId().replace(/\W/g, "")}`;

const scaleAt = (p: Projector, z: number) =>
  p.point(1, 0, z)[0] - p.point(0, 0, z)[0];

/** Flattening of a horizontal circle at height h (m) and depth z. */
export const tiltAt = (p: Projector, h: number, z: number) =>
  (p.point(0, h, z + 0.05)[1] - p.point(0, h, z - 0.05)[1]) /
  (0.1 * scaleAt(p, z));

/** Stands a prop on a surface; the child receives the ellipse ratio there. */
export const At: React.FC<{
  p: Projector;
  x: number;
  h?: number;
  z: number;
  s?: number;
  children: (t: number) => React.ReactNode;
}> = ({ p, x, h = 0, z, s = 1, children }) => (
  <g
    transform={`${p.plane(z)} translate(${x * 100} ${-h * 100}) scale(${s})`}
  >
    {children(Math.max(0.17, tiltAt(p, h, z)))}
  </g>
);

/** Horizontal board in exact perspective, with its front edge. */
export const Slab: React.FC<{
  p: Projector;
  x0: number;
  x1: number;
  h: number;
  zb: number;
  zf: number;
  top: string;
  glow?: string;
  edge: string;
  lip: string;
  thick?: number;
  grain?: string;
}> = ({ p, x0, x1, h, zb, zf, top, glow, edge, lip, thick = 5, grain }) => {
  const id = useSafeId();
  const q = (x: number, z: number) =>
    p
      .point(x, h, z)
      .map((v) => v.toFixed(1))
      .join(" ");
  const quad = `M${q(x0, zb)}L${q(x1, zb)}L${q(x1, zf)}L${q(x0, zf)}Z`;
  return (
    <g>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={glow ?? top} />
        <stop offset=".45" stopColor={glow ?? top} />
        <stop offset="1" stopColor={top} />
      </linearGradient>
      <path d={quad} fill={`url(#${id})`} />
      {grain && (
        <path
          d={range(1, 8, 1)
            .map((i) => {
              const z = zb + ((zf - zb) * i) / 8;
              const inset = ((i * 37) % 11) * 0.03;
              return `M${q(x0 + inset, z)}L${q(x1 - ((i * 23) % 9) * 0.04, z)}`;
            })
            .join("")}
          stroke={grain}
          strokeWidth="1.6"
          opacity=".45"
        />
      )}
      <g transform={p.plane(zf)}>
        <rect
          x={x0 * 100}
          y={-h * 100}
          width={(x1 - x0) * 100}
          height={thick}
          fill={edge}
        />
        <rect
          x={x0 * 100}
          y={-h * 100}
          width={(x1 - x0) * 100}
          height={Math.min(1, thick * 0.2)}
          fill={lip}
        />
      </g>
    </g>
  );
};

/** Slow rising vapour. */
export const Steam: React.FC<{
  frame: number;
  w?: number;
  h?: number;
  y?: number;
  opacity?: number;
}> = ({ frame, w = 6, h = 16, y = 0, opacity = 0.34 }) => {
  const id = useSafeId();
  return (
    <g transform={`translate(0 ${y})`}>
      <filter id={id} x="-1.5" y="-.3" width="4" height="1.6">
        <feGaussianBlur stdDeviation={w * 0.075} />
      </filter>
      <g filter={`url(#${id})`}>
        {[-0.55, 0.05, 0.6].map((k, i) => {
          const life = (frame * 0.011 + i * 0.37) % 1;
          // A tapering ribbon that curls more the higher it climbs.
          const at = (u: number) => {
            const up = life * 0.45 + u * 0.55;
            return [
              k * w +
                Math.sin(up * 7 - frame * 0.055 + i * 2.1) * w * 0.34 * up,
              -h * up,
              w * 0.13 * Math.sin(Math.PI * u) * (0.6 + life),
            ];
          };
          const n = range(0, 13, 1).map((j) => at(j / 12));
          const d = `M${n
            .map(([x, v, r]) => `${(x - r).toFixed(2)} ${v.toFixed(2)}`)
            .join("L")}L${[...n]
            .reverse()
            .map(([x, v, r]) => `${(x + r).toFixed(2)} ${v.toFixed(2)}`)
            .join("L")}Z`;
          return (
            <path
              key={i}
              d={d}
              fill="#fff0d2"
              opacity={opacity * 1.5 * Math.sin(Math.PI * life)}
            />
          );
        })}
      </g>
    </g>
  );
};

const cache = new Map<Performance, Pose[]>();
/** Same baked poses as the shot, so props can follow a hand or a head. */
export const poseAt = (perf: Performance, frame: number): Pose => {
  let poses = cache.get(perf);
  if (!poses) {
    poses = bakePerformance(perf);
    cache.set(perf, poses);
  }
  return poses[Math.max(0, Math.min(Math.round(frame), poses.length - 1))];
};
export const palmAt = (perf: Performance, side: Side, frame: number) => {
  const arm = poseAt(perf, frame).arms[side];
  return arm.wrist
    .clone()
    .addScaledVector(arm.fingersDir, 0.085)
    .addScaledVector(arm.palm, 0.03);
};
/** Draw in centimetres around a world point. */
export const Hold: React.FC<{
  p: Projector;
  at: { x: number; y: number; z: number };
  rotate?: number;
  s?: number;
  children: React.ReactNode;
}> = ({ p, at, rotate = 0, s = 1, children }) => (
  <g
    transform={`${p.plane(at.z)} translate(${at.x * 100} ${-at.y * 100}) rotate(${rotate}) scale(${s})`}
  >
    {children}
  </g>
);

/** Felt hat worn by a character: nearly round, so it follows the head in 2D. */
export const Fedora: React.FC<{
  p: Projector;
  perf: Performance;
  frame: number;
}> = ({ p, perf, frame }) => {
  const pose = poseAt(perf, frame);
  const up = pose.headCenter
    .clone()
    .set(0, 0.096, -0.016)
    .applyQuaternion(pose.headQ)
    .add(pose.headCenter);
  const axis = pose.headCenter.clone().set(0, 1, 0).applyQuaternion(pose.headQ);
  const face = pose.headCenter.clone().set(0, 0, 1).applyQuaternion(pose.headQ);
  const roll = (Math.atan2(axis.x, axis.y) * 180) / Math.PI;
  const side = face.x;
  const long = 14.6 + 2 * Math.abs(side);
  return (
    <Hold p={p} at={up} rotate={roll}>
      <g strokeLinejoin="round" stroke="#2c1c29" strokeWidth=".55">
        <path
          d={`M${-long + side * 1.5} .4Q${-long * 0.5} -3.4 0 -3.2T${long + side * 1.5} .4Q${long * 0.6} 3.3 ${side * 3} 2.800T${-long + side * 1.5} .4z`}
          fill="#8f7a62"
        />
        <path
          d={`M-9.7 .8Q-10.4 -7 -7.6 -11.6Q-4 -14 ${side * 2} -11.8Q4.4 -14 7.6 -11.4Q10.4 -7 9.7 .8Q0 3.6 -9.7 .8z`}
          fill="#a08a6e"
        />
        <path
          d="M-9.8 .8Q-10.1 -1.6 -9.8 -3.6Q0 -1 9.8 -3.6Q10.1 -1.6 9.8 .8Q0 3.6 -9.8 .8z"
          fill="#4a333b"
        />
      </g>
      <path
        d="M4.6 -12.4Q8.6 -11 9.5 -4Q6.600 -2.900 4.4 -2.700Q6 -8 4.6 -12.400z"
        fill="#6d5a50"
        opacity=".6"
      />
      <path
        d="M-7.400 -9.500Q-5.500 -12.400 -2.500 -12"
        stroke="#d8c39c"
        strokeWidth=".8"
        fill="none"
        strokeLinecap="round"
      />
    </Hold>
  );
};
