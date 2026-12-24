import React from "react";
import { INK, type P } from "./ink";

/**
 * One wash of colour: a base tone, then a darker pool along the edge and a
 * lifted light inside it. `id` must be unique in the picture.
 */
export const Wash: React.FC<{
  id: string;
  d: string;
  fill: string;
  pool?: string;
  lift?: string;
  /** Direction of the light plane, in pixels. */
  at?: P;
  soft?: number;
}> = ({
  id,
  d,
  fill,
  pool = INK,
  lift = "#f3dcae",
  at = [22, -26],
  soft = 18,
}) => (
  <g>
    <clipPath id={`w-${id}`}>
      <path d={d} />
    </clipPath>
    <path d={d} fill={fill} />
    <g clipPath={`url(#w-${id})`}>
      <path
        d={d}
        fill="none"
        stroke={pool}
        strokeWidth={soft * 1.8}
        opacity={0.42}
        style={{ filter: `blur(${soft}px)` }}
        transform={`translate(${-at[0] * 0.3} ${-at[1] * 0.3})`}
      />
      <path
        d={d}
        fill={lift}
        opacity={0.13}
        style={{ filter: `blur(${soft}px)` }}
        transform={`translate(${at[0]} ${at[1]})`}
      />
    </g>
  </g>
);
