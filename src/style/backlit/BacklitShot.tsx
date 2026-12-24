import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BacklitFrame } from "./BacklitFrame";
import { DARK } from "./Shadow";

const GROUND = 1012;
type Layer = React.ReactNode | ((frame: number) => React.ReactNode);
const draw = (layer: Layer, frame: number) =>
  typeof layer === "function" ? layer(frame) : layer;

/**
 * One shot of a video. Mount it inside a <Sequence>: frames are local. The
 * camera turns about the ground line, so figures and reflections stay joined.
 */
export const BacklitShot: React.FC<{
  /** X shown in the middle of the frame, and the zoom. */
  camera?: (frame: number) => { x: number; zoom: number };
  /** Between sky and ground, not reflected. */
  behind?: Layer;
  /** Stands on y = 1012 and is reflected. SVG in 720 x 1280 pixels. */
  children: Layer;
}> = ({ camera, behind, children }) => {
  const frame = useCurrentFrame();
  const { x, zoom } = camera?.(frame) ?? { x: 360, zoom: 1 };
  const move = `translate(360 ${GROUND}) scale(${zoom}) translate(${-x} ${-GROUND})`;
  return (
    <BacklitFrame behind={<g transform={move}>{draw(behind, frame)}</g>}>
      <g transform={move}>{draw(children, frame)}</g>
    </BacklitFrame>
  );
};

/** `lines` are frames of the whole video. Use once, above all shots. */
export const BacklitCaptions: React.FC<{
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
          fontFamily: "'Segoe UI', Arial, sans-serif",
          lineHeight: 1.28,
          fontWeight: 700,
          fontSize: 38,
          color: "#fff3d6",
          WebkitTextStroke: `8px ${DARK}`,
          paintOrder: "stroke fill",
          opacity: enter,
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};
