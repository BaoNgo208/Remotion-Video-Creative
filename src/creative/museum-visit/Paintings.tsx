import React from "react";
import { seeded } from "./seeded";

type Stroke = { d: string; color: string; width: number; opacity: number };

const strokes = (
  seed: number,
  count: number,
  make: (r: () => number) => Stroke,
): Stroke[] => {
  const random = seeded(seed);
  return Array.from({ length: count }, () => make(random));
};

const Strokes: React.FC<{ items: Stroke[] }> = ({ items }) => (
  <g fill="none" strokeLinecap="round">
    {items.map((s, i) => (
      <path
        key={i}
        d={s.d}
        stroke={s.color}
        strokeWidth={s.width}
        opacity={s.opacity}
      />
    ))}
  </g>
);

const pick = (r: () => number, colors: readonly string[]) =>
  colors[Math.floor(r() * colors.length) % colors.length];

const sky = strokes(17, 120, (r) => {
  const y = r() * 66;
  const x = r() * 185;
  const l = 12 + r() * 34;
  const warm = y > 36;
  return {
    d: `M${x} ${y}q${l / 2} ${-3 + r() * 5} ${l} ${-1 + r() * 3}`,
    color: warm
      ? pick(r, ["#f7c98a", "#f2a56b", "#ffe0a8", "#e98c62"])
      : pick(r, ["#5f97a0", "#86b3ab", "#3f7787", "#c9cfae", "#efc795"]),
    width: 1 + r() * 2.6,
    opacity: 0.25 + r() * 0.4,
  };
});

const water = strokes(91, 150, (r) => {
  const y = 80 + r() ** 1.2 * 50;
  const x = r() * 185;
  const l = 5 + r() * 24 * (0.4 + (y - 80) / 50);
  const glow = Math.abs(x + l / 2 - 92) < 26;
  return {
    d: `M${x} ${y}q${l / 2} ${-0.8 + r() * 1.6} ${l} 0`,
    color: glow
      ? pick(r, ["#ffdf9d", "#f7b56e", "#ffeec4"])
      : pick(r, ["#2c6474", "#4d8b92", "#1e4d60", "#8fb9ae", "#d99a6c"]),
    width: 0.6 + r() * 1.5,
    opacity: 0.35 + r() * 0.5,
  };
});

const foliage = strokes(33, 90, (r) => {
  const x = r() * 62;
  const y = 112 - Math.sin((x / 62) * 2.6) * 8 + r() * 18;
  return {
    d: `M${x} ${y}q${-1 + r() * 2} ${-3 - r() * 3} ${1 + r() * 3} ${-5 - r() * 5}`,
    color: pick(r, ["#23474a", "#2f6257", "#18363f", "#5b8259", "#b98a4a"]),
    width: 0.7 + r() * 1.2,
    opacity: 0.85,
  };
});

const Junk: React.FC<{ transform: string }> = ({ transform }) => (
  <g transform={transform}>
    <path d="M-26 3q24 7 54-3l-5 9q-20 5-42 1z" fill="#4a2424" />
    <path d="M-26 3q24 7 54-3l-1 2.4q-26 9-52 3z" fill="#a5553a" />
    <path d="M-5 5V-42M13 3V-30M-18 4V-24" stroke="#3a1d20" strokeWidth={1.2} />
    <path d="M-4-42Q18-36 14-4q-10 3-23 1Q-2-22-4-42z" fill="#c8452f" />
    <path d="M-4-42Q18-36 14-4l-7 1.2Q9-26-4-42z" fill="#e8794a" />
    <path d="M14-30q14 6 11 24-6 2-13 1 4-12 2-25z" fill="#b63d30" />
    <path d="M-17-24q8 5 7 21-7 1-14-1 7-9 7-20z" fill="#d9603c" />
    <g stroke="#6b2327" strokeWidth={0.6} fill="none">
      <path d="M-3.4-34q10 2 15 5M-4-26q11 1 17.500 5M-5-18q10 1 19 4M-7-10q12 1 21 3M15-22q6 2 8.500 4M14.500-14q6 1 10 3" />
    </g>
    <path
      d="M-20 13h44M-12 16h30M-4 19h16"
      stroke="#8a3b33"
      strokeWidth={1.1}
      opacity={0.5}
    />
  </g>
);

