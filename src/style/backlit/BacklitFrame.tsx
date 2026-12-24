import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { DARK } from "./Shadow";

/** Shown from `from` until the next line starts. Up to about 28 characters. */
export type CaptionLine = { from: number; text: string };

/**
 * Glowing sky over wet ground at y = 1012. `behind` is everything between the
 * sky and the ground; children stand on the ground and are reflected in it.
 */
export const BacklitFrame: React.FC<{
  lines?: readonly CaptionLine[];
  behind?: React.ReactNode;
  children: React.ReactNode;
}> = ({ lines = [], behind, children }) => {
  const frame = useCurrentFrame();
  const text = lines.filter((l) => frame >= l.from).pop()?.text;
  return (
    <AbsoluteFill style={{ background: "#2a1547" }}>
      <svg width="100%" height="100%" viewBox="0 0 720 1280">
        <defs>
          <linearGradient id="backlit-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d1547" />
            <stop offset="0.3" stopColor="#5b2472" />
            <stop offset="0.55" stopColor="#d1466a" />
            <stop offset="0.78" stopColor="#ff9a4d" />
            <stop offset="1" stopColor="#ffd37a" />
          </linearGradient>
          <linearGradient id="backlit-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb765" />
            <stop offset="0.35" stopColor="#c8466b" />
            <stop offset="1" stopColor="#2a1547" />
          </linearGradient>
          <linearGradient id="backlit-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.75} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id="backlit-mask">
            <rect y={1012} width={720} height={250} fill="url(#backlit-fade)" />
          </mask>
        </defs>
        <rect width={720} height={1020} fill="url(#backlit-sky)" />
        {Array.from({ length: 40 }, (_, i) => (
          <circle
            key={i}
            cx={random(`x${i}`) * 720}
            cy={random(`y${i}`) * 330}
            r={0.8 + random(`r${i}`) * 1.4}
            fill="#ffe9d0"
            opacity={0.7}
          />
        ))}

        {behind}
        <rect y={1012} width={720} height={268} fill="url(#backlit-water)" />
        <g mask="url(#backlit-mask)">
          <g transform="translate(0 2024) scale(1 -1)">{children}</g>
        </g>
        {Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x={(i * 173) % 640}
            y={1030 + ((i * 47) % 200)}
            width={50 + ((i * 31) % 90)}
            height={3}
            rx={1.5}
            fill="#ffe0a0"
            opacity={0.35}
          />
        ))}
        {children}
        {text && (
          <text
            x={360}
            y={1160}
            textAnchor="middle"
            fontFamily="'Segoe UI Semibold', 'Segoe UI', sans-serif"
            fontWeight={600}
            fontSize={46}
            fill="#fff3d6"
            stroke={DARK}
            strokeWidth={8}
            paintOrder="stroke"
          >
            {text}
          </text>
        )}
      </svg>
    </AbsoluteFill>
  );
};
