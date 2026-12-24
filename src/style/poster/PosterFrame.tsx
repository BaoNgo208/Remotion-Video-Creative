import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "./palette";

/** Shown from `from` until the next line starts. Up to about 28 characters. */
export type CaptionLine = { from: number; text: string };

/** Flat ground and a full-width caption band. Children are SVG in 720 x 1280. */
export const PosterFrame: React.FC<{
  lines?: readonly CaptionLine[];
  ground?: string;
  band?: string;
  children: React.ReactNode;
}> = ({ lines = [], ground = C.night, band = C.red, children }) => {
  const frame = useCurrentFrame();
  const text = lines.filter((l) => frame >= l.from).pop()?.text;
  return (
    <AbsoluteFill style={{ background: ground }}>
      <svg width="100%" height="100%" viewBox="0 0 720 1280">
        {children}
        {text && (
          <g>
            <path d="M0 1050H720V1170H0Z" fill={band} />
            <text
              x={360}
              y={1126}
              textAnchor="middle"
              fontFamily="Bahnschrift, 'Segoe UI', sans-serif"
              fontWeight={700}
              fontSize={46}
              fill={C.cream}
            >
              {text}
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
