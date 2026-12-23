import React, { memo } from "react";
import { AbsoluteFill } from "remotion";
import type { Projector } from "../../characters/human";
import { DawnRiver, Lotus, Terraces } from "./Paintings";

/** All flat scenery is authored in centimetres, Y down from the floor line. */
export const WALL = -1.5;
const LEFT = -760;
const RIGHT = 420;
const SPAN = RIGHT - LEFT;

const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v < to; v += step) out.push(v);
  return out;
};

const Gilt: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  border: number;
  children: React.ReactNode;
}> = ({ x, y, w, h, border: b, children }) => (
  <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
    <rect
      x={-b + 3}
      y={-b + 6}
      width={w + 2 * b}
      height={h + 2 * b}
      fill="#1c0f1a"
      opacity=".45"
    />
    <path d={`M${-b} ${-b}H${w + b}L${w} 0H0z`} fill="#e9bd62" />
    <path d={`M${-b} ${-b}L0 0V${h}L${-b} ${h + b}z`} fill="#c98f3c" />
    <path d={`M${w + b} ${-b}L${w} 0V${h}L${w + b} ${h + b}z`} fill="#a86f2e" />
    <path d={`M${-b} ${h + b}L0 ${h}H${w}L${w + b} ${h + b}z`} fill="#8a5526" />
    <g fill="none">
      <rect
        x={-b * 0.72}
        y={-b * 0.72}
        width={w + b * 1.44}
        height={h + b * 1.44}
        stroke="#ffe3a0"
        strokeWidth={b * 0.09}
        opacity=".8"
      />
      <rect
        x={-b * 0.42}
        y={-b * 0.42}
        width={w + b * 0.84}
        height={h + b * 0.84}
        stroke="#7a4521"
        strokeWidth={b * 0.16}
      />
      <rect
        x={-b * 0.42}
        y={-b * 0.42}
        width={w + b * 0.84}
        height={h + b * 0.84}
        stroke="#f0c873"
        strokeWidth={b * 0.07}
        strokeDasharray={`${b * 0.16} ${b * 0.16}`}
      />
      <rect
        x={-b * 0.1}
        y={-b * 0.1}
        width={w + b * 0.2}
        height={h + b * 0.2}
        stroke="#5c3019"
        strokeWidth={b * 0.12}
      />
    </g>
    {[
      [-b * 0.5, -b * 0.5],
      [w + b * 0.5, -b * 0.5],
      [-b * 0.5, h + b * 0.5],
      [w + b * 0.5, h + b * 0.5],
      [w / 2, -b * 0.55],
      [w / 2, h + b * 0.55],
    ].map(([cx, cy], i) => (
      <g key={i} transform={`translate(${cx} ${cy}) scale(${b / 14})`}>
        <circle r="6.500" fill="#8a5526" />
        <path d="M0-7Q3-3 7 0 3 3 0 7-3 3-7 0-3-3 0-7z" fill="#f3cb74" />
        <circle r="2.200" fill="#fff0bd" />
      </g>
    ))}
    {children}
    <path d={`M0 0H${w}V3Q${w / 2} 5 0 3z`} fill="#160c16" opacity=".35" />
  </g>
);

const Lamp: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M0 0q0-16 10-14"
      stroke="#7a4b25"
      strokeWidth="2.400"
      fill="none"
      transform="translate(-2 6)"
    />
    <rect x={-w / 2} y="-12" width={w} height="6" rx="3" fill="#d6a24e" />
    <rect x={-w / 2} y="-12" width={w} height="2" rx="1" fill="#ffe6a8" />
    <rect
      x={-w / 2 + 2}
      y="-6.500"
      width={w - 4}
      height="1.600"
      fill="#fff6d8"
    />
  </g>
);

const Pilaster: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect
      x="-15"
      y="-398"
      width="36"
      height="386"
      fill="#25131f"
      opacity=".32"
    />
    <rect x="-17" y="-392" width="34" height="380" fill="#cdb596" />
    <rect x="8" y="-392" width="9" height="380" fill="#a58a70" />
    {[-9, -2, 5].map((v) => (
      <g key={v}>
        <rect
          x={v - 1.6}
          y="-372"
          width="3.200"
          height="272"
          rx="1.600"
          fill="#9a7f67"
        />
        <rect x={v + 1.1} y="-372" width="1" height="272" fill="#ecd9b9" />
      </g>
    ))}
    <path d="M-21-392h42l4-14h-50z" fill="#e2cba7" />
    <path
      d="M-19-380q-8-1-7-8 1-5 7-4M19-380q8-1 7-8-1-5-7-4"
      fill="none"
      stroke="#e2cba7"
      strokeWidth="4"
    />
    <rect x="-20" y="-96" width="40" height="84" fill="#c2a98a" />
    <rect
      x="-13"
      y="-86"
      width="26"
      height="62"
      fill="none"
      stroke="#957a62"
      strokeWidth="1.600"
    />
    <rect x="-24" y="-18" width="48" height="18" fill="#a98e73" />
    <rect x="-24" y="-18" width="48" height="3" fill="#e6d1ae" />
  </g>
);

