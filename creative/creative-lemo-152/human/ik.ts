import { Vector3 } from "three";
import { clamp } from "./curves";

/**
 * Analytic two-bone IK. Bone lengths are exact by construction; the joint is a
 * pure hinge that always folds toward `pole`, so it cannot invert.
 */
export const solveTwoBone = (
  root: Vector3,
  target: Vector3,
  upper: number,
  lower: number,
  pole: Vector3,
) => {
  const dir = target.clone().sub(root);
  const wanted = dir.length();
  const reach = clamp(
    wanted,
    Math.abs(upper - lower) * 1.05 + 0.01,
    (upper + lower) * 0.9985,
  );
  dir.normalize();
  const cos = clamp(
    (upper * upper + reach * reach - lower * lower) / (2 * upper * reach),
    -1,
    1,
  );
  const side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  const joint = root
    .clone()
    .addScaledVector(dir, upper * cos)
    .addScaledVector(side, upper * Math.sqrt(1 - cos * cos));
  const end = root.clone().addScaledVector(dir, reach);
  return {
    joint,
    end,
    hinge: dir.clone().cross(side).normalize(),
    miss: Math.abs(wanted - reach),
  };
};
