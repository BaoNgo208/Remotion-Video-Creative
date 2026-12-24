import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

/** A felt label with a stitched edge. `lines` are frames of the whole video. */
export const WoolCaptions: React.FC<{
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
          marginBottom: 112,
          maxWidth: 624,
          padding: 7,
          borderRadius: 30,
          background: "#f6ead2",
          boxShadow: "0 5px 14px rgba(50,28,10,0.38)",
          transform: `translateY(${(1 - enter) * 8}px)`,
        }}
      >
        <div
          style={{
            padding: "12px 28px 15px",
            borderRadius: 23,
            border: "3px dashed #cf9a5b",
            textAlign: "center",
            textWrap: "balance",
            fontFamily: "'Segoe UI', sans-serif",
            fontWeight: 700,
            fontSize: 37,
            lineHeight: 1.26,
            color: "#4a2f1d",
          }}
        >
          {line.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
