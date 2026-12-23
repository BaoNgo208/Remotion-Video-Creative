import { Easing, interpolate, spring } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const progress = (frame: number, frames: number) =>
  frames <= 1
    ? Number(frame >= 0)
    : interpolate(frame, [0, frames - 1], [0, 1], clamp);

export const eased = (frame: number, frames: number) =>
  Easing.out(Easing.cubic)(progress(frame, frames));

export const fadeIn = progress;
export const fadeOut = (frame: number, duration: number, frames: number) =>
  1 - progress(frame - duration + frames, frames);

export const slideIn = (amount: number, distance = 42) =>
  (1 - amount) * distance;
export const slideOut = (amount: number, distance = 30) =>
  -(1 - amount) * distance;
export const scaleIn = (amount: number, initial = 0.94) =>
  initial + (1 - initial) * amount;

export const springIn = (frame: number, fps: number, frames: number) =>
  frames <= 1
    ? 1
    : spring({
        frame,
        fps,
        durationInFrames: frames - 1,
        config: { damping: 15, stiffness: 125 },
      });

export const counter = (target: number, frame: number, frames: number) =>
  target * eased(frame, frames);

export const textReveal = (amount: number) =>
  `inset(0 ${(1 - amount) * 100}% 0 0)`;

export const idlePose = (seconds: number) => ({
  bob: Math.sin(seconds * Math.PI * 1.2) * 2.5,
  stride: 0,
});

export const walkPose = (seconds: number) => {
  const cycle = seconds * Math.PI * 2 * 1.55;
  return { bob: -Math.abs(Math.sin(cycle)) * 6, stride: Math.sin(cycle) * 23 };
};

export const dipOpacity = (
  frame: number,
  duration: number,
  dipIn: number,
  dipOut: number,
) => {
  const incoming = dipIn ? progress(frame, dipIn) : 1;
  const outgoing = dipOut ? fadeOut(frame, duration, dipOut) : 1;
  return Math.min(incoming, outgoing);
};
