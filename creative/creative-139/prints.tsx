import type { ReactNode } from "react";

export const ink = "#13263a",
  night = "#0c192c",
  blue = "#285268",
  sea = "#368383",
  mint = "#94c4ae",
  cream = "#fff1cf",
  gold = "#f3bb62",
  rust = "#ab4439",
  red = "#eb5944",
  peach = "#ee9970",
  paper = "#f4dba7";
export const list = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);
export const T = (x: number, y: number, s = 1, r = 0) =>
  "translate(" + x + " " + y + ") rotate(" + r + ") scale(" + s + ")";
export const R = (angle: number, x = 0, y = 0) => "rotate(" + [angle, x, y].join(" ") + ")";
export const ease = (v: number, a = 0, b = 1) => {
  const u = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
export const bg = (color: string) => <rect width="720" height="1280" fill={color} />;
export const label = (
  x: number,
  y: number,
  size: number,
  text: string,
  color = cream,
  anchor: "middle" | "start" = "middle",
) => (
  <text
    x={x}
    y={y}
    fill={color}
    textAnchor={anchor}
    fontFamily="Times New Roman, serif"
    fontStyle="italic"
    fontSize={size}
  >
    {text}
  </text>
);
export const defs = (
  <defs>
    {Object.entries({
      sun: [red, gold, cream],
      dusk: [ink, blue, peach],
      day: [sea, mint, cream],
      night: [night, ink, sea],
      sand: [paper, cream, peach],
      fire: [rust, red, gold],
      deep: [sea, blue, night],
    }).map(([id, c]) => (
      <linearGradient key={id} id={id} x2="0" y2="1">
        <stop stopColor={c[0]} />
        <stop offset=".48" stopColor={c[1]} />
        <stop offset="1" stopColor={c[2]} />
      </linearGradient>
    ))}
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <path stroke={night} opacity=".28" strokeWidth="2" d="M0 0V8" />
    </pattern>
    <pattern id="goldline" width="5" height="9" patternUnits="userSpaceOnUse">
      <path stroke={cream} opacity=".38" strokeWidth="2" d="M0 1H5" />
    </pattern>
    <radialGradient id="glow">
      <stop stopColor={gold} stopOpacity=".68" />
      <stop offset="1" stopColor={peach} stopOpacity="0" />
    </radialGradient>
  </defs>
);
export const sun = (x: number, y: number, r: number, c = gold) => (
  <g transform={T(x, y)}>
    <circle r={r * 2} fill="url(#glow)" />
    <circle r={r} fill={c} />
    <circle r={r} fill="url(#goldline)" />
  </g>
);
export const birds = (x: number, y: number, p: number, s = 1, c = ink, n = 5) => (
  <g transform={T(x, y, s)}>
    {list(n, (i) => {
      const h = 12 * Math.sin(15 * p + i * 1.7);
      return (
        <path
          transform={T(i * 68 + 180 * p, 32 * Math.sin(i * 1.3) - 90 * p, 1 - i * 0.05, -9)}
          d={"M-27 " + -h + " Q-8 -9 0 2 Q10 -9 25 " + -h + " Q10 -4 0 8 Q-13 -5 -27 " + -h}
          fill={c}
        />
      );
    })}
  </g>
);
export const clouds = (p: number, c = cream) => (
  <g fill={c} opacity=".58">
    {list(5, (i) => (
      <path
        transform={T(((i * 413) % 900) - 340 + 110 * p, 140 + i * 94, 0.75 + (i % 3) * 0.33)}
        d="M0 0Q52 -17 88 -13Q116 -44 171 -39Q206 -72 259 -29Q328 -28 368 0Z M80 12H414L208 19Z"
      />
    ))}
  </g>
);
export const water = (p: number, y = 590, c = "url(#deep)") => (
  <g transform={T(0, y)}>
    <rect width="720" height="1000" fill={c} />
    {list(64, (i) => (
      <path
        d="M0 0L103 -2L65 4H17Z"
        fill={i % 3 ? cream : night}
        opacity={0.16 + (i % 4) * 0.07}
        transform={T(
          ((i * 311) % 850) - 90 + 19 * Math.sin(i * 11 + p * 7),
          i * 11 + 4 * Math.sin(i + p * 12),
          0.3 + (i % 8) / 7,
        )}
      />
    ))}
  </g>
);
export const sail = (x: number, y: number, s = 1, r = 0, c = cream) => (
  <g transform={T(x, y, s, r)}>
    <path d="M-94 -7L94 -10L59 20H-64Z" fill={ink} />
    <path d="M-85 0H79L68 9H-75Z" fill={red} />
    <path stroke={ink} strokeWidth="5" d="M-6 0V-176" />
    <path fill={c} d="M0 -170L83 -22H0ZM-13 -124Q-54 -76 -78 -18L-14 -22Z" />
    <path fill="url(#hatch)" d="M0 -170L23 -23H0Z" />
    <path fill={red} d="M-8 -174L-54 -161L-8 -152Z" />
  </g>
);
export const hills = (p: number, y = 570) => (
  <g transform={T(-100 * p, y)}>
    <path fill={sea} d="M-100 0Q128 -167 439 -80T970 -127V880H-100Z" />
    <path fill={mint} d="M-100 -102Q450 200 970 -48V880H-100Z" />
    <path fill={gold} d="M-100 170Q405 -52 970 64V880H-100Z" />
    <path fill="url(#hatch)" d="M-100 170Q405 -52 970 64V880H-100Z" />
    <path fill={blue} d="M-100 147Q456 217 970 489V880H-100Z" />
  </g>
);
export const pine = (x: number, y: number, s = 1, c = ink) => (
  <g transform={T(x, y, s)} fill={c}>
    <path d="M-5 0L-3 -62Q-57 -73 0 -298Q49 -81 5 -64L5 0Z" />
    <path fill="url(#hatch)" d="M0 -298Q49 -81 5 -64L5 0Z" />
  </g>
);
export const house = (x: number, y: number, s = 1, c = cream, light = ink) => (
  <g transform={T(x, y, s)}>
    <path fill={c} d="M-88 0V-100H45L92 -47V0Z" />
    <path fill={peach} d="M30 0V-90L92 -47V0Z" />
    <path fill={ink} d="M-65 -98V-132H-48V-98Z" />
    <path fill={rust} d="M-105 -66L-69 -118H47L104 -52L35 -95L17 -66Z" />
    <path fill={red} d="M-105 -66L-69 -118H47L17 -66Z" />
    <path fill={light} d="M-65 -45h17v25h-17ZM-25 -45h18v25h-18ZM48 0v-49h21V0Z" />
  </g>
);
export const town = (p: number, y: number, s = 1, c = paper, windows = ink) => (
  <g transform={T(-p * 180, y, s)}>
    {list(12, (i) => {
      const h = 130 + ((i * 73) % 160);
      return (
        <g transform={T(i * 119 - 125, 0)}>
          <rect width="122" height="820" y={-h} fill={i % 3 === 0 ? peach : c} />
          <path transform={T(0, -h)} d="M-7 0L16 -62H101L129 0Z M81 -57V-91H97V-57Z" fill={ink} />
          <path transform={T(0, -h)} fill="url(#hatch)" d="M91 0H121V510H91Z" />
          {list(12, (k) => (
            <path
              transform={T(14 + (k % 3) * 36, -h + 19 + Math.floor(k / 3) * 57)}
              fill={windows}
              d="M0 31V6Q8 -7 16 6V31Z M-3 33H19V36H-3Z"
            />
          ))}
        </g>
      );
    })}
  </g>
);
export const petal = (x: number, y: number, s: number, r: number) => (
  <path transform={T(x, y, s, r)} d="M0 0Q-75 -26 -39 -56Q-10 -80 19 -49Q24 -24 0 0" fill={red} />
);
export const bloom = (x: number, y: number, s = 1, p = 1) => (
  <g transform={T(x, y, s)}>
    {list(15, (i) => (
      <g transform={T(0, 0, (1 - i / 18) * (0.72 + 0.28 * p), i * 137 + 30 * p)}>
        <path
          d={"M-18 14Q-138 -18 -94 " + (-72 - 38 * p) + " Q-6 -164 76 -96 Q97 2 -18 14"}
          stroke={rust}
          strokeWidth="3"
          fill={i % 3 === 1 ? rust : red}
        />
        <path d="M-96 -82Q-35 -165 74 -96Q-41 -118 -96 -82" fill={peach} />
      </g>
    ))}
    <path d="M-17 0Q-6 -31 19 -9Q3 24 -17 0" fill={rust} />
  </g>
);
export const leaf = (x: number, y: number, s = 1, r = 0, c = sea) => (
  <g transform={T(x, y, s, r)}>
    <path d="M0 0Q-9 -83 122 -71Q85 9 0 0" fill={c} />
    <path d="M0 0L122 -71Q85 9 0 0" fill="url(#hatch)" />
    <path d="M0 0L82 -47" stroke={mint} strokeWidth="2" />
  </g>
);
export const portrait =
  "M-213 310Q-210 219 -110 178Q-61 155 -71 80C-185 5 -157 -213 4 -199Q118 -196 111 -76L137 -30Q140 -21 113 -17L111 -1L97 6L108 11Q99 21 103 39Q100 65 42 55Q35 121 87 154Q177 197 180 310Z";
export const face = (x: number, y: number, s: number, c = ink, hair = night, flip = 1) => (
  <g transform={T(x, y, s) + " scale(" + flip + " 1)"}>
    <path d={portrait} fill={c} />
    <circle cx="-133" cy="-74" r="63" fill={hair} />
    <path
      d="M-68 97C-211 13 -185 -208 -32 -218Q75 -235 112 -129Q64 -116 23 -60Q-24 -71 -9 -7Q-48 27 -68 97"
      fill={hair}
    />
    {list(7, (i) => (
      <path
        transform={T(i * 6, -i * 4)}
        d="M-142 -27Q-131 -163 9 -168"
        stroke={paper}
        opacity=".34"
        strokeWidth="2"
        fill="none"
      />
    ))}
    <path fill={night} d="M59 -76L97 -69L88 -62Z M56 -85Q62 -95 92 -86Z" />
    <path d="M-49 120Q-18 167 86 149L115 170Q6 201 -65 140Z" fill={cream} />
    <path d="M-207 309Q-225 194 -63 137Q-10 197 98 158Q211 228 190 310Z" fill={blue} />
    <path fill="url(#hatch)" d="M-207 309Q-225 194 -63 137L2 309Z" />
    <circle cy="-5" r="12" fill={gold} />
  </g>
);
export const wheel = (x: number, y: number, s: number, a: number, c = ink) => (
  <g transform={T(x, y, s, a)} stroke={c}>
    <circle r="92" strokeWidth="13" fill="none" />
    {list(10, (i) => (
      <path transform={R(i * 18)} d="M0 -88V88" strokeWidth="3" />
    ))}
    <circle r="12" fill={gold} />
  </g>
);
export const chair = (x: number, y: number, s: number, f = 1, c = ink) => (
  <g transform={T(x, y, s) + " scale(" + f + " 1)"} stroke={c} strokeWidth="14" fill="none">
    <path d="M-76 -280L-47 -112L-72 0M-52 -120H70L83 0 M-73 -249H-45L-24 -125" />
    <path fill={rust} strokeWidth="5" d="M-65 -139H79V-112H-65Z" />
  </g>
);
export const rays = (x: number, y: number, s: number, c = gold) => (
  <g transform={T(x, y, s)} fill={c}>
    {list(40, (i) => (
      <path d="M-2 -111L0 -186L2 -111Z" transform={R(9 * i)} />
    ))}
  </g>
);
export const trace = (d: string, p: number, c = cream, w = 5) => (
  <path
    d={d}
    fill="none"
    stroke={c}
    strokeWidth={w}
    strokeLinecap="round"
    pathLength="1"
    strokeDasharray="1"
    strokeDashoffset={1 - p}
  />
);
export type Shot = { id: string; p: number; t: number };
