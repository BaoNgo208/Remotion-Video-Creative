import React, { useId } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { clamp, CUT, lerp, type Pt } from "./tools";

const useSafeId = () => `c${useId().replace(/\W/g, "")}`;
const FONT = '"Segoe UI", Arial, sans-serif';
type Layer = React.ReactNode | ((frame: number) => React.ReactNode);
const draw = (layer: Layer, frame: number) =>
  typeof layer === "function" ? layer(frame) : layer;

const TONES = {
  cool: ["#bcd8d6", "#dcebe5", "#a9cbc9"],
  warm: ["#f3dcb4", "#fbeed2", "#e3bf8d"],
  leaf: ["#c9ddb4", "#e8efd2", "#a9c697"],
  night: ["#0d2d34", "#1d5560", "#12383f"],
} as const;

/**
 * One shot. Everything is drawn in the pixels of the 720 x 1280 frame. The
 * camera looks at a point and zooms; `overlay` stays still in front of it.
 */
export const CutawayShot: React.FC<{
  camera?: (frame: number) => { x: number; y: number; zoom: number };
  tone?: keyof typeof TONES;
  children: Layer;
  overlay?: Layer;
}> = ({ camera, tone = "cool", children, overlay }) => {
  const frame = useCurrentFrame();
  const id = useSafeId();
  const { x, y, zoom } = camera?.(frame) ?? { x: 360, y: 640, zoom: 1 };
  const [top, middle, bottom] = TONES[tone];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 720 1280" width="100%" height="100%">
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset=".6" stopColor={middle} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <filter id={`${id}g`} x="0" y="0" width="1" height="1">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".8"
            numOctaves="2"
            seed="4"
          />
          <feColorMatrix values="0 0 0 0 .07 0 0 0 0 .2 0 0 0 0 .23 0 0 0 .55 -.2" />
        </filter>
        <rect width="720" height="1280" fill={`url(#${id}b)`} />
        <g
          transform={`translate(360 640) scale(${zoom}) translate(${-x} ${-y})`}
        >
          {draw(children, frame)}
        </g>
        {overlay && draw(overlay, frame)}
        <rect width="720" height="1280" filter={`url(#${id}g)`} opacity=".2" />
      </svg>
    </AbsoluteFill>
  );
};

export const SoftShadow: React.FC<{
  d: string;
  opacity?: number;
  blur?: number;
}> = ({ d, opacity = 0.42, blur = 9 }) => {
  const id = useSafeId();
  return (
    <>
      <filter id={id} x="-.3" y="-.6" width="1.6" height="2.2">
        <feGaussianBlur stdDeviation={blur} />
      </filter>
      <path d={d} fill={CUT.ink} opacity={opacity} filter={`url(#${id})`} />
    </>
  );
};

/** Shelf, table or ground seen slightly from above, with its front edge. */
export const Surface: React.FC<{
  /** Back and front edge of the top. */
  back: number;
  front: number;
  top?: string;
  shine?: string;
  edge?: string;
  /** Colour of everything below the edge. */
  below?: string;
}> = ({
  back,
  front,
  top = "#eef8f5",
  shine = "#ffffff",
  edge = "#6fa3a6",
  below = "#8db9b9",
}) => {
  const h = front - back;
  return (
    <g>
      <rect x="-400" y={back} width="1520" height={h} fill={top} />
      <rect x="-400" y={back} width="1520" height="6" fill={shine} />
      <path
        d={`M60 ${back}L${60 - h * 0.7} ${front}H${125 - h * 0.7}L190 ${back}zM310 ${back}L${310 - h * 0.7} ${front}H${350 - h * 0.7}L350 ${back}z`}
        fill={shine}
        opacity=".55"
      />
      <rect x="-400" y={front} width="1520" height="900" fill={below} />
      <rect
        x="-400"
        y={front}
        width="1520"
        height="76"
        fill={CUT.ink}
        opacity=".12"
      />
      <rect x="-400" y={front} width="1520" height="17" fill={edge} />
      <rect x="-400" y={front} width="1520" height="4" fill={shine} />
    </g>
  );
};

/**
 * A solid object cut open. `face` is the outline of the cut (a closed path);
 * the body runs from it along `depth`. While `open` goes from 0 to 1 the front
 * piece slides away and shows the inside, drawn by `children`.
 */
