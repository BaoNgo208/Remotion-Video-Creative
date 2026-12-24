import React from "react";
import { random } from "remotion";

export type XY = readonly [number, number];

const n = (v: number) => v.toFixed(1);

export const poly = (points: readonly XY[]) =>
  `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}Z`;

/** A hand-cut outline: straight edges broken into slightly uneven snips. */
export const cut = (points: readonly XY[], seed: string, jitter = 2.4) => {
  const out: XY[] = [];
  points.forEach(([x0, y0], i) => {
    const [x1, y1] = points[(i + 1) % points.length];
    const parts = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 38));
    for (let k = 0; k < parts; k++) {
      const t = k / parts;
      const j = (axis: string) =>
        (random(`${seed}-${i}-${k}-${axis}`) - 0.5) * jitter * 2;
      out.push([x0 + (x1 - x0) * t + j("x"), y0 + (y1 - y0) * t + j("y")]);
    }
  });
  return poly(out);
};

/**
 * A sheet of coloured paper: drop shadow on what lies below, a thin lit edge,
 * and grain that travels with `anchor` so it never swims.
 */
export const Paper: React.FC<{
  d: string;
  fill: string;
  anchor?: XY;
  lift?: number;
  id: string;
}> = ({ d, fill, anchor = [0, 0], lift = 5, id }) => (
  <g>
    <defs>
      <pattern
        id={`g-${id}`}
        href="#paper-grain"
        patternTransform={`translate(${n(anchor[0])} ${n(anchor[1])})`}
      />
    </defs>
    <path
      d={d}
      fill={fill}
      style={{
        filter: `drop-shadow(${lift}px ${lift * 1.4}px ${lift}px rgba(20,12,30,0.38))`,
      }}
    />
    <path d={d} fill={`url(#g-${id})`} />
    <path
      d={d}
      fill="none"
      stroke="#fff6e0"
      strokeOpacity={0.3}
      strokeWidth={1.6}
    />
  </g>
);

/** Shared grain tile; mount once per <svg>. */
export const Grain: React.FC = () => (
  <defs>
    <pattern
      id="paper-grain"
      width={96}
      height={96}
      patternUnits="userSpaceOnUse"
    >
      {Array.from({ length: 170 }, (_, i) => (
        <rect
          key={i}
          x={random(`gx${i}`) * 94}
          y={random(`gy${i}`) * 94}
          width={1 + random(`gw${i}`) * 2.4}
          height={1.1}
          fill={i % 2 ? "#ffffff" : "#2a1530"}
          opacity={0.13}
        />
      ))}
    </pattern>
  </defs>
);
