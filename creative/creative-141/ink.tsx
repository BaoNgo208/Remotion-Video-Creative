import type { ReactNode, FC } from "react";
import { interpolate } from "remotion";

export type Shot = FC<{ p: number; t: number }>;
export const ink = "#142f34",
  dark = "#0c2229",
  jade = "#39736b",
  moss = "#8eac83",
  rice = "#ffefd0",
  red = "#df502e",
  gold = "#ffc461",
  blue = "#71bcd4",
  clay = "#c87953";
export const wash = (id: string) => "url(#" + id + ")";
export const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
export const r = (i: number) =>
  Math.abs(Math.sin(i * 173.41 + 1.45) * 25497.23) % 1;
export const ramp = (x: number, a = 0, b = 1) =>
  interpolate(x, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
export const ease = (x: number, a = 0, b = 1) => {
  const u = ramp(x, a, b);
  return u * u * (3 - 2 * u);
};
export const at = (x: number, y: number, s = 1, deg = 0) =>
  `translate(${x} ${y}) rotate(${deg}) scale(${s})`;
export const P = ({
  d,
  c = ink,
  s = "none",
  w = 3,
  o = 1,
}: {
  d: string;
  c?: string;
  s?: string;
  w?: number;
  o?: number;
}) => <path d={d} fill={c} stroke={s} strokeWidth={w} opacity={o} />;
export const L = ({
  d,
  c = ink,
  w = 3,
  o = 1,
  a = 1,
  dash,
}: {
  d: string;
  c?: string;
  w?: number;
  o?: number;
  a?: number;
  dash?: string;
}) => (
  <path
    d={d}
    fill="none"
    stroke={c}
    strokeWidth={w}
    opacity={o}
    pathLength={a < 1 ? 1 : undefined}
    strokeDasharray={a < 1 ? "1" : dash}
    strokeDashoffset={a < 1 ? 1 - a : 0}
  />
);
export const R = ({
  x = 0,
  y = 0,
  b = 720,
  h = 1280,
  c = ink,
  s = "none",
  w = 3,
  o = 1,
  k = 0,
}: {
  x?: number;
  y?: number;
  b?: number;
  h?: number;
  c?: string;
  s?: string;
  w?: number;
  o?: number;
  k?: number;
}) => (
  <rect
    x={x}
    y={y}
    width={b}
    height={h}
    fill={c}
    stroke={s}
    strokeWidth={w}
    opacity={o}
    rx={k}
  />
);
export const O = ({
  x,
  y,
  b,
  h = b,
  c = ink,
  s = "none",
  w = 3,
  o = 1,
}: {
  x: number;
  y: number;
  b: number;
  h?: number;
  c?: string;
  s?: string;
  w?: number;
  o?: number;
}) => (
  <ellipse
    cx={x}
    cy={y}
    rx={b}
    ry={h}
    fill={c}
    stroke={s}
    strokeWidth={w}
    opacity={o}
  />
);
export const Text = ({
  x,
  y,
  n = 33,
  c = ink,
  start = false,
  serif = false,
  children,
}: {
  x: number;
  y: number;
  n?: number;
  c?: string;
  start?: boolean;
  serif?: boolean;
  children: ReactNode;
}) => (
  <text
    x={x}
    y={y}
    fontFamily={
      serif ? "Times New Roman, serif" : "Segoe UI, Arial, sans-serif"
    }
    fill={c}
    textAnchor={start ? "start" : "middle"}
    fontSize={n}
    fontWeight="bold"
    letterSpacing={serif ? 0 : 0.6}
  >
    {children}
  </text>
);

export function Paint() {
  return (
    <defs>
      {Object.entries({
        sky: ["#328eb9", "#96d5e0", "#ffe4b2"],
        paper: ["#e8cf9d", "#fff0ca", "#eac59c"],
        wall: ["#436962", "#274449", dark],
        sun: ["#fffbd6", "#ffca68", "#d76e39"],
        floor: ["#789083", "#3c675e", "#143538"],
        water: ["#7dafa9", "#43818a", "#285667"],
        roof: ["#709487", "#31555a", "#142e36"],
        brass: ["#fff1ae", "#d89839", "#7e4524"],
      }).map(([id, colors]) => (
        <linearGradient key={id} id={id} x2="0%" y2="100%">
          {colors.map((c, i) => (
            <stop key={i} stopColor={c} offset={i / 2} />
          ))}
        </linearGradient>
      ))}
      <radialGradient id="lamp">
        <stop stopColor="#fffac3" stopOpacity=".92" />
        <stop offset=".5" stopColor={gold} stopOpacity=".34" />
        <stop offset="1" stopColor={gold} stopOpacity="0" />
      </radialGradient>
      <pattern
        id="hatch"
        width="9"
        height="23"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(32)"
      >
        <L d="M1 0V23M5 2V13" w={1.4} o={0.45} />
      </pattern>
      <pattern id="grid" width="38" height="38" patternUnits="userSpaceOnUse">
        <L d="M0 38V0H38" w={1.3} o={0.3} />
      </pattern>
      <pattern id="brick" width="90" height="44" patternUnits="userSpaceOnUse">
        <L d="M0 1H90M0 23H90M22 0V23M70 23V44" w={2} o={0.4} />
      </pattern>
    </defs>
  );
}

export const Cloud = ({
  x,
  y,
  z = 1,
}: {
  x: number;
  y: number;
  z?: number;
}) => (
  <g transform={at(x, y, z)}>
    <P
      d="M-180 42Q-118 36 -94 13Q-68 -16 -40 -4Q-22 -75 42 -70Q93 -68 100 -21Q141 -33 170 16L265 39L178 44L132 53L72 48L-45 58Z"
      c="#fff8de"
      o={0.88}
    />
    <P
      d="M-180 42L45 32L94 3L190 31L271 42L48 50L-15 56Z"
      c="#afdad5"
      o={0.62}
    />
    <L d="M-144 68l136 -6m114 1l184 -11" c={rice} w={5} />
  </g>
);

export const Sky = ({ t = 0 }: { t?: number }) => (
  <>
    <R x={-400} y={-450} b={1600} h={1810} c={wash("sky")} />
    <O x={526} y={258} b={171} c={wash("lamp")} o={0.6} />
    <O x={526} y={258} b={71} c="#fff8d6" />
    <Cloud x={32 + t * 9} y={355} z={1.24} />
    <Cloud x={637 + t * 6} y={530} z={0.91} />
    <Cloud x={380 + t * 4} y={614} z={0.43} />
    {seq(3).map((i) => (
      <L
        key={i}
        d={`M${242 + i * 58 + t * 12} ${238 - i * 22 + 18 * (i % 2)} q10 -4 18 6q7 -13 19 -11`}
        w={3}
      />
    ))}
  </>
);

export const Hills = ({ y = 600 }: { y?: number }) => (
  <g transform={at(0, y)}>
    <P
      d="M-380 150L-86 -67L-30 -42L55 -82L142 -6L203 -37L296 32L504 -113L545 -90L604 -126L853 60L991 510H-380Z"
      c="#79a29b"
    />
    <P
      d="M-280 122L43 -11L81 5L109 -8L333 87L629 -52L964 60V561H-280Z"
      c="#487a74"
    />
    <P d="M539 -72l65 -54l-33 67l-117 69l46 -58l-87 47Z" c={rice} o={0.36} />
    {seq(30).map((i) => (
      <R
        key={i}
        x={i * 37 - 125}
        y={67 - r(i) * 78}
        b={44}
        h={320}
        c={["#bdc4a3", "#96af99", "#7b9d90"][i % 3]}
      />
    ))}
  </g>
);

export const Antenna = ({
  x,
  y,
  z = 1,
}: {
  x: number;
  y: number;
  z?: number;
}) => (
  <g transform={at(x, y, z)}>
    <L
      d="M0 0L4 -310M-80 -265l196 -34M-47 -223L84 -248M-25 -241L0 -212L59 -260"
      w={5}
    />
    {seq(7).map((i) => (
      <L
        key={i}
        d={`M${-96 + 30 * i} ${-290 - 5 * i}l${55 - 3 * i} ${67 - 4 * i}`}
        w={3}
      />
    ))}
    <L d="M0 -188Q-38 -102 12 10" w={2} />
  </g>
);

export const Shoe = ({ color = red }: { color?: string }) => (
  <g>
    <P
      d="M-41 -6L-43 -41Q-34 -58 1 -50L28 -29Q63 -30 70 -9L67 0L-40 0Z"
      c={color}
      s={ink}
      w={4}
    />
    <P
      d="M-41 -9L30 -10Q30 -28 44 -25Q72 -24 70 -2Q41 6 -42 1Z"
      c={rice}
      s={ink}
    />
    <L d="M-30 -45Q-17 -36 0 -44M-2 -34l16 -5M6 -26l16 -5" c={rice} w={4} />
    <O x={-24} y={-24} b={6} c={rice} />
  </g>
);
