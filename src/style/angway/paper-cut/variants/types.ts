import type { Pillar } from "../../core";

/** A pillar dressed in paper-cut colours. */
export type Variant = Pillar & {
  /** Colour behind everything. */
  base: string;
  sky: string;
  far: string;
  ground: string;
  wood: string;
  /** Caption and card paper. */
  card: string;
  ink: string;
  accent: string;
};
