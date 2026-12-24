import React, { createContext, useContext } from "react";

export const PAPER = "#fbf5e6";
export const INK = "#54392f";
/** The one cool shade every shadow is mixed toward. */
export const SHADE = "#7a6a9c";

/** false: ink on bare paper. true: the same drawing with its washes. */
export const Coloured = createContext(false);

/**
 * One drawn object. Bare paper first, so nothing behind shows through, then a
 * transparent wash slightly off the line, then clean ink.
 */
export const Shape: React.FC<{
  d: string;
  wash?: string;
  /** Ink path when it differs from the silhouette; null for no ink. */
  ink?: string | null;
  w?: number;
  off?: number;
  opacity?: number;
  /** Even pigment, for people. */
  smooth?: boolean;
}> = ({ d, wash, ink = d, w = 2, off = 2, opacity = 1, smooth = false }) => {
  const coloured = useContext(Coloured);
  return (
    <g>
      <path d={d} fill={PAPER} />
      {coloured && wash ? (
        <path
          d={d}
          fill={wash}
          opacity={opacity}
          transform={`translate(${off} ${off})`}
          filter={smooth ? "url(#pw-skin)" : "url(#pw-wash)"}
        />
      ) : null}
      {ink ? <Ink d={ink} w={w} /> : null}
    </g>
  );
};

/** Part of a body: covers what is below and joins its neighbours unseen. */
export const Flesh: React.FC<{ d: string; c: string }> = ({ d, c }) => {
  const coloured = useContext(Coloured);
  return coloured ? (
    <path d={d} fill={c} filter="url(#pw-body)" />
  ) : (
    <path d={d} fill={PAPER} />
  );
};

/** Loose second glaze on top of a shape: shadows, blush, folds. */
export const Glaze: React.FC<{
  d: string;
  c?: string;
  o?: number;
  soft?: boolean;
}> = ({ d, c = SHADE, o = 0.35, soft = false }) =>
  useContext(Coloured) ? (
    <path
      d={d}
      fill={c}
      opacity={o}
      filter={soft ? "url(#pw-soft)" : "url(#pw-glaze)"}
      style={{ mixBlendMode: "multiply" }}
    />
  ) : null;

export const Ink: React.FC<{
  d: string;
  w?: number;
  o?: number;
  c?: string;
}> = ({ d, w = 2.2, o = 1, c = INK }) => (
  <path
    d={d}
    fill="none"
    stroke={c}
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
    opacity={o}
  />
);

export const Defs: React.FC = () => (
  <defs>
    {/* Pigment: grainy inside, pooled and darker at the dried rim. */}
    <filter
      id="pw-wash"
      x="-10%"
      y="-10%"
      width="120%"
      height="120%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.018"
        numOctaves={4}
        seed={5}
        result="cloud"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="cloud"
        scale={5}
        xChannelSelector="R"
        yChannelSelector="G"
        result="body"
      />
      <feColorMatrix
        in="cloud"
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 0.14"
        result="density"
      />
      <feComposite in="body" in2="density" operator="in" result="pigment" />
      <feGaussianBlur in="body" stdDeviation={2.2} result="inner" />
      <feComposite in="body" in2="inner" operator="out" result="rim" />
      <feMerge>
        <feMergeNode in="pigment" />
        <feMergeNode in="rim" />
      </feMerge>
    </filter>
    <filter id="pw-skin" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.02"
        numOctaves={3}
        seed={8}
      />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.7 0 0 0 0.52"
        result="density"
      />
      <feComposite in="SourceGraphic" in2="density" operator="in" />
    </filter>
    {/* Pigment for bodies. It covers what is below and depends only on the
        place on the page, so overlapping parts of a body show no seam. */}
    <filter
      id="pw-body"
      x="-10%"
      y="-10%"
      width="120%"
      height="120%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.02"
        numOctaves={3}
        seed={8}
      />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.7 0 0 0 0.52"
        result="density"
      />
      <feComposite
        in="SourceGraphic"
        in2="density"
        operator="in"
        result="pigment"
      />
      <feFlood floodColor={PAPER} />
      <feComposite in2="SourceAlpha" operator="in" />
      <feComposite in2="density" operator="out" result="bare" />
      <feComposite
        in="pigment"
        in2="bare"
        operator="arithmetic"
        k1={0}
        k2={1}
        k3={1}
        k4={0}
      />
    </filter>
    <filter id="pw-glaze" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.03"
        numOctaves={2}
        seed={9}
      />
      <feDisplacementMap in="SourceGraphic" scale={6} />
      <feGaussianBlur stdDeviation={0.8} />
    </filter>
    <filter id="pw-soft" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation={7} />
    </filter>
    <filter id="pw-front" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.011"
        numOctaves={4}
        seed={12}
      />
      <feDisplacementMap
        in="SourceGraphic"
        scale={110}
        xChannelSelector="R"
        yChannelSelector="G"
      />
      <feGaussianBlur stdDeviation={1.2} />
    </filter>
    <filter id="pw-paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.55"
        numOctaves={3}
        seed={3}
        result="tooth"
      />
      <feDiffuseLighting
        in="tooth"
        surfaceScale={0.9}
        lightingColor="#ffffff"
        diffuseConstant={1.12}
      >
        <feDistantLight azimuth={225} elevation={63} />
      </feDiffuseLighting>
    </filter>
  </defs>
);
