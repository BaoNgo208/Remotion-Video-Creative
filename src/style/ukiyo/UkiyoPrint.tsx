/** The sheet every shot is printed on: border, title slip, caption, old paper. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SUMI } from "./ink";

/** Shown from `from` until the next line starts. Up to about 30 characters. */
export type PrintLine = { from: number; text: string };

export const UkiyoPrint: React.FC<{
  title?: string;
  lines?: readonly PrintLine[];
  /** Slow push towards the middle; 1 is still. */
  push?: number;
  /** Night over the picture, 0 to 0.5. */
  veil?: number;
  /** SVG in 720 x 1280 pixels. */
  children: React.ReactNode;
}> = ({ title, lines = [], push = 1, veil = 0.12, children }) => {
  const frame = useCurrentFrame();
  const text = lines.filter((l) => frame >= l.from).pop()?.text;
  return (
    <AbsoluteFill style={{ background: "#e8d9b5" }}>
      <svg width="100%" height="100%" viewBox="0 0 720 1280">
        <defs>
          <clipPath id="plate">
            <rect x={26} y={26} width={668} height={1228} />
          </clipPath>
          <filter id="fibre" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.55 0.8"
              numOctaves={3}
              seed={3}
            />
            <feColorMatrix values="0 0 0 0 0.36  0 0 0 0 0.24  0 0 0 0 0.12  0 0 0 1.5 -0.62" />
          </filter>
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.004 0.19"
              numOctaves={3}
              seed={11}
            />
            <feColorMatrix values="0 0 0 0 0.95  0 0 0 0 0.86  0 0 0 0 0.68  0 0 0 2.4 -1.12" />
          </filter>
          <filter id="stain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.006"
              numOctaves={3}
              seed={21}
            />
            <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.33  0 0 0 0 0.14  0 0 0 2 -0.95" />
          </filter>
          <radialGradient id="age" cx="50%" cy="48%" r="75%">
            <stop offset={0.55} stopColor="#5a3a1c" stopOpacity={0} />
            <stop offset={1} stopColor="#5a3a1c" stopOpacity={0.42} />
          </radialGradient>
        </defs>
        <g clipPath="url(#plate)">
          <g
            transform={`translate(360 700) scale(${push}) translate(-360 -700)`}
          >
            {children}
          </g>
          <rect width={720} height={1280} fill="#1b1c38" opacity={veil} />
        </g>
        {title && (
          <g>
            <rect
              x={52}
              y={52}
              width={250}
              height={54}
              fill="#b5422e"
              stroke={SUMI}
              strokeWidth={2.5}
            />
            <rect
              x={58}
              y={58}
              width={238}
              height={42}
              fill="none"
              stroke="#efe0bd"
              strokeWidth={1.5}
            />
            <text
              x={177}
              y={89}
              textAnchor="middle"
              fill="#f4e7c8"
              fontSize={23}
              fontWeight={700}
              letterSpacing={1.5}
              fontFamily="Cambria, 'Times New Roman', serif"
            >
              {title}
            </text>
          </g>
        )}
        {text && (
          <g>
            <rect
              x={66}
              y={1144}
              width={588}
              height={78}
              fill="#f0e2c0"
              stroke={SUMI}
              strokeWidth={3}
            />
            <rect
              x={73}
              y={1151}
              width={574}
              height={64}
              fill="none"
              stroke={SUMI}
              strokeWidth={1}
            />
            <text
              x={360}
              y={1194}
              textAnchor="middle"
              fill={SUMI}
              fontSize={34}
              fontWeight={700}
              fontFamily="Cambria, 'Times New Roman', serif"
            >
              {text}
            </text>
          </g>
        )}
        <rect
          x={26}
          y={26}
          width={668}
          height={1228}
          fill="none"
          stroke={SUMI}
          strokeWidth={3.5}
        />
        {/* Wood grain, paper fibre, stains, darkened edges */}
        <rect width={720} height={1280} filter="url(#grain)" opacity={0.12} />
        <rect width={720} height={1280} filter="url(#stain)" opacity={0.4} />
        <rect width={720} height={1280} filter="url(#fibre)" opacity={0.5} />
        <rect width={720} height={1280} fill="url(#age)" />
      </svg>
    </AbsoluteFill>
  );
};
