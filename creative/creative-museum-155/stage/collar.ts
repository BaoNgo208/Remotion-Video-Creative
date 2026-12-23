import { Vector3 } from "three";
import type { Look, Pose, Proportions } from "../../../src/characters/human";
import { createFigure, type Figure } from "../../../src/characters/human/figure";
import { Loft } from "../../../src/characters/human/loft";
import { addInked, toon } from "../../../src/characters/human/materials";

/** A shirt collar cut to the neck, with an optional tie knot. */
export type FittedCollar = { color: string; tie?: string };

const SEGMENTS = 144;
/** Angle of the two points from the middle of the throat. */
const TIP = 25;
const mixed = (a: number, b: number, u: number) => a + (b - a) * u;
const unit = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The shared figure stands its collar off the neck as one closed band. This
 * swaps that band for a folded collar: a stand hugging the neck and a leaf
 * turned down to two points either side of the knot.
 */
export const createCollaredFigure = (
  look: Look,
  proportions: Proportions,
  collar?: FittedCollar,
): Figure => {
  const figure = createFigure(look, proportions);
  if (!collar || look.scarf || look.catalogue) return figure;
  const { root } = figure;
  // Children end with: collar mesh, collar ink, head.
  const count = root.children.length;
  root.remove(...root.children.slice(count - 3, count - 1));

  const size = (look.neck / 0.054) ** 0.75;
  const leaf = new Loft(8, SEGMENTS);
  addInked(
    root,
    leaf.geometry,
    toon(collar.color, { doubleSided: true, rim: 0.2 }),
    look.ink,
    0.002,
  );
  const knot = collar.tie ? new Loft(9, 20) : null;
  if (knot && collar.tie)
    addInked(root, knot.geometry, toon(collar.tie, { rim: 0.25 }), look.ink, 0.002);

  const place = (pose: Pose, x: number, y: number, z: number) =>
    new Vector3(x * size, y * size, z * size)
      .applyQuaternion(pose.chestQ)
      .add(pose.neckBase);

  return {
    root,
    update: (pose: Pose) => {
      figure.update(pose);
      for (let s = 0; s < SEGMENTS; s++) {
        const a = (s / SEGMENTS) * Math.PI * 2;
        const degrees = Math.min(s, SEGMENTS - s) * (360 / SEGMENTS);
        const back = (1 - Math.cos(a)) / 2;
        const crest = mixed(-0.007, 0.023, back);
        const point =
          degrees < TIP
            ? degrees / TIP
            : 1 - unit((degrees - TIP) / 52) ** 0.75;
        const edge =
          degrees < TIP
            ? mixed(-0.02, -0.064, point)
            : mixed(-0.013, -0.064, point);
        // The neck leans forward and thins on its way up; stay just outside it.
        const neck = mixed(0.0585, 0.0565, back);
        const flare = mixed(degrees < TIP ? 0.071 : 0.081, 0.09, point);
        const fold = neck + 0.0075;
        const rows = [
          [edge + 0.004, flare - 0.004],
          [edge, flare],
          [mixed(crest, edge, 0.62), mixed(fold, flare, 0.68)],
          [mixed(crest, edge, 0.25), mixed(fold, flare, 0.3)],
          [crest - 0.002, fold],
          [crest, neck + 0.003],
          // The inside runs into the neck, so no gap can open above the collar.
          [crest - 0.003, neck - 0.006],
          [-0.034, 0.048],
        ];
        rows.forEach(([y, r], i) => {
          const lean = 0.153 * (Math.max(-0.012, y) + 0.04);
          const v = place(pose, Math.sin(a) * r, y, Math.cos(a) * r + lean);
          leaf.set(i, s, v.x, v.y, v.z);
        });
      }
      leaf.finish();
      if (knot) {
        // [height, half width, half depth, forward] from the bottom up
        const shape = [
          [-0.05, 0.001, 0.001, 0.084],
          [-0.049, 0.009, 0.006, 0.083],
          [-0.043, 0.0112, 0.0085, 0.082],
          [-0.034, 0.0135, 0.0105, 0.079],
          [-0.024, 0.0158, 0.0115, 0.075],
          [-0.015, 0.0168, 0.011, 0.071],
          [-0.01, 0.0155, 0.009, 0.069],
          [-0.007, 0.011, 0.006, 0.068],
          [-0.006, 0.001, 0.001, 0.068],
        ];
        shape.forEach(([y, w, d, z], r) => {
          for (let s = 0; s < 20; s++) {
            const a = (s / 20) * Math.PI * 2;
            const v = place(pose, Math.sin(a) * w, y, z + Math.cos(a) * d);
            knot.set(r, s, v.x, v.y, v.z);
          }
        });
        knot.finish();
      }
    },
  };
};