const Wall = memo(() => (
  <g>
    <defs>
      <pattern id="damask" width="44" height="60" patternUnits="userSpaceOnUse">
        <path
          d="M22 4q9 9 0 22-9-13 0-22zM22 30q14-6 13 7-6 7-13-2-7 9-13 2-1-13 13-7zM22 44v12M0 34q9 9 0 22M44 34q-9 9 0 22M0 0q12-4 11 6-5 6-11-1M44 0q-12-4-11 6 5 6 11-1"
          fill="#7d4451"
          opacity=".5"
        />
      </pattern>
      <radialGradient id="pool">
        <stop offset="0" stopColor="#ffd08a" stopOpacity=".62" />
        <stop offset=".55" stopColor="#f2a56b" stopOpacity=".22" />
        <stop offset="1" stopColor="#f2a56b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="wall-fall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1f1023" stopOpacity=".72" />
        <stop offset=".45" stopColor="#1f1023" stopOpacity=".12" />
        <stop offset="1" stopColor="#1f1023" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="dado" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d9c29f" />
        <stop offset="1" stopColor="#b1967a" />
      </linearGradient>
    </defs>
    <rect x={LEFT} y="-640" width={SPAN} height="640" fill="#69363f" />
    <rect x={LEFT} y="-420" width={SPAN} height="330" fill="url(#damask)" />
    <ellipse cx="15" cy="-262" rx="205" ry="205" fill="url(#pool)" />
    <ellipse cx="-352" cy="-205" rx="105" ry="135" fill="url(#pool)" />
    <ellipse cx="-205" cy="-205" rx="105" ry="135" fill="url(#pool)" />
    <rect x={LEFT} y="-520" width={SPAN} height="430" fill="url(#wall-fall)" />

    {/* Dado, rail and skirting */}
    <rect x={LEFT} y="-94" width={SPAN} height="94" fill="url(#dado)" />
    {range(LEFT + 6, RIGHT, 62).map((x) => (
      <g key={x}>
        <rect x={x} y="-80" width="52" height="54" fill="#c4ab8b" />
        <path
          d={`M${x} -26V-80H${x + 52}`}
          fill="none"
          stroke="#8f755e"
          strokeWidth="1.800"
        />
        <path
          d={`M${x + 52} -80V-26H${x}`}
          fill="none"
          stroke="#f0ddbb"
          strokeWidth="1.800"
        />
      </g>
    ))}
    <rect x={LEFT} y="-100" width={SPAN} height="8" fill="#ecd8b4" />
    <rect x={LEFT} y="-93" width={SPAN} height="2.500" fill="#7f6552" />
    <rect x={LEFT} y="-15" width={SPAN} height="15" fill="#94795f" />
    <rect x={LEFT} y="-16" width={SPAN} height="2.500" fill="#e9d4ae" />

    {/* Cornice */}
    <rect x={LEFT} y="-412" width={SPAN} height="10" fill="#b49878" />
    <rect x={LEFT} y="-430" width={SPAN} height="18" fill="#d8c19d" />
    {range(LEFT, RIGHT, 12).map((x) => (
      <rect key={x} x={x} y="-426" width="6.500" height="11" fill="#957b63" />
    ))}
    <rect x={LEFT} y="-446" width={SPAN} height="16" fill="#c6ad8b" />
    <rect x={LEFT} y="-640" width={SPAN} height="194" fill="#4a2f3b" />

    <Pilaster x={-432} />
    <Pilaster x={-122} />
    <Pilaster x={172} />

    <Gilt x={-352} y={-206} w={70} h={90} border={9}>
      <Lotus />
    </Gilt>
    <Lamp x={-352} y={-268} w={34} />
    <Gilt x={-205} y={-206} w={80} h={95} border={9}>
      <Terraces />
    </Gilt>
    <Lamp x={-205} y={-270} w={34} />

    <Gilt x={15} y={-262} w={185} h={130} border={15}>
      <DawnRiver />
    </Gilt>
    <Lamp x={15} y={-344} w={84} />
    <path d="M-28-346L-104-180H134L58-346z" fill="#ffe2a6" opacity=".09" />

    {/* Labels */}
    {[
      [-300, -150],
      [-150, -150],
      [128, -178],
    ].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <rect x="-8" y="0" width="16" height="11" fill="#f5e9cf" />
        <path
          d="M-5.500 3.500h9M-5.500 6h7M-5.500 8.200h10"
          stroke="#8a705c"
          strokeWidth=".9"
        />
      </g>
    ))}
    <rect
      x={LEFT}
      y="-26"
      width={SPAN}
      height="26"
      fill="#2b1420"
      opacity=".16"
    />
  </g>
));
Wall.displayName = "Wall";

