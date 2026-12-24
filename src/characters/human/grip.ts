/**
 * Things held in a hand. A prop is a 3D object living in the same scene as the
 * character, so fingers cover its handle and it turns with the wrist.
 *
 * Prop space, metres: the origin sits in the palm, +X runs along the handle and
 * leaves the fist on the thumb side, +Y points out of the palm.
 */
import { Matrix4, Vector3, type Object3D } from "three";
import type { Key } from "./curves";
import type { ArmPose, Pose, Side } from "./types";

export const GRIPS = {
  /** Scoop, broom, knife, ladle: a fist round a handle lying across the palm. */
  handle: {
    curls: [0.5, 0.82, 0.86, 0.9, 0.92],
    along: 0.066,
    out: 0.023,
    tilt: 35,
  },
  /** Cup, bottle, jar: fingers round a body about 7 cm wide. */
  cup: {
    curls: [0.25, 0.42, 0.45, 0.5, 0.54],
    along: 0.07,
    out: 0.044,
    tilt: 0,
  },
  /** Coin, card, needle: between thumb and index. */
  pinch: {
    curls: [0.55, 0.5, 0.35, 0.4, 0.45],
    along: 0.12,
    out: 0.03,
    tilt: 0,
  },
  /** Tray or bowl resting on an open hand. */
  support: {
    curls: [0.1, 0.08, 0.1, 0.12, 0.15],
    along: 0.075,
    out: 0.02,
    tilt: 0,
  },
} as const;

export type Grip = keyof typeof GRIPS;

/** Something that rides on the body: a hat, a bun, a backpack. */
export type WornProp = {
  /** Head space or chest space: +Y up, +Z forward. */
  anchor: "head" | "chest";
  /** Keep the same object for the life of the stage. */
  object: Object3D;
};

export const wornMatrix = (pose: Pose, anchor: WornProp["anchor"]) =>
  new Matrix4().compose(
    anchor === "head" ? pose.headCenter : pose.chest,
    anchor === "head" ? pose.headQ : pose.chestQ,
    new Vector3(1, 1, 1),
  );

export type HeldProp = {
  side: Side;
  grip: Grip;
  /** Keep the same object for the life of the stage (useMemo). */
  object: Object3D;
};

/** Finger keys for ArmTrack.fingers that match a grip. */
export const gripFingers = (grip: Grip, frame = 0): Key => [
  frame,
  ...GRIPS[grip].curls,
];

/** World transform of a prop held by this arm. */
export const gripMatrix = (
  arm: ArmPose,
  side: Side,
  grip: Grip,
  handScale = 1,
) => {
  const along = arm.fingersDir;
  const normal = arm.palm;
  const across =
    side === "L" ? normal.clone().cross(along) : along.clone().cross(normal);
  const g = GRIPS[grip];
  const tilt = (g.tilt * Math.PI) / 180;
  const x = across
    .multiplyScalar(Math.cos(tilt))
    .addScaledVector(along, Math.sin(tilt))
    .normalize();
  const y = normal.clone().normalize();
  const z = new Vector3().crossVectors(x, y);
  const origin = arm.wrist
    .clone()
    .addScaledVector(along, g.along * handScale)
    .addScaledVector(normal, g.out * handScale);
  return new Matrix4().makeBasis(x, y, z).setPosition(origin);
};
