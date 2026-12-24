import React from "react";
import { PILLARS } from "../../core";
import type { Variant } from "./types";

/** Giving: wider, daylight, earth and leaf colours, a gap that gets filled. */
export const thienNguyen: Variant = {
  ...PILLARS.thienNguyen,
  base: "#bfe0dc",
  sky: "#bfe0dc",
  far: "#8fae7a",
  ground: "#c9b186",
  wood: "#8a5d41",
  card: "#f6ead0",
  ink: "#24362c",
  accent: "#4e7d4a",
};

/**
 * Signature: a dashed outline where someone is still missing. Draw in a plane
 * at that floor spot (centimetres); fade it out as they arrive.
 */
export const EmptySpot: React.FC<{ x: number; opacity: number }> = ({
  x,
  opacity,
}) =>
  opacity <= 0 ? null : (
    <g
      transform={`translate(${x} 0)`}
      opacity={opacity}
      fill="none"
      stroke="#fffaf0"
      strokeWidth={2.4}
      strokeDasharray="6 5"
      strokeLinecap="round"
    >
      <circle cy={-151} r={13} />
      <path d="M-20 -78L-22 -122Q-22 -134 0 -134Q22 -134 22 -122L20 -78H12L10 -2H2L0 -66L-2 -2H-10L-12 -78Z" />
    </g>
  );
