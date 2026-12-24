/** Her shadow on a wall. Give `head` to let it become something else. */
import React from "react";
import { Hand } from "./Hand";
import { curve, SHADOW } from "./ink";
import { bodyWarp, handAt, type Motion } from "./motion";
import { FACE, hairSilhouette, silhouette } from "./Woman";

export const CastShadow: React.FC<{
  m: Motion;
  tilt: number;
  /** Where her feet fall in the shadow when `m.x` is 0. */
  at: readonly [number, number];
  scale?: number;
  /** 0 is her own shadow, 1 has the other `head` and `extra`. */
  change?: number;
  /** Drawn around her head's origin, filled with the shadow colour. */
  head?: React.ReactNode;
  /** Drawn around her feet, such as tails or wings. */
  extra?: React.ReactNode;
}> = ({ m, tilt, at, scale = 0.84, change = 0, head, extra }) => {
  const neck = bodyWarp(m)([-31, -714]);
  const hand = handAt(m);
  return (
    <g
      transform={`translate(${at[0] + m.x * scale} ${at[1]}) scale(${scale})`}
      fill={SHADOW}
    >
      <path d={silhouette(m)} />
      <g
        transform={`translate(${hand.at[0]} ${hand.at[1]}) rotate(${hand.turn}) scale(1.08)`}
      >
        <Hand open={m.reach} flat={SHADOW} />
      </g>
      <g
        transform={`translate(${neck[0] - 5} ${neck[1] - 50}) rotate(${tilt} 5 50)`}
      >
        <rect x={-18} y={30} width={44} height={70} />
        <g opacity={1 - change}>
          <path d={hairSilhouette} />
          <path d={curve(FACE, true)} />
        </g>
        <g opacity={change}>{head}</g>
      </g>
      <g opacity={change}>{extra}</g>
    </g>
  );
};
