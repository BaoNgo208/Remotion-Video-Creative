import type { ReactNode } from "react";

export type Shot = (p: number, f: number) => ReactNode;
export const ink = "#101923",
  paper = "#f4e7c9",
  blue = "#143857",
  red = "#d64028",
  rust = "#df762e",
  steel = "#8e9eaa",
  ivory = "#fff9e6";
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export function ease(t: number, a = 0, b = 1) {
  const q = clamp((t - a) / (b - a));
  return q * q * (3 - 2 * q);
}
export const many = (count: number, cb: (i: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => cb(i));
export const rand = (i: number) => {
  const v = Math.sin(i * 162.73 + 45.32) * 11849;
  return v - Math.floor(v);
};
export const tr = (x: number, y: number, s = 1, r = 0) =>
  "translate(" + x + " " + y + ") rotate(" + r + ") scale(" + s + ")";
export const zoom = (x: number, y: number, s: number) =>
  tr(x, y, s) + " translate(" + -x + " " + -y + ")";
export const bg = (fill: string) => <rect x={-60} y={-60} width="840" height="1400" fill={fill} />;
export const stroke = (v: number) => ({
  pathLength: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1 - clamp(v),
  fill: "none",
});
export const tag = (x: number, y: number, t: string, size = 31, color = ink) => (
  <text
    x={x}
    y={y}
    fontFamily="Arial, sans-serif"
    fontWeight={800}
    fontSize={size}
    letterSpacing={1}
    fill={color}
  >
    {t}
  </text>
);
export const defs = (
  <defs>
    {Object.entries({
      metal: ["#50606b", "#e2e1d3", "#737f89", "#394758", "#9ca69f"],
      sky: ["#050911", "#183449", "#917668"],
      dust: ["#c1bbb0", "#86878a", "#3a424c"],
      deep: ["#071321", "#15385a", "#226873"],
      plume: ["#fffde0", "#ffbb50", "#e44d1b", "#8f2218"],
      page: ["#fff4d9", "#e2cda5", "#af8863"],
    }).map(([id, colors]) => (
      <linearGradient id={id} key={id} x2={id === "metal" ? 1 : 0.22} y2={id === "metal" ? 0 : 1}>
        {colors.map((c, i) => (
          <stop key={i} stopColor={c} offset={i / (colors.length - 1)} />
        ))}
      </linearGradient>
    ))}
    <radialGradient id="glass" cx=".32" cy=".25" r=".8">
      <stop stopColor="#fff6cd" />
      <stop offset=".23" stopColor="#ea9c46" />
      <stop offset=".67" stopColor="#903511" />
      <stop offset=".84" stopColor="#5a1a11" />
      <stop offset="1" stopColor="#ffc777" />
    </radialGradient>
    <radialGradient id="heat">
      <stop stopColor="#ffc454" />
      <stop offset=".25" stopColor="#e9501a" stopOpacity=".8" />
      <stop offset="1" stopColor="#bd2500" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="shade">
      <stop offset=".48" stopOpacity="0" />
      <stop offset="1" stopColor="#050914" stopOpacity=".45" />
    </radialGradient>
    <pattern id="dot" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
      <circle cx="3" cy="3" r="1.65" fill={ink} opacity=".6" />
    </pattern>
    <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
      <path stroke={ink} strokeWidth="3" opacity=".55" d="M0 0V9" />
    </pattern>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path stroke="#b0f4ee" opacity=".33" fill="none" d="M0 40V0H40" />
    </pattern>
    <pattern id="rock" width="370" height="273" patternUnits="userSpaceOnUse">
      {many(115, (i) => (
        <path
          key={i}
          transform={tr(rand(i) * 370, rand(i + 201) * 273, 0.15 + rand(i + 401) ** 4 * 1.7)}
          d="M-7 0L-3 -3L2 -2L8 2L0 1Z"
          fill={i % 3 ? ink : ivory}
          opacity=".4"
        />
      ))}
    </pattern>
    <clipPath id="globe">
      <circle r="300" />
    </clipPath>
  </defs>
);

export function Earth({ x, y, s = 1, angle = 0 }: { x: number; y: number; s?: number; angle?: number }) {
  return (
    <g transform={tr(x, y, s, angle)}>
      <circle r="307" fill={paper} />
      <circle r="300" fill="#256283" />
      <g clipPath="url(#globe)">
        <path
          fill="#adc0ac"
          d="M-305 -62L-201 -99L-198 -151L-155 -159L-139 -185L-43 -185L15 -159L35 -117L-1 -105L-45 -120L-78 -94L-58 -60L-89 -33L-101 33L-154 66L-96 121L-23 112L16 149L71 180L35 243L-29 263L-59 312L-121 301L-116 224L-156 180L-160 110L-201 74L-227 20L-305 -4ZM85 -303L165 -185L128 -148L151 -98L87 -47L108 -12L179 -43L205 -2L141 8L98 61L122 120L200 119L230 205L325 113L334 -280Z"
        />
        <path
          d="M-232 -199Q-180 -136 22 -207T315 -139M-291 -38Q-150 -2 -39 -56T246 -90M-221 172Q-74 196 38 144T310 87M-271 69Q-168 126 -54 68"
          fill="none"
          stroke={ivory}
          opacity=".72"
          strokeWidth="13"
        />
        <path d="M86 -315Q354 134 -204 319H340V-315" fill={blue} opacity=".7" />
        <circle r="300" fill="url(#dot)" opacity=".56" />
      </g>
    </g>
  );
}

export function Crater({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <g transform={tr(x, y, s, r)}>
      <path d="M-105 6Q-82 -37 -26 -32L10 -37Q83 -32 112 -2L70 22L23 27L-1 34L-59 24Z" fill="#c8c4b9" />
      <ellipse rx="94" ry="26" fill="#5d626b" />
      <path d="M-94 0A94 26 0 0 1 94 0Q76 -9 47 2T-76 15Z" fill={ink} />
      <path d="M-110 8Q-4 57 107 0L79 22L22 38L-52 33Z" fill="#555863" />
    </g>
  );
}
export const moon = (x: number, y: number, s: number) => (
  <g transform={tr(x, y, s)}>
    <circle r="300" fill={paper} />
    <g clipPath="url(#globe)">
      <path
        fill="#b9aea0"
        d="M-275 -118L-182 -148L-101 -115L-46 -154L54 -141L79 -73L177 -113L227 -80L213 3L112 48L83 131L18 112L-46 16L-160 46L-172 124L-275 87Z"
      />
      {many(36, (i) => (
        <circle
          key={i}
          cx={rand(i) * 582 - 291}
          cy={rand(i + 41) * 580 - 290}
          r={5 + rand(i + 91) ** 3 * 54}
          fill={ink}
          opacity=".17"
          stroke={ivory}
          strokeWidth="7"
        />
      ))}
      <circle r="300" fill="url(#rock)" />
      <path d="M-120 -300Q280 -50 -40 316H320V-300" fill="url(#dot)" />
    </g>
  </g>
);

export function terrain(h: number) {
  return (
    <>
      <path
        fill="#666872"
        d={
          "M-300 " +
          h +
          "l230 -25 95 -63 62 -11 99 -68 38 4 72 62 77 38 81 -18 129 58 216 -75 250 77v581H-300Z"
        }
      />
      <path
        fill="#b8b5ac"
        d={
          "M-300 " +
          h +
          "l230 -25 95 -63 62 -11 99 -68 -44 55 -30 44 -90 9 -51 39 174 -49 -70 46 115 -28 70 -34 -28 57 163 18 56 -36 153 25 124 -34 88 42v130H-300Z"
        }
      />
      <rect x="-300" y={h} width="1350" height="1100" fill="url(#dust)" />
      <rect x="-300" y={h} width="1350" height="1080" fill="url(#rock)" />
      {many(16, (i) => (
        <Crater key={i} x={rand(i) * 1260 - 240} y={h + i * i * 2.7} s={0.05 + (rand(67 + i) * i) / 13} />
      ))}
    </>
  );
}
