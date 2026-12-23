import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export type CaptionLine = { text: string; from: number; to: number };

/** Cream lettering with a plum outline. Use once, above all shots. */
export const MuseumCaptions: React.FC<{ lines: readonly CaptionLine[] }> = ({
  lines,
}) => {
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
          maxWidth: 600,
          marginBottom: 128,
          textAlign: "center",
          textWrap: "balance",
          fontFamily: '"Segoe UI", Arial, sans-serif',
          fontWeight: 700,
          fontSize: 38,
          lineHeight: 1.28,
          color: "#fff3d6",
          WebkitTextStroke: "7px #2a1530",
          paintOrder: "stroke fill",
          textShadow: "0 4px 14px rgba(29,12,28,.65)",
          opacity: enter,
          translate: `0 ${(1 - enter) * 8}px`,
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};
