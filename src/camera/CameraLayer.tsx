import type { ReactNode } from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { progress } from "../animation/motion";
import type { CameraSpec } from "../storyboard/schema";

export const cameraPose = (
  spec: CameraSpec,
  frame: number,
  duration: number,
  depth: number,
) => {
  const t = Easing.inOut(Easing.sin)(progress(frame, duration));
  const mix = (a: number, b: number) => a + (b - a) * t;
  const factor = 1 - (spec.parallax ?? 0) * (1 - depth);
  return {
    x: mix(spec.from.x, spec.to.x) * factor,
    y: mix(spec.from.y, spec.to.y) * factor,
    zoom: 1 + (mix(spec.from.zoom, spec.to.zoom) - 1) * factor,
  };
};

export function CameraLayer({
  camera,
  duration,
  depth = 1,
  bleed = false,
  children,
}: {
  camera?: CameraSpec;
  duration: number;
  depth?: number;
  bleed?: boolean;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const pose = camera && cameraPose(camera, frame, duration, depth);
  // Overscan full-frame artwork so the largest supported pan cannot expose its edges.
  const overscan = bleed && camera ? 1.35 : 1;
  return (
    <AbsoluteFill
      style={{
        translate: pose ? `${pose.x}px ${pose.y}px` : undefined,
        scale: pose ? pose.zoom * overscan : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}
