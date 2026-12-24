import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

/** Shown from `from` until the next line starts. Up to about 28 characters. */
export type CaptionLine = { from: number; text: string };

/** Dyed silk: ground wash, drying marks, threads, caption and a small seal. */
export const SilkSheet: React.FC<{
  lines?: readonly CaptionLine[];
  /** Ground wash from top to bottom. */
  ground?: readonly [string, string, string];
  /** One letter in the red seal; empty for no seal. */
  seal?: string;
  children: React.ReactNode;
}> = ({
  lines = [],
  ground = ["#4d4a40", "#7d6a4d", "#b08d5e"],
  seal = "A",
  children,
}) => {
  const frame = useCurrentFrame();
  const text = lines.filter((l) => frame >= l.from).pop()?.text;
  return (
    <AbsoluteFill style={{ background: "#c9a876" }}>
      <svg width="100%" height="100%" viewBox="0 0 720 1280">
        <defs>
          <linearGradient id="silk-ground" x1="0" y1="0" x2="0" y2="1">
            {ground.map((c, i) => (
              <stop key={i} offset={i / 2} stopColor={c} />
            ))}
          </linearGradient>
          <pattern
            id="silk-weave"
            width={4}
            height={4}
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0.5H4"
              stroke="#fff3d0"
              strokeWidth={0.8}
              opacity={0.1}
            />
            <path
              d="M0.5 0V4"
              stroke="#2a1a10"
              strokeWidth={0.8}
              opacity={0.1}
            />
          </pattern>
        </defs>
        <rect width={720} height={1280} fill="url(#silk-ground)" />
        {children}
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse
            key={i}
            cx={random(`bx${i}`) * 720}
            cy={random(`by${i}`) * 1280}
            rx={50 + random(`br${i}`) * 110}
            ry={24 + random(`bs${i}`) * 60}
            fill={i % 2 ? "#f6dfb0" : "#4a3626"}
            opacity={0.05}
            style={{ filter: "blur(14px)" }}
          />
        ))}
        <rect width={720} height={1280} fill="url(#silk-weave)" />
        {text && (
          <text
            x={360}
            y={1140}
            textAnchor="middle"
            fontFamily="'Palatino Linotype', Georgia, serif"
            fontStyle="italic"
            fontSize={46}
            fill="#2a1c14"
          >
            {text}
          </text>
        )}
        {seal && (
          <>
            <rect
              x={612}
              y={1160}
              width={40}
              height={40}
              rx={4}
              fill="#a83a2c"
            />
            <text
              x={632}
              y={1189}
              textAnchor="middle"
              fontFamily="'Palatino Linotype', serif"
              fontWeight={700}
              fontSize={26}
              fill="#f0d9ac"
            >
              {seal}
            </text>
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};
