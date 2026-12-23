import type { ReactNode } from "react";

export type ShotProps = { id: string; f: number; g: number; d: number; p: number };
export const C = {
  night: "#191D50",
  deep: "#10143A",
  mid: "#252C69",
  halo: "#343F8C",
  blue: "#537FFF",
  sea: "#355AD1",
  mint: "#4CDEB7",
  jade: "#1EA892",
  red: "#FF7062",
  rust: "#CE454D",
  gold: "#FFCC4E",
  amber: "#F29A38",
  milk: "#FFF3D9",
  sand: "#EBCFAF",
  mist: "#A3ACEA",
  violet: "#6574BC",
};
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const seed = (i: number) => {
  let a = (i + 1271) | 0;
  a = Math.imul(a ^ (a >>> 16), 0x7feb352d);
  a = Math.imul(a ^ (a >>> 15), 0x846ca68b);
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
};
export const ramp = (x: number, a = 0, b = 1) => Math.min(1, Math.max(0, (x - a) / (b - a)));
export const e = (x: number, a = 0, b = 1) => {
  const t = ramp(x, a, b);
  return t * t * (3 - 2 * t);
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const log = (a: number, b: number, t: number) => a * (b / a) ** t;
export const pose = (x: number, y: number, z = 1, angle = 0) =>
  `translate(${x} ${y}) rotate(${angle}) scale(${z})`;
export const camera = (x: number, y: number, z: number, sx = 360, sy = 570) =>
  `translate(${sx} ${sy}) scale(${z}) translate(${-x} ${-y})`;
export const bg = (fill = C.night) => <rect width="720" height="1280" fill={fill} />;
export function Spark({
  x,
  y,
  r = 10,
  color = C.milk,
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
}) {
  return (
    <path
      transform={pose(x, y, r / 10)}
      fill={color}
      d="M0 -13Q1 -1 10 0Q1 1 0 13Q-1 1 -10 0Q-1 -1 0 -13Z"
    />
  );
}
export function Stars({
  g,
  dx = 0,
  dy = 0,
  z = 1,
  count = 116,
  salt = 0,
}: {
  g: number;
  dx?: number;
  dy?: number;
  z?: number;
  count?: number;
  salt?: number;
}) {
  return (
    <g transform={camera(360 - dx, 570 - dy, z)}>
      {range(count).map((i) => {
        const k = 7 * i + salt,
          x = seed(k) * 1000 - 140,
          y = seed(k + 1) * 1550 - 170;
        const color = [C.mist, C.milk, C.gold, C.violet, C.mist][i % 5];
        return i % 12 === 0 ? (
          <Spark
            key={i}
            x={x}
            y={y}
            r={(6 + 6 * seed(k + 3)) * (1 + 0.14 * Math.sin(g * 0.056 + k))}
            color={color}
          />
        ) : (
          <circle key={i} cx={x} cy={y} r={1.25 + 1.65 * seed(k + 2)} fill={color} />
        );
      })}
    </g>
  );
}
export function Halo({ x, y, r, light = false }: { x: number; y: number; r: number; light?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.35} fill={light ? C.sea : C.mid} />
      <circle cx={x} cy={y} r={r * 1.17} fill={light ? C.mist : C.halo} />
    </g>
  );
}
export function Target({ x, y, r, t }: { x: number; y: number; r: number; t: number }) {
  const u = ramp(t, 0, 14),
    k = 1 + (u - 1) ** 2 * (3 * (u - 1) + 2);
  return (
    <g transform={pose(x, y, k)} stroke={C.gold} fill="none">
      <circle r={r} strokeWidth="4" />
      <circle r={r + 11} strokeWidth="3" strokeDasharray="5 12" strokeDashoffset={-t * 0.42} />
    </g>
  );
}
export function Dots({
  x,
  y,
  tx,
  ty,
  t,
  color = C.gold,
}: {
  x: number;
  y: number;
  tx: number;
  ty: number;
  t: number;
  color?: string;
}) {
  // Fixed spacing keeps the existing dots moving when the path gains a dot.
  const length = Math.max(1, Math.hypot(tx - x, ty - y));
  const n = Math.ceil(length / 19);
  return (
    <g fill={color}>
      {range(n).map((i) => {
        const a = ((i + ((Math.max(0, t) * 0.035) % 1)) * 19) / length;
        if (a >= 1) return null;
        const h = ramp(t - 15 * a, 0, 4);
        return (
          <circle
            key={i}
            cx={mix(x, tx, a)}
            cy={mix(y, ty, a)}
            r={4 * Math.min(1, a * 10, (1 - a) * 10) * h * (1 + 0.45 * Math.sin(h * Math.PI))}
          />
        );
      })}
    </g>
  );
}
export function Label({
  x,
  y,
  tx,
  ty,
  tag,
  title,
  t,
  right = false,
}: {
  x: number;
  y: number;
  tx: number;
  ty: number;
  tag: string;
  title: string;
  t: number;
  right?: boolean;
}) {
  if (t <= 0) return null;
  const k = e(t, 0, 12),
    w = 300 * k;
  return (
    <g>
      <path
        d={`M${tx} ${ty}L${x} ${y + 13}h${right ? -w * 0.39 : w * 0.39}`}
        fill="none"
        stroke={C.gold}
        strokeWidth={2.8}
        pathLength="1"
        strokeDasharray={`${k} 1`}
      />
      <circle cx={tx} cy={ty} r={k * 5} fill={C.gold} />
      <svg x={right ? x - w : x} y={y - 61} width={w} height={74} overflow="hidden">
        <g textAnchor={right ? "end" : "start"} fontWeight="700">
          <text x={right ? w : 0} y={19} fontSize="17" letterSpacing="2.6" fill={C.gold}>
            {tag}
          </text>
          <text x={right ? w : 0} y={57} fontSize="32" fill={C.milk}>
            {title}
          </text>
        </g>
      </svg>
    </g>
  );
}

