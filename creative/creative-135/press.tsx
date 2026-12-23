import type { ReactNode } from "react";

export const ink = "#101622",
  jade = "#23626a",
  mist = "#86b4aa",
  red = "#e94932",
  wine = "#812c30",
  paper = "#ffe6b5",
  gold = "#ffb242";
export const hatch = "url(#hatch)",
  dots = "url(#dots)",
  dusk = "url(#dusk)",
  glow = "url(#glow)";
export const rows = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => draw(i));
export const rand = (n: number) => {
  const x = Math.sin(n * 412.77 + 8.117) * 14413;
  return x - Math.floor(x);
};
export const tr = (x: number, y: number, s = 1, a = 0, h = s) =>
  `translate(${x} ${y}) rotate(${a}) scale(${s} ${h})`;
export const ease = (p: number, a = 0, b = 1) => {
  const x = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export type Shot = { id: string; p: number; t: number };

export function Stock() {
  return (
    <defs>
      <pattern
        id="hatch"
        patternUnits="userSpaceOnUse"
        width="8"
        height="8"
        patternTransform="rotate(34)"
      >
        <rect width="2.7" height="8" fill={ink} opacity=".69" />
      </pattern>
      <pattern id="dots" patternUnits="userSpaceOnUse" width="9" height="9">
        <circle cx="2" cy="2" r="1.55" fill={ink} />
        <circle cx="6.5" cy="6.5" r="1.55" fill={ink} />
      </pattern>
      <pattern id="lights" patternUnits="userSpaceOnUse" width="24" height="38">
        <path d="M5 1h10v21H5z" fill={paper} />
        <path d="M5 9h10" stroke={ink} strokeWidth="2" />
      </pattern>
      <pattern id="news" patternUnits="userSpaceOnUse" width="180" height="78">
        {rows(7, (i) => (
          <path
            key={i}
            d={`M3 ${i * 10 + 3}h${160 - rand(i) * 27}`}
            stroke={ink}
            strokeWidth="5"
            strokeDasharray="22 3 31 4 11 3"
          />
        ))}
      </pattern>
      <linearGradient id="dusk" x2="0" y2="1">
        <stop stopColor={ink} />
        <stop offset=".49" stopColor={jade} />
        <stop offset=".78" stopColor={mist} />
        <stop offset="1" stopColor={paper} />
      </linearGradient>
      <radialGradient id="glow">
        <stop stopColor={paper} />
        <stop offset=".6" stopColor={gold} />
        <stop offset="1" stopColor={red} />
      </radialGradient>
      <linearGradient id="light" x2="1" y2="0">
        <stop stopColor={paper} />
        <stop offset="1" stopColor={paper} stopOpacity=".08" />
      </linearGradient>
      <linearGradient id="base" x2="0" y2="1">
        <stop offset=".6" stopColor={ink} stopOpacity="0" />
        <stop offset=".82" stopColor={ink} stopOpacity=".81" />
        <stop offset="1" stopColor={ink} />
      </linearGradient>
    </defs>
  );
}
export const Field = ({ color }: { color: string }) => (
  <rect x="-20" y="-20" width="760" height="1320" fill={color} />
);
export function Type({
  x,
  y,
  size,
  fill = ink,
  children,
  roman = false,
  anchor = "middle",
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  children: ReactNode;
  roman?: boolean;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={roman ? "Times New Roman" : "Arial"}
      fontStyle={roman ? "italic" : "normal"}
      fontWeight="bold"
      fontSize={size}
      letterSpacing={-size * 0.036}
      fill={fill}
    >
      {children}
    </text>
  );
}
export const Trace = ({
  d,
  p,
  color = red,
  w = 6,
}: {
  d: string;
  p: number;
  color?: string;
  w?: number;
}) => (
  <path
    d={d}
    fill="none"
    stroke={color}
    strokeLinecap="round"
    strokeWidth={w}
    pathLength="1"
    strokeDasharray="1 1"
    strokeDashoffset={1 - ease(p)}
  />
);

export function Rain({ t }: { t: number }) {
  return (
    <g stroke={paper} strokeWidth="2">
      {rows(92, (i) => {
        const y = ((rand(i) * 1500 + t * (310 + rand(i + 70) * 510)) % 1500) - 110;
        return (
          <path
            key={i}
            opacity={0.13 + rand(i + 140) * 0.46}
            d={`M${((rand(78 + i) * 1220 - y * 0.32 + 1340) % 1160) - 170} ${y}l-${9 + (i % 16)} ${28 + (i % 16) * 3}`}
          />
        );
      })}
    </g>
  );
}
export function Eye({ look = 0, close = 0 }: { look?: number; close?: number }) {
  const lid = 1 - close * 0.966;
  return (
    <g>
      <path d="M-190 -74Q-51 -159 157 -85L180 -57Q-33 -113 -190 -74" fill={ink} />
      <path
        d="M-178 -32Q-20 -136 163 -43M-116 68Q21 130 138 47"
        fill="none"
        stroke={ink}
        strokeWidth="5"
      />
      <g transform={tr(0, 0, 1, 0, lid)}>
        <path d="M-181 2Q-39 -134 178 0Q-6 126 -181 2" fill={paper} />
        <g transform={tr(look, 0)}>
          <circle r="61" fill={jade} />
          {rows(32, (i) => (
            <path
              key={i}
              transform={`rotate(${i * 11.25})`}
              stroke={mist}
              strokeWidth="3"
              d={`M0 39v${9 + rand(i) * 11}`}
            />
          ))}
          <circle r="37" fill={ink} />
          <circle cx="-20" cy="-24" r="13" fill={paper} />
          <circle cx="19" cy="13" r="5" fill={paper} />
        </g>
      </g>
      <path
        d={`M-190 5Q-59 ${-174 * lid} 190 -4Q-34 ${-119 * lid} -190 5M-179 1Q-24 ${137 * lid} 180 0Q-5 ${107 * lid} -179 1`}
        fill={ink}
      />
    </g>
  );
}

// A spectator in profile, drawn about the bridge of the nose and looking right.
export function Profile({
  skin = paper,
  hair = ink,
  accent = red,
  look = 0,
}: {
  skin?: string;
  hair?: string;
  accent?: string;
  look?: number;
}) {
  return (
    <g>
      <path
        fill={skin}
        d="M-137 174L-137 105C-157 57 -182 39 -167 -32C-151 -138 -34 -150 7 -86Q28 -55 13 -18L39 18Q43 26 18 28L22 39L14 47L20 53L13 60Q19 84 0 88L-52 84L-53 122L50 193L100 359H-289L-233 225Z"
      />
      <path fill={accent} d="M-142 100L-119 6L-34 18L-84 51L-51 83L-51 124L-101 152L-89 96Z" />
      <path fill={hatch} d="M-35 26L6 35L-37 53L-5 80L-52 84L-53 120L-110 73Z" />
      <path
        fill={hair}
        d="M-131 119Q-176 75 -176 34L-191 45L-182 9C-219 -68 -130 -142 -68 -123L-86 -139Q-51 -136 -20 -117L-22 -131Q38 -102 18 -56Q-13 -70 -58 -66L-101 -30L-107 9Q-135 -25 -139 13L-119 45Z"
      />
      <path
        d="M-166 -40Q-130 -99 -47 -95M-167 -56Q-129 -112 -68 -107M-160 -21L-102 -66"
        stroke={skin}
        opacity=".45"
        fill="none"
        strokeWidth="2"
      />
      <path
        fill={hair}
        d="M-67 -35L12 -29L9 -18L-65 -24ZM-46 -11L4 -14L-19 1L-41 4L-22 -3ZM5 22L19 24L-1 27ZM-18 43L22 39L16 46L-9 47ZM-57 84L0 88L-52 102Z"
      />
      <circle cx={-14 + look} cy="-9" r="7" fill={hair} />
      <circle cx={-12 + look} cy="-11" r="2.6" fill={skin} />
      <path fill={hair} d="M-282 240L-157 123L-70 168L-50 120L55 189L140 356H-303Z" />
      <path fill={accent} d="M-148 126L-66 166L20 287L-91 191ZM-53 122L49 188L72 243L-28 155Z" />
      <path
        d="M-203 172L-98 194L-42 311M-183 166L-93 190L-17 324"
        fill="none"
        stroke={skin}
        strokeWidth="2"
      />
    </g>
  );
}
export function Back({
  color = ink,
  rim = gold,
  style = 0,
}: {
  color?: string;
  rim?: string;
  style?: number;
}) {
  return (
    <g>
      <path
        fill={rim}
        d="M-52 42C-45 18 -16 29 -15 12Q-40 -46 0 -48Q39 -46 15 11L20 20Q55 24 58 45L61 90H-58Z"
      />
      <path
        fill={color}
        d="M-53 45Q-47 29 -14 23L-13 12Q-27 -2 -23 -27Q-22 -44 0 -45Q30 -43 24 -9L15 14L17 23Q56 29 58 45L62 93H-61Z"
      />
      {style % 3 === 1 ? (
        <path d="M-33 22Q-36 -53 -2 -48Q29 -51 34 28L12 42Z" fill={color} />
      ) : style % 3 === 2 ? (
        <circle cx="6" cy="-48" r="16" fill={color} />
      ) : null}
    </g>
  );
}
export function Sun({
  x,
  y,
  r,
  color = glow,
}: {
  x: number;
  y: number;
  r: number;
  color?: string;
}) {
  return (
    <g transform={tr(x, y)}>
      <circle r={r} fill={color} />
      <circle r={r} fill={dots} opacity=".21" />
      {rows(9, (i) => (
        <rect
          key={i}
          x={-r * 1.15}
          y={r * (0.23 + i * 0.09)}
          width={r * 2.3}
          height={i * 0.84 + 1}
          fill={ink}
          opacity={0.35}
        />
      ))}
    </g>
  );
}
export function Houses({
  seed = 0,
  color = ink,
  lit = 0.5,
}: {
  seed?: number;
  color?: string;
  lit?: number;
}) {
  return (
    <g>
      {rows(16, (i) => {
        const h = 90 + rand(i + seed) * 330,
          w = 79 + rand(i + 4) * 22;
        return (
          <g key={i} transform={tr(i * 80 - 240, -h)}>
            <path d={`M0 ${h + 700}V0H18V-17H${w - 20}V0H${w}V${h + 700}Z`} fill={color} />
            <path d="M29 -15v-53m7 50v-33" stroke={color} strokeWidth="4" />
            <rect
              width={w * 0.66}
              x="5"
              y="12"
              height={h - 20}
              fill="url(#lights)"
              opacity={lit * (0.3 + rand(i * 3) * 0.7)}
            />
            <rect x={w * 0.72} width={w * 0.28} height={h} fill={hatch} />
          </g>
        );
      })}
    </g>
  );
}
export function Hills({ p }: { p: number }) {
  return (
    <>
      {rows(4, (i) => (
        <g key={i} transform={tr(-p * (18 + i * 75), i * 107)}>
          <path
            d={`M-50 1520V${520 - i * 18}${rows(11, (j) => ` L${j * 120} ${322 + rand(i * 7 + j) * 216}`).join("")}V1520Z`}
            fill={[mist, jade, wine, ink][i]}
          />
          <path
            d="M0 550L133 456L222 519L490 410L830 554L1020 436V740H0Z"
            fill={hatch}
            opacity=".48"
          />
        </g>
      ))}
    </>
  );
}
export function Cottage({ p = 0 }: { p?: number }) {
  return (
    <g>
      <path d="M-95 0H113L181 26H-190Z" fill={ink} />
      {rows(6, (i) => (
        <g
          key={i}
          transform={tr(
            -90 + i * 30 + ease(p, i * 0.07, i * 0.07 + 0.55) * (200 + rand(i) * 300),
            -ease(p, i * 0.07, i * 0.07 + 0.55) * (270 + rand(i + 10) * 460),
            1,
            ease(p) * i * 26,
          )}
        >
          <rect width="31" y="-95" height="95" fill={i < 4 ? paper : jade} />
          <rect width="23" height={i === 2 ? 70 : 30} x="4" y={i === 2 ? -70 : -64} fill={ink} />
          <rect width="15" height="19" x="8" y="-60" fill={gold} />
        </g>
      ))}
      <g transform={tr(ease(p) * 370, -ease(p) * 680, 1, ease(p) * 84)}>
        <path d="M-115 -87L-30 -168H86L116 -87Z" fill={ink} />
        <path d="M-107 -87L-30 -161L40 -87Z" fill={red} />
        <circle cx="-30" cy="-114" r="12" fill={ink} />
      </g>
    </g>
  );
}