/** "Dawn on the river": the exhibition's main canvas, 185 x 130 cm. */
export const DawnRiver: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="dr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#356f80" />
        <stop offset=".45" stopColor="#9dbfae" />
        <stop offset=".78" stopColor="#f6c587" />
        <stop offset="1" stopColor="#ef9c66" />
      </linearGradient>
      <linearGradient id="dr-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e2a577" />
        <stop offset=".25" stopColor="#6b9c9c" />
        <stop offset="1" stopColor="#1f4f61" />
      </linearGradient>
      <radialGradient id="dr-sun">
        <stop offset="0" stopColor="#fff6d2" />
        <stop offset=".22" stopColor="#ffe3a0" />
        <stop offset=".28" stopColor="#ffd287" stopOpacity=".6" />
        <stop offset="1" stopColor="#ffd287" stopOpacity="0" />
      </radialGradient>
      <clipPath id="dr-clip">
        <rect width="185" height="130" />
      </clipPath>
    </defs>
    <g clipPath="url(#dr-clip)">
      <rect width="185" height="82" fill="url(#dr-sky)" />
      <Strokes items={sky} />
      <circle cx="92" cy="58" r="40" fill="url(#dr-sun)" />
      <path
        d="M0 72q8-26 17-30 8 2 13 22 6-18 13-16 7 4 12 22l12 10H0zM118 78q6-20 13-26 8-2 12 14 5-24 14-32 9 2 12 24 5-10 16-14v36z"
        fill="#8fa9a3"
      />
      <path
        d="M118 78q6-20 13-26l1 27zM143 66q5-24 14-32l-2 46h-14z"
        fill="#b9bda4"
        opacity=".6"
      />
      <path
        d="M0 80V52q9-8 16 6 6 12 14 14 12 2 20 8zM132 80q12-4 18-16 6-10 13 0 8 8 22 4v14z"
        fill="#4e7f86"
      />
      <rect y="78" width="185" height="52" fill="url(#dr-water)" />
      <Strokes items={water} />
      <g transform="translate(60 74) scale(.3)" opacity=".85">
        <Junk transform="" />
      </g>
      <g transform="translate(104 77) scale(.2)" opacity=".7">
        <Junk transform="scale(-1 1)" />
      </g>
      <Junk transform="translate(134 95) scale(.92)" />
      {/* Watchtower on the near bank */}
      <g>
        <path d="M0 130V102q22-10 40 2 14 10 26 26z" fill="#1d3f47" />
        <path d="M16 104V84h18v20z" fill="#a8573d" />
        <path d="M27 104V84h7v20z" fill="#7a3936" />
        <path d="M11 86q6-1 7-7h14q1 6 7 7z" fill="#2b3f49" />
        <path d="M19 79V67h12v12z" fill="#bf6a47" />
        <path d="M26 79V67h5v12z" fill="#86403a" />
        <path d="M14 69q6-1 7-6h8q1 5 7 6z" fill="#2b3f49" />
        <path d="M21 63v-8h8v8z" fill="#cf7d52" />
        <path d="M17 57q6-2 8-9 2 7 8 9z" fill="#2b3f49" />
        <path d="M22 104V93q3-5 6 0v11z" fill="#ffd98f" />
        <path d="M23 75v-4h4v4z" fill="#ffd98f" />
      </g>
      <Strokes items={foliage} />
      <path
        d="M96 18q3-2.500 5 0 2-2.500 5 0M108 25q2-2 4 0 2-2 4 0M87 28q2-1.800 3.600 0 1.600-1.800 3.600 0"
        stroke="#2c5866"
        strokeWidth=".9"
        fill="none"
      />
      <path d="M0 0h185v130z" fill="#fff3cf" opacity=".07" />
    </g>
  </g>
);

const hills = strokes(57, 60, (r) => ({
  d: `M${r() * 80} ${46 + r() * 44}q${6 + r() * 6} ${-3 + r() * 5} ${10 + r() * 12} 0`,
  color: pick(r, ["#6f8a4e", "#c79a4c", "#3d6550", "#e0bb68"]),
  width: 1 + r() * 2.4,
  opacity: 0.5 + r() * 0.35,
}));

/** Rice terraces, 80 x 95 cm */
export const Terraces: React.FC = () => (
  <g>
    <clipPath id="tr-clip">
      <rect width="80" height="95" />
    </clipPath>
    <g clipPath="url(#tr-clip)">
      <rect width="80" height="95" fill="#d8c48e" />
      <path d="M0 0h80v40H0z" fill="#a9c0b4" />
      <circle cx="58" cy="17" r="7" fill="#f6e3b0" />
      <path d="M0 44q14-24 30-22 16 4 24 16 10-8 26-6v30H0z" fill="#5f8a86" />
      <path d="M0 52q24-14 44-6 20 6 36-2v51H0z" fill="#7d9350" />
      <path
        d="M0 64q26-10 46-2t34-2M0 74q22-10 48-2t32-2M0 85q26-9 46-2t34-3"
        stroke="#e8d28a"
        strokeWidth="2.200"
        fill="none"
      />
      <Strokes items={hills} />
      <path d="M30 60l9-7 9 7v8H30z" fill="#8a4a34" />
      <path d="M27 61l12-10 12 10z" fill="#4a3231" />
    </g>
  </g>
);

/** Still life with lotus, 70 x 90 cm */
export const Lotus: React.FC = () => (
  <g>
    <rect width="70" height="90" fill="#33474a" />
    <path d="M0 0h70v90z" fill="#486264" opacity=".6" />
    <path d="M0 66q36-6 70 0v24H0z" fill="#8a5a3c" />
    <ellipse cx="38" cy="78" rx="22" ry="4" fill="#4a2c28" opacity=".6" />
    <g fill="none" stroke="#5d7f53" strokeWidth="1.600">
      <path d="M35 50Q33 34 24 26M36 50q2-20 0-34M37 50q4-14 14-20" />
    </g>
    <path
      d="M26 48h19q-4 6 2 14 4 12-6 16H30q-10-4-6-16 6-8 2-14z"
      fill="#d6dcd4"
    />
    <path d="M38 48h7q-4 6 2 14 4 12-6 16h-5q8-12 2-30z" fill="#9fb0b4" />
    <path
      d="M25 62q11 5 21 0M24 68q12 5 23 0M30 56q5 3 11 0"
      stroke="#3f6a94"
      strokeWidth="1.300"
      fill="none"
    />
    <path d="M36 17q-10-2-10-10 6 1 10 6 4-6 10-6 0 8-10 10z" fill="#eaa9a2" />
    <path d="M36 17q-5-6 0-14 5 8 0 14z" fill="#f8d4c8" />
    <path d="M24 28q-9 0-11-8 7-1 11 4 2-6 7-6 1 8-7 10z" fill="#e08e8c" />
    <path d="M51 32q12 2 14-6-8-4-14 1-3-4-7-2 1 6 7 7z" fill="#74965a" />
  </g>
);
