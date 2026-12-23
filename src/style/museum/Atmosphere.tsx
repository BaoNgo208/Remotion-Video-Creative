import React, { useId } from "react";
import { useVideoConfig } from "remotion";
import type { Projector } from "../../characters/human";

const useGradientId = () => `g${useId().replace(/\W/g, "")}`;

/** Warm pool of lamp or sun light on a wall, in the wall plane's centimetres. */
export const LightPool: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  color?: string;
  strength?: number;
}> = ({ cx, cy, rx, ry, color = "#ffd08a", strength = 0.62 }) => {
  const id = useGradientId();
  return (
    <>
      <radialGradient id={id}>
        <stop offset="0" stopColor={color} stopOpacity={strength} />
        <stop offset=".55" stopColor={color} stopOpacity={strength * 0.35} />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </radialGradient>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
    </>
  );
};

/** Gradient that lets a wall fall into plum shadow toward its top. */
export const ShadowFall: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  strength?: number;
}> = ({ strength = 0.7, ...box }) => {
  const id = useGradientId();
  return (
    <>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1f1023" stopOpacity={strength} />
        <stop offset=".5" stopColor="#1f1023" stopOpacity={strength * 0.18} />
        <stop offset="1" stopColor="#1f1023" stopOpacity="0" />
      </linearGradient>
      <rect {...box} fill={`url(#${id})`} />
    </>
  );
};

/** Soft contact shadow for furniture, in the object plane's centimetres. */
export const ContactShadow: React.FC<{ cx?: number; rx: number }> = ({
  cx = 0,
  rx,
}) => (
  <ellipse
    cx={cx + rx * 0.14}
    cy={0}
    rx={rx}
    ry={rx * 0.13}
    fill="#2a1420"
    opacity=".4"
  />
);

/** Floor in exact perspective with the characters. `back` is the wall's z. */
export const PerspectiveFloor: React.FC<{
  p: Projector;
  back: number;
  base: string;
  dark: string;
  line: string;
  pattern?: "tiles" | "planks" | "plain";
  size?: number;
  /** World x of the brightest spot. */
  lightX?: number;
}> = ({
  p,
  back,
  base,
  dark,
  line,
  pattern = "tiles",
  size = 0.52,
  lightX = 0,
}) => {
  const id = useGradientId();
  const { width, height } = useVideoConfig();
  // Recover the lens distance so tiles never pass behind the camera.
  const k = (p.point(1, 0, 1)[0] - p.point(0, 0, 1)[0]) / p.unit;
  const near = Math.min(2.4, (k / (k - 1)) * 0.7);
  const at = (x: number, z: number) =>
    p
      .point(x, 0, Math.min(near, z))
      .map((v) => v.toFixed(1))
      .join(" ");
  const cells: string[] = [];
  const lines: string[] = [];
  const centre = Math.round(p.point(0, 0, 0)[0] / p.unit / size) * -1;
  for (let i = centre - 14; i < centre + 24 && pattern !== "plain"; i++) {
    const x = i * size;
    if (pattern === "planks") {
      lines.push(`M${at(x, back)}L${at(x, near)}`);
      for (let z = back + ((((i % 3) + 3) % 3) + 1) * 0.6; z < near; z += 2.1)
        lines.push(`M${at(x, z)}L${at(x + size, z)}`);
      if (i % 2 === 0)
        cells.push(
          `M${at(x, back)}L${at(x + size, back)}L${at(x + size, near)}L${at(x, near)}Z`,
        );
      continue;
    }
    for (let j = 0; back + j * size < near; j++) {
      const z = back + j * size;
      if (((i + j) % 2) + 2 === 2)
        cells.push(
          `M${at(x, z)}L${at(x + size, z)}L${at(x + size, z + size)}L${at(x, z + size)}Z`,
        );
    }
  }
  const [, horizon] = p.point(0, 0, back);
  const [spotX, spotY] = p.point(lightX, 0, 0);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1530" stopOpacity=".42" />
          <stop offset=".3" stopColor="#2a1530" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1530" stopOpacity=".34" />
        </linearGradient>
        <radialGradient id={`${id}l`}>
          <stop offset="0" stopColor="#fff0c9" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff0c9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect y={horizon} width={width} height={height * 2} fill={base} />
      <path
        d={cells.join("")}
        fill={dark}
        opacity={pattern === "planks" ? 0.3 : 0.6}
      />
      <path d={lines.join("")} stroke={line} strokeWidth="2" opacity=".55" />
      <rect
        y={horizon}
        width={width}
        height={Math.max(1, height - horizon)}
        fill={`url(#${id}s)`}
      />
      <ellipse
        cx={spotX}
        cy={spotY}
        rx={p.unit * 1.7}
        ry={p.unit * 0.36}
        fill={`url(#${id}l)`}
      />
    </g>
  );
};

const MOTES = Array.from({ length: 26 }, (_, i) => ({
  x: ((i * 137.5) % 720) / 720,
  y: (240 + ((i * 211.3) % 760)) / 1280,
  r: 1 + ((i * 7) % 5) * 0.35,
  phase: i * 1.9,
}));

/** Slanted light beams, drifting dust and the plum vignette of the style. */
export const Air: React.FC<{
  p: Projector;
  frame: number;
  beams?: number;
  beamColor?: string;
  motes?: boolean;
  vignette?: number;
}> = ({
  p,
  frame,
  beams = 0.6,
  beamColor = "#ffe6b0",
  motes = true,
  vignette = 0.6,
}) => {
  const id = useGradientId();
  const { width, height } = useVideoConfig();
  const [beam] = p.point(-2.6, 0, -0.6);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stopColor={beamColor} stopOpacity=".3" />
          <stop offset="1" stopColor={beamColor} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}v`} cx=".5" cy=".52" r=".78">
          <stop offset=".5" stopColor="#1d0c1c" stopOpacity="0" />
          <stop offset="1" stopColor="#1d0c1c" stopOpacity={vignette} />
        </radialGradient>
      </defs>
      {beams > 0 &&
        [-560, 0, 560, 1120].map((x) => (
          <path
            key={x}
            d={`M${beam + x - 260} -20h110L${beam + x + 330} ${height * 0.88}H${beam + x + 40}z`}
            fill={`url(#${id}b)`}
            opacity={beams}
          />
        ))}
      {motes &&
        MOTES.map((m, i) => (
          <circle
            key={i}
            cx={m.x * width + 16 * Math.sin(frame * 0.011 + m.phase)}
            cy={
              m.y * height -
              frame * 0.14 +
              9 * Math.sin(frame * 0.017 + m.phase * 2)
            }
            r={m.r}
            fill="#ffedc4"
            opacity={0.22 + 0.2 * Math.sin(frame * 0.03 + m.phase)}
          />
        ))}
      <rect width={width} height={height} fill={`url(#${id}v)`} />
    </g>
  );
};
