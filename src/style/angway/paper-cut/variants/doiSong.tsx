import React from "react";
import { PILLARS } from "../../core";
import type { Variant } from "./types";

/** Daily life: eye level, early or lamp light, one object that comes back. */
export const doiSong: Variant = {
  ...PILLARS.doiSong,
  base: "#1f3054",
  sky: "#1f3054",
  far: "#2b3f68",
  ground: "#59647a",
  wood: "#8a5d41",
  card: "#f6ead0",
  ink: "#2b2030",
  accent: "#ffd27a",
};

/**
 * Signature: a hand-drawn ring that calls the key object back at the end.
 * Screen pixels; `progress` 0 to 1 draws it.
 */
export const Recall: React.FC<{
  x: number;
  y: number;
  r: number;
  progress: number;
}> = ({ x, y, r, progress }) =>
  progress <= 0 ? null : (
    <ellipse
      cx={x}
      cy={y}
      rx={r}
      ry={r * 0.82}
      fill="none"
      stroke={doiSong.accent}
      strokeWidth={7}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={`${Math.min(1, progress)} 1`}
      transform={`rotate(-14 ${x} ${y})`}
    />
  );
