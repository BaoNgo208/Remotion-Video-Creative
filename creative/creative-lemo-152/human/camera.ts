/**
 * A lens-shift camera: it dollies and trucks but never tilts, so verticals stay
 * vertical and every wall-parallel plane maps by uniform scale + translation.
 * Flat SVG scenery and the 3D rig therefore share one exact perspective.
 */
export type StageCamera = {
  x: number;
  /** Eye height. */
  y: number;
  /** Distance to the z = 0 action plane. */
  distance: number;
  /** World width visible at z = 0. */
  field: number;
  /** World height at z = 0 of the bottom frame edge. */
  floor: number;
};

export const projector = (c: StageCamera, width: number, height: number) => {
  const unit = width / c.field;
  const top = c.floor + height / unit;
  const depth = (z: number) => c.distance / (c.distance - z);
  return {
    unit,
    top,
    point: (x: number, y: number, z: number): [number, number] => {
      const k = depth(z);
      return [
        width / 2 + (x - c.x) * k * unit,
        (top - (c.y + (y - c.y) * k)) * unit,
      ];
    },
    /** SVG transform for a plane at depth z drawn in centimetres, Y down. */
    plane: (z: number) => {
      const k = depth(z);
      const s = (k * unit) / 100;
      const tx = width / 2 - c.x * k * unit;
      const ty = (top - c.y * (1 - k)) * unit;
      return `matrix(${s} 0 0 ${s} ${tx} ${ty})`;
    },
  };
};
export type Projector = ReturnType<typeof projector>;