const Plinth = memo(() => (
  <g>
    <ellipse cx="6" cy="0" rx="34" ry="4.500" fill="#2a1420" opacity=".4" />
    <rect x="-24" y="-8" width="48" height="8" fill="#a99a94" />
    <rect x="-20" y="-88" width="40" height="80" fill="#d8ccc0" />
    <rect x="7" y="-88" width="13" height="80" fill="#a99a94" />
    <rect x="-24" y="-94" width="48" height="7" fill="#ece2d3" />
    <rect x="9" y="-94" width="15" height="7" fill="#bfb1a7" />
    <g transform="translate(0 -94)">
      <path d="M-8 0h16l-2-6h-12z" fill="#274b57" />
      <path
        d="M-6-5Q-24-22-17-40-13-50-6-54v-8h12v8q7 4 11 14 7 18-11 35z"
        fill="#3a7482"
      />
      <path
        d="M3-5Q15-24 9-42 7-50 2-54v-8h4v8q7 4 11 14 7 18-11 35z"
        fill="#25505f"
      />
      <path
        d="M-18-30q18 6 36 0M-17-25q17 6 34 0"
        stroke="#f0d9a4"
        strokeWidth="1.400"
        fill="none"
      />
      <path
        d="M-16-39q5-4 8 0t8 0 8 0 8 0"
        stroke="#e58f55"
        strokeWidth="1.700"
        fill="none"
      />
      <path
        d="M-13-44q-2 10-1 22"
        stroke="#a8d3cf"
        strokeWidth="2.200"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cy="-62" rx="8" ry="2" fill="#17323c" />
      <path d="M-9-62h18v-2.500h-18z" fill="#5a97a0" />
      <path
        d="M-7-57q-13 0-12 14M7-57q13 0 12 14"
        stroke="#2d5f6d"
        strokeWidth="2.800"
        fill="none"
      />
    </g>
  </g>
));
Plinth.displayName = "Plinth";

const POSTS = [-88, 22, 132];
const Barrier = memo(() => (
  <g>
    {POSTS.map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <ellipse cx="4" cy="1" rx="16" ry="3.500" fill="#2a1420" opacity=".4" />
        <ellipse cy="-1.500" rx="12" ry="3.400" fill="#8a5a2a" />
        <ellipse cy="-3" rx="11" ry="3" fill="#d9a54e" />
        <rect x="-1.900" y="-84" width="3.800" height="81" fill="#c48d3f" />
        <rect x="-1.200" y="-84" width="1.200" height="81" fill="#ffe3a0" />
        <rect
          x="-3.600"
          y="-80"
          width="7.200"
          height="5"
          rx="1"
          fill="#a87232"
        />
        <circle cy="-87" r="4" fill="#d9a54e" />
        <circle cx="-1.200" cy="-88.200" r="1.300" fill="#fff0c2" />
      </g>
    ))}
    {POSTS.slice(1).map((x, i) => {
      const from = POSTS[i];
      const mid = (from + x) / 2;
      const d = `M${from + 3} -78Q${mid} -34 ${x - 3} -78`;
      return (
        <g key={x} fill="none" strokeLinecap="round">
          <path d={d} stroke="#3c1220" strokeWidth="5" />
          <path d={d} stroke="#8f2b39" strokeWidth="3.600" />
          <path
            d={d}
            stroke="#cf5a58"
            strokeWidth="1"
            transform="translate(-.4 -1)"
          />
        </g>
      );
    })}
  </g>
));
Barrier.displayName = "Barrier";

/** The entrance pier the visitor steps out from behind. */
const Entrance = memo(() => (
  <g>
    <defs>
      <linearGradient id="pier" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2a1826" />
        <stop offset=".8" stopColor="#4a303a" />
        <stop offset="1" stopColor="#8a6656" />
      </linearGradient>
    </defs>
    <rect x="-800" y="-700" width="340" height="800" fill="url(#pier)" />
    <rect x="-466" y="-700" width="7" height="800" fill="#c79a72" />
    <rect x="-486" y="-700" width="3" height="800" fill="#2a1826" />
    <path d="M-800-14h344v14h-344z" fill="#7d5a4c" />
    <path d="M-800-16h345v3h-345z" fill="#d3a67c" />
  </g>
));
Entrance.displayName = "Entrance";

