import React from "react";
import { interpolate } from "remotion";

export const ink = "#1d2327",
  blue = "#173b55",
  sea = "#286581",
  mist = "#9cbebb",
  leaf = "#536c56",
  straw = "#dca555",
  bark = "#985a38",
  red = "#b63524",
  skin = "#f1c39a",
  paper = "#f7e7c3",
  light = "#fff1cb";
export const font = '"Times New Roman", "Noto Serif", serif';
export const repeat = (n: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{fn(i)}</React.Fragment>);
export const move = (x: number, y: number, s = 1, r = 0) =>
  `translate(${x} ${y}) rotate(${r}) scale(${s})`;
export const lin = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const ease = (f: number, a: number, b: number) => {
  const t = lin(f, a, b);
  return t * t * (3 - 2 * t);
};
export const step = (f: number, hz = 8) => (Math.floor((f * hz) / 30) * 30) / hz;
export type Shot = { f: number; n: number };
export const line = (d: string, c = ink, w = 3, o = 1) => (
  <path
    d={d}
    stroke={c}
    strokeWidth={w}
    opacity={o}
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />
);
export const flat = (d: string, c = ink) => <path d={d} fill={c} />;
export const block = (d: string, c: string, w = 3, k = ink) => (
  <>
    <path
      d={d}
      fill={c}
      transform={c === ink ? undefined : c === red ? "translate(-1.7 1.2)" : "translate(1.6 -1.1)"}
    />
    {line(d, k, w)}
  </>
);
export const oval = (x: number, y: number, rx: number, ry: number, c: string, w = 0, k = ink) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c} stroke={k} strokeWidth={w} />
);
export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  c: string,
  w = 0,
  k = ink,
) => <rect x={x} y={y} width={width} height={height} fill={c} stroke={k} strokeWidth={w} />;
export const label = (x: number, y: number, text: string, size: number, c = ink) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={c}
    textAnchor="middle"
    fontFamily={font}
    fontWeight="bold"
  >
    {text}
  </text>
);
export const Seal = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={move(x, y, s, -4)}>
    {flat("M-21 -21L-6 -22L-4 -20L-2 -22L21 -20L22 17L17 21L-20 20L-19 12L-22 9Z", red)}
    {line(
      "M-17 -17H17V16H-15V-16M-11 -10L-6 -6M10 -11L6 -6M-12 -2H12M0 -12V12M-2 -1L-11 10M2 0L11 10",
      paper,
      2.7,
    )}
  </g>
);
export const Crest = ({ c = paper }: { c?: string }) => (
  <g>
    {oval(0, 0, 25, 25, "none", 2.8, c)}
    {repeat(5, (i) => (
      <g transform={`rotate(${i * 72})`}>
        {flat("M0 -4Q-15 -16 -4 -19L0 -15L4 -19Q15 -16 0 -4Z", c)}
      </g>
    ))}
    {oval(0, 0, 3, 3, c)}
  </g>
);
const gradient = (id: string, stops: string[]) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    {stops.map((c, i) => (
      <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />
    ))}
  </linearGradient>
);
export const Definitions = () => (
  <defs>
    {gradient("morning", [blue, sea, mist, "#ecd8a8", paper])}
    {gradient("evening", [blue, "#7c8784", "#e39158", "#f4bd75", paper])}
    {gradient("river", [mist, sea, blue])}
    {gradient("night", ["#101d2c", blue, sea])}
    <pattern id="waves" patternUnits="userSpaceOnUse" width="66" height="34">
      {rect(0, 0, 66, 34, blue)}
      {repeat(3, (i) => (
        <g transform={move(i % 2 ? 33 : 0, i * 17)}>
          {repeat(2, (j) => (
            <g transform={move(j * 66, 0)}>
              {repeat(4, (k) => oval(0, 0, 31 - k * 7, 30 - k * 7, blue, 1.6, "#78999c"))}
            </g>
          ))}
        </g>
      ))}
    </pattern>
    <pattern id="check" patternUnits="userSpaceOnUse" width="34" height="34">
      {rect(0, 0, 34, 34, leaf)}
      {rect(0, 0, 17, 17, "#809377")}
      {rect(17, 17, 17, 17, "#809377")}
    </pattern>
    <pattern id="hemp" patternUnits="userSpaceOnUse" width="78" height="45">
      {rect(0, 0, 78, 45, blue)}
      {line(
        "M0 0H78L0 45H78ZM39 0V45M0 0L13 22.5L0 45M13 22.5H65L78 0M65 22.5L78 45M39 0L13 22.5L39 45L65 22.5Z",
        mist,
        1.2,
        0.62,
      )}
    </pattern>
    <pattern
      id="reed"
      patternUnits="userSpaceOnUse"
      width="47"
      height="31"
      patternTransform="rotate(-8)"
    >
      {rect(0, 0, 47, 31, straw)}
      {line("M2 3Q34 2 45 5M0 10H15M22 9L47 12M8 21L36 19M-4 27H29M37 26L48 28", bark, 1.9)}
      {line("M3 17L27 14M31 24H45", paper, 2.4, 0.76)}
    </pattern>
    <pattern
      id="slats"
      width="106"
      height="138"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(13)"
    >
      {rect(0, 0, 106, 138, "#ad7043")}
      {rect(2, 0, 4, 138, ink)}
      {rect(8, 0, 2, 138, straw)}
      {line(
        "M20 -8Q27 43 17 98V144M36 17L35 100M85 -6Q83 21 87 53T87 144M73 8Q71 81 52 120M44 -3V5",
        ink,
        1.8,
        0.47,
      )}
      {line("M25 64L24 103M95 30L92 81M43 78Q48 27 65 21", straw, 2.5, 0.8)}
    </pattern>
    <pattern
      id="stripe"
      width="17"
      height="44"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(-10)"
    >
      {rect(0, 0, 17, 44, ink)}
      {rect(1, 0, 3, 44, sea)}
      {rect(6, 0, 1, 44, mist)}
    </pattern>
    <g id="bale">
      {block(
        "M-57 -38Q3 -49 57 -38C83 -34 85 31 59 38Q-12 49 -57 38C-90 38 -90 -30 -57 -38Z",
        "url(#reed)",
        4,
      )}
      {oval(-52, 0, 26, 38, straw, 3)}
      {repeat(14, (i) => (
        <g transform={`translate(-52 0) scale(.62 1) rotate(${i * 25.71})`}>
          {line("M0 -5L-6 -35M2 -13L3 -32", bark, 2.5)}
        </g>
      ))}
      {oval(-52, 0, 17, 26, "none", 2.5)}
      {oval(-52, 0, 5, 8, ink)}
      {repeat(3, (i) => (
        <g transform={move(-32 + 38 * i, 0)}>
          {line("M0 -39C24 -34 24 32 0 40", ink, 9)}
          {line("M0 -39C24 -34 24 32 0 40", paper, 4)}
          {line(
            "M4 -36L9 -37M12 -26L17 -28M16 -11L21 -11M16 5L21 5M13 20L19 21M8 33L12 35",
            bark,
            2,
          )}
        </g>
      ))}
      {line("M-26 -1Q22 3 77 -2", ink, 6)}
      {line("M-26 -2Q22 2 77 -3", paper, 2.8)}
    </g>
    <g id="coin">
      <path
        d="M-42 0a42 42 0 1 0 84 0a42 42 0 1 0 -84 0M-10 -10H10V10H-10Z"
        fill={straw}
        stroke={ink}
        strokeWidth={4}
        fillRule="evenodd"
      />
      {oval(0, 0, 35, 35, "none", 2, bark)}
      {repeat(4, (i) => (
        <g transform={`rotate(${90 * i})`}>
          {line("M-7 -28H7M0 -30V-16M-8 -23H9M-6 -16L-2 -21M3 -20L8 -16", ink, 2.5)}
        </g>
      ))}
    </g>
  </defs>
);

