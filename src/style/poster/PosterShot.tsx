import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "./palette";
import { PosterFrame } from "./PosterFrame";

type Layer = React.ReactNode | ((frame: number) => React.ReactNode);
const draw = (layer: Layer, frame: number) =>
  typeof layer === "function" ? layer(frame) : layer;

/** One shot of a video. Mount it inside a <Sequence>: frames are local. */
export const PosterShot: React.FC<{
  /** Point shown in the middle of the frame, and the zoom. */
  camera?: (frame: number) => { x: number; y: number; zoom: number };
  ground?: string;
  /** SVG in 720 x 1280 pixels. */
  children: Layer;
}> = ({ camera, ground, children }) => {
  const frame = useCurrentFrame();
  const { x, y, zoom } = camera?.(frame) ?? { x: 360, y: 640, zoom: 1 };
  return (
    <PosterFrame ground={ground}>
      <g transform={`translate(360 640) scale(${zoom}) translate(${-x} ${-y})`}>
        {draw(children, frame)}
      </g>
    </PosterFrame>
  );
};

/** `lines` are frames of the whole video. Use once, above all shots. */
export const PosterCaptions: React.FC<{
  lines: readonly { text: string; from: number; to: number }[];
}> = ({ lines }) => {
  const frame = useCurrentFrame();
  const line = lines.find((l) => frame >= l.from && frame < l.to);
  if (!line) return null;
  const enter = interpolate(frame - line.from, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end" }}>
      <div
        style={{
          marginBottom: 104,
          padding: "14px 50px 18px",
          background: C.red,
          textAlign: "center",
          textWrap: "balance",
          fontFamily: "Bahnschrift, 'Segoe UI', sans-serif",
          fontWeight: 700,
          fontSize: 38,
          lineHeight: 1.24,
          color: C.cream,
        }}
      >
        <span style={{ opacity: enter }}>{line.text}</span>
      </div>
    </AbsoluteFill>
  );
};
