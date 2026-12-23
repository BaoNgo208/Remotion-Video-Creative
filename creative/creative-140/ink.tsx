import type { ReactNode } from "react";

export type Beat = { id: string; p: number; t: number };
export const ink = "#173951",
  green = "#10695f",
  red = "#e64736",
  gold = "#ffbe53",
  white = "#fff6dd",
  skin = "#f7ae79";
export const series = (n: number) => Array.from({ length: n }, (_, i) => i);
export const sin = Math.sin;
export function ease(p: number, a = 0, b = 1) {
  const u = Math.max(0, Math.min(1, (p - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
export const at = (x: number, y: number, s = 1, r = 0) =>
  `translate(${x} ${y}) rotate(${r}) scale(${s})`;
export const Line = ({
  d,
  c = ink,
  w = 4,
  o = 1,
  draw = 1,
}: {
  d: string;
  c?: string;
  w?: number;
  o?: number;
  draw?: number;
}) => (
  <path
    d={d}
    fill="none"
    stroke={c}
    strokeWidth={w}
    opacity={o}
    pathLength={1}
    strokeDasharray={draw < 1 ? `${draw} 2` : undefined}
  />
);
export const Back = ({ c }: { c: string }) => <rect width="720" height="1280" fill={c} />;
export const Leaf = ({ c = green }: { c?: string }) => (
  <path d="M0 0Q-44 -30 -8 -91Q31 -53 0 0" fill={c} />
);
export const Flower = ({ c = red, size = 1 }: { c?: string; size?: number }) => (
  <g transform={`scale(${size})`}>
    {series(5).map((i) => (
      <path
        key={i}
        transform={`rotate(${72 * i})`}
        fill={c}
        d="M0 4Q-27 -16 -19 -33Q-9 -46 0 -39Q22 -46 22 -26Q21 -13 0 4"
      />
    ))}
    <circle r="10" fill={gold} />
    <circle r="4" fill="#9b422c" />
  </g>
);
export function Sheet({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 720 1280"
      width="720"
      height="1280"
      style={{ position: "absolute" }}
      strokeLinecap="round"
      strokeLinejoin="round"
      fontFamily="Arial, sans-serif"
    >
      <defs>
        {Object.entries({
          water: ["#99e1c1", "#269a91", "#073b54"],
          sky: ["#6dcabd", "#ffeac0", "#fbe1a1"],
          night: ["#101c42", "#315785", "#64a1a8"],
          tile: ["#fdf6df", "#c3e5df", "#6baaba"],
          soup: ["#ad3626", "#e95822", "#ffb344"],
          china: ["#d8f0d9", "#fff9df", "#94bec1"],
          wood: ["#743638", "#ac5838", "#eda659"],
          page: ["#ffeab9", "#fff7de", "#edcc91"],
          dawn: ["#6989ac", "#ffbb83", "#ffe9a5"],
          wall: ["#ffea99", "#eeb560", "#ce7849"],
        }).map(([id, colors]) => (
          <linearGradient key={id} id={id} x2={id === "china" ? ".94" : ".18"} y2="1">
            {colors.map((c, i) => (
              <stop key={c} offset={i * 0.5} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id="glow">
          <stop stopColor="#fff3b9" />
          <stop offset="1" stopColor="#fff4bd" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="silk"
          width="102"
          height="116"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-17)"
        >
          <rect width="102" height="116" fill="#922f47" />
          <path d="M51 52Q15 25 13 70M52 61Q49 95 86 95" fill="#ff9380" />
          <g transform="translate(56 47)">
            <Flower c="#ffd3a0" size={0.59} />
          </g>
          <circle cx="16" cy="91" r="5" fill="#f76f54" />
        </pattern>
        <pattern id="tiles" width="151" height="151" patternUnits="userSpaceOnUse">
          <path d="M0 151V0H151" stroke="#588a9b" fill="none" strokeWidth="6" opacity=".42" />
          <path d="M5 149V4H150" stroke="white" fill="none" strokeWidth="3" />
        </pattern>
        <pattern id="grain" width="410" height="154" patternUnits="userSpaceOnUse">
          <rect width="410" height="154" fill="url(#wood)" />
          <path
            d="M0 115Q152 92 240 122T410 114M0 11Q115 36 302 21L410 11M133 34Q227 80 410 54M0 70Q53 44 100 74"
            fill="none"
            stroke="#592a37"
            opacity=".28"
            strokeWidth="4"
          />
          <path d="M0 0H410" stroke="#5e3236" strokeWidth="12" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}

export const Vapor = ({
  t,
  x = 360,
  y = 600,
  s = 1,
}: {
  t: number;
  x?: number;
  y?: number;
  s?: number;
}) => (
  <g transform={at(x, y, s)}>
    {series(5).map((i) => {
      const u = (t * 0.36 + i * 0.21) % 1;
      return (
        <g key={i} transform={at(((i % 3) - 1) * 76 + 24 * sin(t + i), -u * 260, 1 + u)}>
          <path
            d="M0 0C-73 -83 70 -98 14 -170Q95 -127 32 -65Q0 -33 0 0"
            fill={white}
            opacity={0.55 * sin(u * Math.PI)}
          />
        </g>
      );
    })}
  </g>
);

export function Water({ t }: { t: number }) {
  return (
    <>
      <Back c="url(#water)" />
      <path d="M0 55Q240 170 0 503L0 738Q194 689 264 512T380 0" fill="#84e4ca" opacity=".38" />
      {series(47).map((i) => (
        <g
          key={i}
          transform={at(
            ((i * 179) % 810) - 45 + 29 * sin(t * 1.4 + i),
            i * 28 + 7 * sin(i + t * 2),
            0.38 + (i % 6) * 0.2,
          )}
        >
          <path
            d="M-55 1Q-28 -6 5 0L83 -2Q11 8 -55 1"
            fill={i % 4 === 0 ? "#09556a" : white}
            opacity={0.21 + 0.16 * (i % 4)}
          />
        </g>
      ))}
      {series(6).map((i) => (
        <g
          key={i}
          transform={at(
            70 + i * 104 + 19 * sin(t + i),
            250 + ((183 * i) % 700),
            0.4,
            i * 47 + 5 * t,
          )}
        >
          <path d="M0 0Q-51 -8 -45 -37Q-18 -39 0 0" fill={red} />
        </g>
      ))}
    </>
  );
}

export function Fritter() {
  return (
    <g>
      <path
        d="M-5 -20Q15 -30 32 -21T74 -25Q103 -30 112 -15Q130 9 104 22Q76 28 54 17Q29 29 -2 21L5 10L-4 5L4 -5Z"
        fill="#c0661e"
        stroke="#964921"
        strokeWidth="3"
      />
      <path
        d="M0 -21Q15 -30 32 -21T74 -25Q103 -30 112 -15Q100 -4 78 -6L0 -1L5 -11Z"
        fill="#ffbf48"
      />
      <Line d="M8 8Q37 16 63 7T107 8M17 -17L26 -16M66 -14L83 -19" c="#ffdb73" w={6} />
    </g>
  );
}

export function Bowl({ t, steam = true }: { t: number; steam?: boolean }) {
  return (
    <g>
      <ellipse cy="140" rx="87" ry="20" fill="#15374b" opacity=".24" />
      <path d="M-85 104V137Q0 178 85 137V105" fill="url(#china)" stroke={ink} strokeWidth="4" />
      <path
        d="M-184 0Q-174 128 0 139Q168 131 184 0"
        fill="url(#china)"
        stroke={ink}
        strokeWidth="5"
      />
      <Line d="M-163 55Q0 168 163 55M-146 78Q0 174 146 78" c="#30778c" w={4} />
      <ellipse rx="184" ry="92" fill={white} stroke={ink} strokeWidth="5" />
      <ellipse rx="170" ry="80" fill="url(#soup)" stroke="#297788" strokeWidth="4" />
      {series(8).map((i) => (
        <g key={i} transform={at(-27 + i * 5, 2 + i * 3, 1, i * 11 - 35)}>
          <Line d="M-81 9Q-128 -27 -48 -23T55 -32Q101 -35 69 7T-15 11T-80 6" c="#ffe9ac" w={4} />
        </g>
      ))}
      {[-104, 69].map((x, i) => (
        <g key={i} transform={at(x, i ? 28 : -18, 1, i ? 152 : -21)}>
          <path d="M-51 0Q0 77 55 0Z" fill="#c32b26" stroke="#992522" strokeWidth="3" />
          <path d="M-41 2Q4 57 47 2L16 2L7 17L-3 3" fill="#ff7f49" />
          <Line d="M-28 8l7 5m39 1l10 -6" c="#ffdc70" w={5} />
        </g>
      ))}
      {series(4).map((i) => (
        <g key={i} transform={at(6 + i * 30, -43 + 6 * (i % 2), 0.56, i * 18 - 25)}>
          <rect x="-28" y="-21" width="60" height="56" rx="9" fill="#a35331" />
          <rect x="-28" y="-28" width="60" height="43" rx="8" fill="#ffbd65" />
          <Line d="M-17 -15l26 7" c="#ffdf91" />
        </g>
      ))}
      {series(21).map((i) => (
        <g key={i} transform={at(100 * sin(i * 7), 45 * sin(i * 23), 1, i * 43)}>
          <rect width="20" height="9" rx="3" fill={i % 2 ? "#126a48" : "#82ba49"} />
        </g>
      ))}
      <g transform={at(-82, 40, 0.5, 80)}>
        <Leaf />
        <g transform="rotate(63)">
          <Leaf c="#49a351" />
        </g>
      </g>
      <g transform="translate(0 111) scale(1 .65)">
        <Flower c="#165d84" size={0.62} />
      </g>
      {steam ? <Vapor t={t} x={0} y={-20} s={0.61} /> : null}
    </g>
  );
}

export function Face({
  elder = false,
  blink = 0,
  talk = 0,
  gaze = 0,
}: {
  elder?: boolean;
  blink?: number;
  talk?: number;
  gaze?: number;
}) {
  const hair = elder ? "#585366" : "#172e45";
  return (
    <g>
      {elder ? <circle cx="60" cy="-113" r="67" fill={hair} /> : null}
      <path d="M-119 16Q-177 -170 0 -163Q155 -166 119 14L94 87H-91Z" fill={hair} />
      {[-1, 1].map((d) => (
        <g key={d} transform={at(d * 110, 20)}>
          <ellipse rx="18" ry="30" fill="#ed9668" />
          {elder ? <circle cy="47" r="9" fill={gold} /> : null}
        </g>
      ))}
      <path d="M-106 -54Q-118 80 -55 108Q0 145 55 111Q123 74 104 -63L-10 -117Z" fill={skin} />
      <path
        d="M-104 -63Q-100 61 -60 85Q-26 108 20 117Q-25 148 -75 97Q-113 64 -110 -43"
        fill="#cb6658"
        opacity=".53"
      />
      <path
        d="M-114 18Q-77 -40 -29 -56Q13 -70 29 -106Q61 -46 110 -30Q122 -136 10 -146Q-128 -149 -114 18"
        fill={hair}
      />
      {elder ? (
        <>
          <path
            d="M-110 -9Q-100 -132 36 -127Q-56 -104 -30 -74Q-94 -38 -110 -9M61 -119Q96 -90 108 -46L96 -61Z"
            fill="#ded7bb"
          />
          <Line d="M-85 -68Q-58 -113 8 -120M-92 -83Q-54 -135 18 -130" c="#aaa2a1" w={4} />
        </>
      ) : null}
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d} 1)`}>
          <ellipse cx="68" cy="47" rx="26" ry="14" fill="#ef7062" opacity=".53" />
          <Line d="M26 -21Q45 -34 71 -21" c={hair} w={7} />
          <Line d={elder ? "M26 15Q46 -3 68 11" : "M26 9Q48 -1 68 8"} w={5} />
          {!elder ? (
            <g transform={`translate(${46 + d * gaze} 9) scale(1 ${1 - blink})`}>
              <ellipse rx="9" ry="15" fill={ink} />
              <circle cx="3" cy="-6" r="3" fill={white} />
            </g>
          ) : (
            <Line d="M76 11l9 -4M73 19l10 3M35 52q17 9 15 24" c="#b75a49" w={2} />
          )}
        </g>
      ))}
      <Line d="M-3 16L-11 39L2 42" c="#b65848" w={4} />
      <path
        d={`M-28 68Q-3 ${elder ? 87 : 63} 28 65Q0 ${(elder ? 98 : 71) + talk * 23} -28 68`}
        fill="#862f38"
        stroke="#8f3836"
        strokeWidth="4"
      />
    </g>
  );
}
export function Bust({
  elder = false,
  blink = 0,
  talk = 0,
  gaze = 0,
  tilt = 0,
}: {
  elder?: boolean;
  blink?: number;
  talk?: number;
  gaze?: number;
  tilt?: number;
}) {
  return (
    <g>
      <path
        d="M-218 523L-195 253Q-185 171 -88 158L0 121L97 159Q182 175 196 263L213 519Z"
        fill={elder ? "url(#silk)" : "#268d8b"}
      />
      <path d="M-47 71L-54 159Q0 236 57 157L41 69" fill="#da7757" />
      <Line d="M-62 153L0 211L63 150M0 212V492" c={elder ? "#ffd998" : "#aadacd"} w={8} />
      <g transform={`rotate(${tilt} 0 120)`}>
        <Face {...{ elder, blink, talk, gaze }} />
      </g>
    </g>
  );
}