// The instrument reports the camera's relative magnification, not an inferred ring size.
export function Scale({ z }: { z: number }) {
  const at = ramp(Math.log2(z), -1, 4);
  return (
    <g transform="translate(484 1138)">
      <rect x="-15" y="-29" rx="15" width="163" height="67" fill={C.night} />
      <text x="132" y="-5" textAnchor="end" fontSize="19" fontWeight="700" fill={C.milk}>
        {z.toFixed(1).replace(".", ",")}×
      </text>
      <path d="M0 16H130" stroke={C.violet} strokeWidth="3" />
      {range(6).map((i) => (
        <circle key={i} cx={26 * i} cy={16} r="4" fill={i <= at * 5 ? C.gold : C.mist} />
      ))}
      <path d={`M0 16H${130 * at}`} stroke={C.gold} strokeWidth="3" />
      <path transform={pose(130 * at, 16)} d="M0 -12L8 0L0 12L-8 0Z" fill={C.gold} />
      <circle cy="-12" cx="8" r="7" fill="none" stroke={C.mist} strokeWidth="3" />
      <path d="M14 -6l6 6" stroke={C.mist} strokeWidth="3" />
    </g>
  );
}

// A small camera with articulated solar fins, a telescoping barrel and a hinged aerial.
export function Scout({
  x,
  y,
  s = 1,
  g,
  lookX = 0,
  lookY = 0,
  tilt = 0,
  focus = 0,
  joy = 0,
}: {
  x: number;
  y: number;
  s?: number;
  g: number;
  lookX?: number;
  lookY?: number;
  tilt?: number;
  focus?: number;
  joy?: number;
}) {
  const blink = 1 - e(Math.abs(((g + 33) % 116) - 55), 0, 4);
  const lid = 1 - 0.94 * blink;
  const dx = lookX * 10,
    dy = lookY * 9;
  return (
    <g transform={pose(x, y, s, tilt)}>
      <g transform={`rotate(${-18 + Math.sin(g * 0.1) * 5 - tilt * 0.24} 0 -40)`}>
        <rect fill={C.mist} x="-4" y="-94" width="8" height="55" rx="4" />
        <circle cy="-94" r="12" fill={C.rust} />
        <circle cx="-2" cy="-97" r="10" fill={C.red} />
      </g>
      {[-1, 1].map((i) => (
        <g key={i} transform={`scale(${i} 1) rotate(${5 + 6 * Math.sin(g * 0.077) + focus * 17} 48 4)`}>
          <rect x="49" y="-9" width="40" height="20" rx="7" fill={C.amber} />
          <rect x="72" y="-27" width="36" height="61" rx="12" fill={C.sea} />
          <rect x="72" y="-27" width="31" height="54" rx="10" fill={C.blue} />
          <path d="M73 -8H102M73 8H102M88 -25V25" stroke={C.sea} strokeWidth="3" fill="none" />
        </g>
      ))}
      <path fill={C.rust} d="M-22 50L-29 74H29L22 50Z" />
      <rect x="-18" y="70" width="36" height="8" rx="4" fill={C.mint} />
      <circle r="68" fill={C.amber} />
      <circle cx="-4" cy="-6" r="63" fill={C.gold} />
      <g transform={pose(dx, dy)}>
        {[-1, 1].map((i) => (
          <ellipse key={i} cx={47 * i} cy="23" rx="10" ry="7" fill={C.red} />
        ))}
        <circle cy="2" r="47" fill={C.halo} />
        <g transform={pose(dx * focus * 0.6, dy * focus * 0.6, 1 + 0.07 * focus)}>
          <circle r="45" fill={C.milk} />
          <circle r="37" fill={C.mid} />
          {range(10).map((i) => (
            <rect
              key={i}
              x="-1.5"
              y="-44"
              width="3"
              height="6"
              rx="1"
              transform={`rotate(${36 * i + focus * 48})`}
              fill={C.sand}
            />
          ))}
          <g transform={`translate(${dx * 0.62} ${dy * 0.62}) scale(1 ${lid})`}>
            <circle r="28" fill={C.blue} />
            <circle r="22" fill={C.deep} />
            {joy < 1 ? (
              <g transform={pose(0, 0, 1 - joy)}>
                <circle cx="-8" cy="-9" r="8.5" fill={C.milk} />
                <circle cx="10" cy="6" r="4.5" fill={C.mint} />
              </g>
            ) : null}
            {joy > 0 && (
              <path
                transform={pose(0, 0, joy)}
                d={`M-14 5Q0 ${-20 * joy} 14 5`}
                stroke={C.milk}
                strokeWidth="6"
                fill="none"
              />
            )}
          </g>
        </g>
      </g>
    </g>
  );
}
export const Aperture = ({
  x,
  y,
  r,
  children,
}: {
  x: number;
  y: number;
  r: number;
  children: ReactNode;
}) => (
  <g>
    <clipPath id="port">
      <circle cx={x} cy={y} r={r} />
    </clipPath>
    <circle cx={x} cy={y} r={r + 11} fill={C.gold} />
    <g clipPath="url(#port)">{children}</g>
  </g>
);
export function Stone({
  x,
  y,
  s,
  a,
  shade = false,
}: {
  x: number;
  y: number;
  s: number;
  a: number;
  shade?: boolean;
}) {
  return (
    <g transform={pose(x, y, s, a)}>
      <path fill={shade ? C.mid : C.violet} d="M-31 -12L-9 -28L16 -24L32 -3L20 19L-4 26L-26 15Z" />
      <path fill={shade ? C.halo : C.mist} d="M-31 -12L-9 -28L16 -24L20 -8L-4 12L-26 15Z" />
      <path fill={shade ? C.mid : C.violet} d="M-14 -12L-8 -17L0 -12L-4 -5L-12 -5Z" />
    </g>
  );
}