export const Cutaway: React.FC<{
  face: string;
  /** Middle of the face, and the height of the ground under it. */
  center: Pt;
  ground: number;
  depth: Pt;
  /** Skin colours from the top to the bottom. */
  skin: readonly [string, string, string, string];
  rim: string;
  /** Colours of the cut surface, light to dark. */
  inside: readonly [string, string];
  /** Share of the face left inside the rim. */
  inset?: number;
  open?: number;
  /** Drawn on the body, for example scores, seeds or a label. */
  marks?: React.ReactNode;
  children?: React.ReactNode;
}> = ({
  face,
  center,
  ground,
  depth,
  skin,
  rim,
  inside,
  inset = 0.94,
  open = 1,
  marks,
  children,
}) => {
  const id = useSafeId();
  const [cx, cy] = center;
  // Slices from far to near; the ends are rounded by shrinking to the ground.
  const slices = (from: number, to: number, roundTo: number) =>
    Array.from({ length: 34 }, (_, i) => {
      const t = from + ((to - from) * i) / 33;
      const s = 1 - 0.1 * clamp(t / roundTo) ** 5;
      return (
        <path
          key={i}
          d={face}
          fill={`url(#${id}s)`}
          transform={`translate(${depth[0] * t + cx * (1 - s)} ${depth[1] * t + ground * (1 - s)}) scale(${s})`}
        />
      );
    });
  const away = clamp(open);
  return (
    <g>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
        {[0, 0.32, 0.62, 1].map((at, i) => (
          <stop key={at} offset={at} stopColor={skin[i]} />
        ))}
      </linearGradient>
      <linearGradient id={`${id}i`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={inside[0]} />
        <stop offset="1" stopColor={inside[1]} />
      </linearGradient>
      <clipPath id={`${id}c`}>
        <path d={face} />
      </clipPath>
      {slices(1, 0, 1)}
      {marks}
      <path d={face} fill={rim} />
      <g clipPath={`url(#${id}c)`}>
        <path
          d={face}
          fill={`url(#${id}i)`}
          transform={`translate(${cx} ${cy}) scale(${inset}) translate(${-cx} ${-cy})`}
        />
        {children}
      </g>
      {away < 1 && (
        <g
          transform={`translate(${-depth[0] * 1.5 * away} ${-depth[1] * 1.5 * away})`}
          opacity={1 - clamp((away - 0.55) / 0.4)}
        >
          {slices(0, -0.34, -0.34)}
        </g>
      )}
    </g>
  );
};

/** Round holes with a lit lower edge, from `scatter`. */
export const Pores: React.FC<{
  spots: readonly { x: number; y: number; r: number; turn: number }[];
  dark: string;
  light: string;
}> = ({ spots, dark, light }) => (
  <g>
    {spots.map((p, i) => (
      <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.turn})`}>
        <ellipse rx={p.r} ry={p.r * 0.74} fill={dark} />
        <ellipse
          cx={p.r * 0.16}
          cy={p.r * 0.18}
          rx={p.r * 0.8}
          ry={p.r * 0.58}
          fill={light}
        />
      </g>
    ))}
  </g>
);

/**
 * The round window into what the eye cannot see. It grows out of `from`, a
 * point on the object. Children are drawn at their final place and size.
 */
export const Lens: React.FC<{
  x?: number;
  y?: number;
  r?: number;
  from: Pt;
  grow?: number;
  /** Divides the window into two halves to compare. */
  split?: boolean;
  colors?: readonly [string, string];
  children: React.ReactNode;
}> = ({
  x = 360,
  y = 338,
  r = 262,
  from,
  grow = 1,
  split = false,
  colors = ["#1d5560", "#0d2d34"],
  children,
}) => {
  const id = useSafeId();
  const g = clamp(grow);
  const cx = lerp(from[0], x, g);
  const cy = lerp(from[1], y, g);
  const R = Math.max(1, lerp(24, r, g));
  const angle = Math.atan2(from[1] - cy, from[0] - cx);
  const side = (a: number, radius: number, at: Pt) =>
    `${at[0] + Math.cos(angle + a) * radius} ${at[1] + Math.sin(angle + a) * radius}`;
  return (
    <g>
      <radialGradient id={`${id}l`} cx=".42" cy=".36" r=".75">
        <stop offset="0" stopColor={colors[0]} />
        <stop offset="1" stopColor={colors[1]} />
      </radialGradient>
      <clipPath id={`${id}c`}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      {g > 0.02 && (
        <path
          d={`M${side(1.15, R, [cx, cy])}L${side(1.4, 25, from)}L${side(-1.4, 25, from)}L${side(-1.15, R, [cx, cy])}Z`}
          fill="#fff8df"
          opacity=".5"
        />
      )}
      <circle
        cx={from[0]}
        cy={from[1]}
        r="26"
        fill="none"
        stroke={CUT.red}
        strokeWidth="6"
      />
      {g > 0.02 && (
        <>
          <SoftShadow
            d={`M${cx - R - 10} ${cy + 12}a${R + 14} ${R + 14} 0 1 0 ${2 * R + 28} 0a${R + 14} ${R + 14} 0 1 0 ${-2 * R - 28} 0z`}
            opacity={0.25}
          />
          <g
            transform={`translate(${cx} ${cy}) scale(${R / r}) translate(${-x} ${-y})`}
          >
            <circle cx={x} cy={y} r={r + 13} fill={CUT.cream} />
            <circle cx={x} cy={y} r={r} fill={`url(#${id}l)`} />
            <g clipPath={`url(#${id}c)`}>
              {split && (
                <rect
                  x={x}
                  y={y - r}
                  width={r}
                  height={2 * r}
                  fill={CUT.water}
                  opacity=".13"
                />
              )}
              {children}
              {split && (
                <path
                  d={`M${x} ${y - r}v${2 * r}`}
                  stroke={CUT.cream}
                  strokeWidth="5"
                />
              )}
            </g>
            <path
              d={`M${x - r * 0.91} ${y - 8}A${r * 0.915} ${r * 0.915} 0 0 1 ${x - r * 0.76} ${y - r * 0.5}`}
              stroke="#fff"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              opacity=".4"
            />
          </g>
        </>
      )}
    </g>
  );
};