const TILE = 0.52;
const Floor: React.FC<{ p: Projector }> = ({ p }) => {
  const quad = (points: readonly (readonly [number, number])[]) =>
    `M${points
      .map(([x, z]) =>
        p
          .point(x, 0, Math.min(2.2, Math.max(WALL, z)))
          .map((v) => v.toFixed(1))
          .join(" "),
      )
      .join("L")}Z`;
  const dark: string[] = [];
  const inset: string[] = [];
  for (let i = -15; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const x = i * TILE;
      const z = WALL + (j + 0.5) * TILE;
      if ((i + j) % 2 === 0) {
        dark.push(
          quad([
            [x, z - TILE / 2],
            [x + TILE, z - TILE / 2],
            [x + TILE, z + TILE / 2],
            [x, z + TILE / 2],
          ]),
        );
      }
      const s = 0.055;
      inset.push(
        quad([
          [x, z - TILE / 2 - s],
          [x + s, z - TILE / 2],
          [x, z - TILE / 2 + s],
          [x - s, z - TILE / 2],
        ]),
      );
    }
  }
  const [, horizon] = p.point(0, 0, WALL);
  const spot = p.point(0.15, 0, -0.1);
  return (
    <g>
      <defs>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98a68" />
          <stop offset=".35" stopColor="#d9b48a" />
          <stop offset="1" stopColor="#a9785a" />
        </linearGradient>
        <radialGradient id="floor-light">
          <stop offset="0" stopColor="#fff0c9" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff0c9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wall-reflection" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2f3a" stopOpacity=".5" />
          <stop offset="1" stopColor="#5a2f3a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        y={horizon}
        width="720"
        height={1290 - horizon}
        fill="url(#floor)"
      />
      <path d={dark.join("")} fill="#8c5a4a" opacity=".62" />
      <path d={inset.join("")} fill="#5b3338" opacity=".8" />
      <rect y={horizon} width="720" height="90" fill="url(#wall-reflection)" />
      <ellipse
        cx={spot[0]}
        cy={spot[1]}
        rx="430"
        ry="95"
        fill="url(#floor-light)"
      />
    </g>
  );
};

export const MuseumBackdrop: React.FC<{ p: Projector }> = ({ p }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 720 1280" width="100%" height="100%">
      <rect width="720" height="1280" fill="#4a2f3b" />
      <g transform={p.plane(WALL)}>
        <Wall />
      </g>
      <Floor p={p} />
      <g transform={p.plane(-1.12)}>
        <g transform="translate(-278 0)">
          <Plinth />
        </g>
      </g>
      <g transform={p.plane(-0.72)}>
        <Barrier />
      </g>
    </svg>
  </AbsoluteFill>
);

const MOTES = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 137.5) % 720,
  y: 240 + ((i * 211.3) % 760),
  r: 1 + ((i * 7) % 5) * 0.35,
  phase: i * 1.9,
}));

export const MuseumForeground: React.FC<{ p: Projector; frame: number }> = ({
  p,
  frame,
}) => {
  const [beam] = p.point(-2.6, 0, -0.6);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 720 1280" width="100%" height="100%">
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2=".35" y2="1">
            <stop offset="0" stopColor="#ffe6b0" stopOpacity=".3" />
            <stop offset="1" stopColor="#ffe6b0" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="vignette" cx=".5" cy=".52" r=".78">
            <stop offset=".5" stopColor="#1d0c1c" stopOpacity="0" />
            <stop offset="1" stopColor="#1d0c1c" stopOpacity=".6" />
          </radialGradient>
        </defs>
        {[-560, 0, 560, 1120].map((x) => (
          <path
            key={x}
            d={`M${beam + x - 260} -20h110L${beam + x + 330} 1130H${beam + x + 40}z`}
            fill="url(#beam)"
            opacity=".6"
          />
        ))}
        {MOTES.map((m, i) => (
          <circle
            key={i}
            cx={m.x + 16 * Math.sin(frame * 0.011 + m.phase)}
            cy={m.y - frame * 0.14 + 9 * Math.sin(frame * 0.017 + m.phase * 2)}
            r={m.r}
            fill="#ffedc4"
            opacity={0.22 + 0.2 * Math.sin(frame * 0.03 + m.phase)}
          />
        ))}
        <g transform={p.plane(0.85)}>
          <Entrance />
        </g>
        <rect width="720" height="1280" fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