export const bale = (x: number, y: number, s = 1, r = 0) => (
  <use href="#bale" transform={move(x, y, s, r)} />
);
export const coin = (x: number, y: number, s = 1, r = 0) => (
  <use href="#coin" transform={move(x, y, s, r)} />
);
export const grain = (x: number, y: number, s = 1, r = 0) => (
  <g transform={move(x, y, s, r)}>
    {block("M-12 1C-11 -6 8 -9 12 -1C15 6 -11 9 -12 1Z", light, 1.3)}
    {line("M-8 2L-4 3", straw, 1.5)}
  </g>
);
export const heap = (x: number, y: number, s = 1) => (
  <g transform={move(x, y, s)}>
    {block(
      "M-143 2Q-128 -26 -103 -25Q-87 -46 -64 -40Q-29 -67 -4 -54Q27 -64 50 -47Q83 -51 109 -24Q135 -26 143 2Q2 47 -143 2Z",
      light,
    )}
    {repeat(54, (i) => (
      <g
        transform={move(
          Math.sin(i * 74.8) * (128 - 11 * (i % 6)),
          13 - (i % 6) * 11 + Math.cos(i * 8) * 6,
          1,
          i * 57,
        )}
      >
        {line("M-6 -2Q-2 5 6 1", i % 3 ? straw : ink, 1.6)}
      </g>
    ))}
  </g>
);
export const PrintTitle = ({
  title,
  f,
  left = false,
}: {
  title: string;
  f: number;
  left?: boolean;
}) => {
  const words = title.split(" ");
  const h = 85 + words.length * 37;
  return (
    <g opacity={ease(f, 0, 8)} transform={move(left ? 96 : 618, 76 - 16 * (1 - ease(f, 0, 12)))}>
      {rect(-50, 0, 100, h, paper, 3.8)}
      {rect(-44, 6, 88, h - 12, "none", 1.7)}
      {rect(-43, 7, 86, 55, red)}
      <g transform={move(0, 35, 0.86)}>
        <Crest />
      </g>
      {words.map((w, i) => (
        <React.Fragment key={i}>{label(0, 99 + 37 * i, w, 29)}</React.Fragment>
      ))}
      <g opacity={ease(f, 10, 13)}>
        <Seal x={-39} y={h + 20} s={1.5 - 0.45 * ease(f, 11, 17)} />
      </g>
    </g>
  );
};