/** Long molecule or string of cells: beads on a line. */
export const Chain: React.FC<{
  line: readonly Pt[];
  color?: string;
  dark?: string;
  size?: number;
}> = ({ line, color = CUT.gold, dark = "#8a4f1f", size = 6 }) => {
  const beads: Pt[] = [];
  let left = 0;
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let t = left;
    for (; t < l; t += size * 2.5)
      beads.push([
        a[0] + ((b[0] - a[0]) * t) / l,
        a[1] + ((b[1] - a[1]) * t) / l,
      ]);
    left = t - l;
  }
  return (
    <g>
      <path
        d={`M${line.map((p) => p.join(" ")).join("L")}`}
        fill="none"
        stroke={dark}
        strokeWidth={size * 1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {beads.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${size / 6})`}>
          <circle cx="1" cy="1.5" r="6.6" fill={dark} />
          <circle r="6" fill={color} />
          <circle cx="-1.8" cy="-2" r="1.7" fill="#fff6dc" opacity=".85" />
        </g>
      ))}
    </g>
  );
};

export const Drop: React.FC<{
  at: Pt;
  s?: number;
  opacity?: number;
  color?: string;
  dark?: string;
}> = ({ at, s = 1, opacity = 1, color = CUT.water, dark = "#4a9fb6" }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} opacity={opacity}>
    <path
      d="M0-15C5-6 10-1 10 5A10 10 0 0 1-10 5C-10-1-5-6 0-15z"
      fill={color}
    />
    <path d="M0-15C5-6 10-1 10 5A10 10 0 0 1 1 15C7 8 5-3 0-15z" fill={dark} />
    <ellipse cx="-4" cy="3" rx="2" ry="4" fill="#eafaff" />
  </g>
);

/** Flat layers of skin, soil, rock or wall, with uneven borders. */
export const Strata: React.FC<{
  x: number;
  y: number;
  width: number;
  layers: readonly { height: number; color: string; light?: string }[];
  /** Height of the waves between layers. */
  wobble?: number;
}> = ({ x, y, width, layers, wobble = 6 }) => {
  const tops = layers.map((_, i) =>
    layers.slice(0, i).reduce((a, l) => a + l.height, y),
  );
  const edge = (i: number) =>
    Array.from({ length: 41 }, (_, k) => {
      const u = k / 40;
      const w = i ? wobble : wobble * 0.4;
      const lift =
        Math.sin(u * 9 + i * 2.1) * w + Math.sin(u * 23 + i) * w * 0.35;
      return `${x + width * u} ${tops[i] + lift}`;
    }).join("L");
  const end = y + layers.reduce((a, l) => a + l.height, 0);
  return (
    <g>
      {layers.map((l, i) => (
        <g key={i}>
          <path d={`M${edge(i)}V${end}H${x}Z`} fill={l.color} />
          <path
            d={`M${edge(i)}`}
            stroke={l.light ?? CUT.cream}
            strokeWidth="4"
            fill="none"
            opacity=".6"
          />
        </g>
      ))}
    </g>
  );
};

/** Thermometer; use `level` 0 to 1 and a short value such as "4°C". */
export const Gauge: React.FC<{
  at: Pt;
  level: number;
  text: string;
  color?: string;
}> = ({ at, level, text, color = CUT.cold }) => {
  const h = 82 * clamp(level);
  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <rect x="-19" width="38" height="138" rx="19" fill={CUT.cream} />
      <circle cy="140" r="29" fill={CUT.cream} />
      <rect x="-6" y="18" width="12" height="104" rx="6" fill="#c9dcd6" />
      <rect x="-6" y={118 - h} width="12" height={h + 14} fill={color} />
      <circle cy="140" r="23" fill={color} />
      {[30, 48, 66, 84, 102].map((y) => (
        <path key={y} d={`M10 ${y}h7`} stroke={CUT.ink} strokeWidth="2.500" />
      ))}
      <text
        y="146"
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight="700"
        fontSize="17"
        fill="#fff"
      >
        {text}
      </text>
    </g>
  );
};

const PLATES = {
  cream: [CUT.cream, CUT.ink],
  ink: [CUT.ink, CUT.cream],
  gold: [CUT.gold, CUT.ink],
  red: [CUT.red, "#fff"],
} as const;

/** Name plate of two to four words, centred on `at`. */
export const Label: React.FC<{
  at: Pt;
  text: string;
  plate?: keyof typeof PLATES;
  show?: number;
}> = ({ at, text, plate = "cream", show = 1 }) => {
  const s = clamp(show);
  const width = text.length * 13.4 + 40;
  if (s === 0) return null;
  return (
    <g transform={`translate(${at[0]} ${at[1] + (1 - s) * 14})`} opacity={s}>
      <rect
        x={-width / 2}
        y="-22"
        width={width}
        height="44"
        rx="6"
        fill={PLATES[plate][0]}
      />
      <text
        y="8"
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight="700"
        fontSize="24"
        fill={PLATES[plate][1]}
      >
        {text}
      </text>
    </g>
  );
};

/** Curved arrow that draws itself. `bend` is its sideways bulge in pixels. */
export const Arrow: React.FC<{
  from: Pt;
  to: Pt;
  bend?: number;
  draw?: number;
  color?: string;
  /** Leave out the head for a leader line. */
  head?: boolean;
}> = ({ from, to, bend = 0, draw = 1, color = CUT.red, head = true }) => {
  const u = clamp(draw);
  if (u === 0) return null;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const l = Math.hypot(dx, dy) || 1;
  const mid: Pt = [
    (from[0] + to[0]) / 2 + (dy / l) * bend * 2,
    (from[1] + to[1]) / 2 - (dx / l) * bend * 2,
  ];
  // The part of the curve drawn so far, and its direction at the tip.
  const a: Pt = [lerp(from[0], mid[0], u), lerp(from[1], mid[1], u)];
  const b: Pt = [lerp(mid[0], to[0], u), lerp(mid[1], to[1], u)];
  const tip: Pt = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  const turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g
      fill="none"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M${from.join(" ")}Q${a.join(" ")} ${tip.join(" ")}`} />
      {head && (
        <path
          d="M-17-12L0 0L-17 12"
          transform={`translate(${tip.join(" ")}) rotate(${turn})`}
        />
      )}
    </g>
  );
};

/** Dark lettering with a pale outline. Use once, above all shots. */
export const CutawayCaptions: React.FC<{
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
          marginBottom: 128,
          textAlign: "center",
          textWrap: "balance",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 38,
          lineHeight: 1.28,
          color: CUT.ink,
          WebkitTextStroke: "9px #eef8f4",
          paintOrder: "stroke fill",
          opacity: enter,
          translate: `0 ${(1 - enter) * 8}px`,
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};
