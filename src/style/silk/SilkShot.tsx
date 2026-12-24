import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SilkSheet } from "./SilkSheet";

type Layer = React.ReactNode | ((frame: number) => React.ReactNode);
const draw = (layer: Layer, frame: number) =>
  typeof layer === "function" ? layer(frame) : layer;

/**
 * One shot of a video. Mount it inside a <Sequence>: frames are local. The
 * camera moves the painting; the silk's threads stay where they are.
 */
export const SilkShot: React.FC<{
  /** Point shown in the middle of the frame, and the zoom. */
  camera?: (frame: number) => { x: number; y: number; zoom: number };
  ground?: React.ComponentProps<typeof SilkSheet>["ground"];
  /** SVG in 720 x 1280 pixels. */
  children: Layer;
}> = ({ camera, ground, children }) => {
  const frame = useCurrentFrame();
  const { x, y, zoom } = camera?.(frame) ?? { x: 360, y: 640, zoom: 1 };
  return (
    <SilkSheet ground={ground} seal="">
      <g transform={`translate(360 640) scale(${zoom}) translate(${-x} ${-y})`}>
        {draw(children, frame)}
      </g>
    </SilkSheet>
  );
};

/** `lines` are frames of the whole video. Use once, above all shots. */
export const SilkCaptions: React.FC<{
  lines: readonly { text: string; from: number; to: number }[];
}> = ({ lines }) => {
  const frame = useCurrentFrame();
  const line = lines.find((l) => frame >= l.from && frame < l.to);
  if (!line) return null;
  const enter = interpolate(frame - line.from, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      <div
        style={{
          maxWidth: 620,
          marginBottom: 122,
          textAlign: "center",
          textWrap: "balance",
          fontFamily: "'Palatino Linotype', Georgia, serif",
          lineHeight: 1.28,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 39,
          color: "#2a1c14",
          WebkitTextStroke: "8px #dcc08d",
          paintOrder: "stroke fill",
          opacity: enter,
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};
