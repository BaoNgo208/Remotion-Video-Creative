import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Coloured, Defs, PAPER } from "./kit";
import type { Variant } from "./variants";
import { Lettering, type Line } from "./WashCaptions";

/**
 * One sketchbook page of 720 x 1280. The drawing is made twice: in ink on bare
 * paper, and again with washes where the colour has arrived.
 */
export const WashShot: React.FC<{
  variant: Variant;
  /** The drawing at a time in seconds: setting, people, table, arms. */
  draw: (t: number) => React.ReactNode;
  /** Places the colour has reached, as SVG shapes such as `Bloom`. */
  wash?: (t: number) => React.ReactNode;
  /** Caption of a single shot. A narrated video uses WashCaptions instead. */
  lines?: readonly Line[];
}> = ({ variant, draw, wash, lines = [] }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const id = useId().replaceAll(":", "");
  const drawing = draw(t);
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg viewBox="0 0 720 1280" width="100%" height="100%">
        <Defs />
        <defs>
          <mask
            id={`${id}arrived`}
            maskUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={720}
            height={1280}
          >
            <g fill="#fff" filter="url(#pw-front)">
              {/* Keeps the ragged edge still while the colour spreads. */}
              <path d="M-300 -300h1v1h-1ZM1020 1580h1v1h-1Z" />
              {wash ? wash(t) : <path d={variant.reached} />}
            </g>
          </mask>
          <linearGradient
            id={`${id}foot`}
            x1="0"
            x2="0"
            y1="1040"
            y2="1150"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={PAPER} stopOpacity={0} />
            <stop offset="1" stopColor={PAPER} />
          </linearGradient>
        </defs>
        <Coloured.Provider value={false}>{drawing}</Coloured.Provider>
        <g mask={`url(#${id}arrived)`}>
          <Coloured.Provider value>{drawing}</Coloured.Provider>
        </g>
        <rect y={1040} width={720} height={240} fill={`url(#${id}foot)`} />
        <Lettering lines={lines} t={t} />
        <rect
          width={720}
          height={1280}
          filter="url(#pw-paper)"
          opacity={0.5}
          style={{ mixBlendMode: "multiply" }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/** Colour running out from a place. `progress` 1 is the full radius. */
export const Bloom: React.FC<{
  at: readonly [number, number];
  r: number;
  progress: number;
}> = ({ at: [x, y], r, progress }) =>
  progress > 0 ? <circle cx={x} cy={y} r={r * progress} /> : null;
