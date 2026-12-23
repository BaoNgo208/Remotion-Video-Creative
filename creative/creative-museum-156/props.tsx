import React, { useId } from "react";
import { clamp, lerp, type Projector, ramp } from "../../src/characters/human";
import { ContactShadow, light, mix, range, shade } from "../../src/style/museum";

/** Shared objects, in centimetres, standing on y = 0. */
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const useKey = () => `q${useId().replace(/\W/g, "")}`;
const n2 = (v: number) => v.toFixed(2);

/** Filled polygon through world points (metres). */
export const Quad: React.FC<{
  p: Projector;
  pts: readonly (readonly [number, number, number])[];
  fill: string;
  opacity?: number;
}> = ({ p, pts, fill, opacity }) => (
  <path
    d={`M${pts
      .map(([x, y, z]) =>
        p
          .point(x, y, z)
          .map((v) => v.toFixed(1))
          .join(" "),
      )
      .join("L")}Z`}
    fill={fill}
    opacity={opacity}
  />
);

const loafTop = (x: number, dent: number, at: number) => {
  const u = Math.min(1, Math.abs(x / 14.6));
  return (
    -9.4 * Math.pow(1 - Math.pow(u, 2.4), 0.62) +
    dent * 3.2 * Math.exp(-Math.pow((x - at) / 3.4, 2))
  );
};
const loafPath = (dent = 0, at = 0, grow = 0) => {
  const xs = range(-14.6, 14.61, 0.73);
  const g = 1 + grow;
  return `M${xs
    .map((x) => `${n2(x * g)} ${n2(loafTop(x, dent, at) * g - 1.2)}`)
    .join("L")}Q14.2 0 10 0H-10Q-14.2 0 ${n2(-14.6 * g)} -1.2Z`;
};

/** Bánh mì. `dent` 0..1 is a soft press at x = `at`; `old` 0..1 is staling. */
export const Loaf: React.FC<{ dent?: number; at?: number; old?: number }> = ({
  dent = 0,
  at = 0,
  old = 0,
}) => {
  const id = useKey();
  const c = (hex: string) => mix(hex, "#a98a70", old * 0.55);
  const y = (x: number, k: number) => n2(loafTop(x, dent, at) * k - 1);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1=".25" y1="0" x2=".6" y2="1">
          <stop offset="0" stopColor={c("#f3bd6c")} />
          <stop offset=".45" stopColor={c("#dc9246")} />
          <stop offset="1" stopColor={c("#a5562d")} />
        </linearGradient>
      </defs>
      <ContactShadow rx={16} />
      <path d={loafPath(dent, at)} fill={`url(#${id})`} />
      <path
        d={`M6 ${y(6, 0.97)}Q13 -7 14.5 -1.6Q14 0 10 0H1Q9 -2.500 6 ${y(6, 0.97)}Z`}
        fill="#7c3b2a"
        opacity=".28"
      />
      {/* the long split along the crust */}
      <path
        d={`M-10.500 ${y(-10.5, 0.72)}Q-4 ${y(-4, 0.98)} 1 ${y(1, 0.86)}Q6 ${y(6, 0.86)} 10.500 ${y(10.5, 0.6)}Q5 ${y(5, 0.5)} 0 ${y(0, 0.56)}Q-6 ${y(-6, 0.56)} -10.500 ${y(-10.5, 0.72)}Z`}
        fill={c("#f8dca0")}
      />
      <path
        d={`M-10.500 ${y(-10.5, 0.7)}Q-6 ${y(-6, 0.56)} 0 ${y(0, 0.56)}Q5 ${y(5, 0.5)} 10.500 ${y(10.5, 0.6)}`}
        stroke={c("#9c5229")}
        strokeWidth=".8"
        fill="none"
      />
      {[-6, -2, 2.5, 6.5].map((x) => (
        <path
          key={x}
          d={`M${x} ${y(x, 0.86)}l1.200 1.500`}
          stroke={c("#dba65c")}
          strokeWidth=".5"
        />
      ))}
      <path
        d={`M-12.500 ${y(-12.5, 0.8)}Q-9 ${y(-9, 0.94)} -5 ${y(-5, 0.96)}`}
        stroke="#ffe9b8"
        strokeWidth=".8"
        strokeLinecap="round"
        fill="none"
        opacity={0.9 - old * 0.6}
      />
      {old > 0.02 && (
        <path
          d="M-11-3l3 1 2-1.500M-3-2.500l3 1.200 3-1.400M6-2.800l3 1M-8-6l1 1.500M8-6l-1 2"
          stroke="#6b3a30"
          strokeWidth=".5"
          fill="none"
          opacity={old * 0.8}
        />
      )}
    </g>
  );
};

export const PaperLoaf: React.FC<{
  t: number;
  dent?: number;
  old?: number;
}> = ({ t, dent, old }) => (
  <g>
    <ContactShadow rx={21} />
    <path
      d={`M-19 ${n2(17 * t)}L-20.500 ${n2(-13 * t)}L-6 ${n2(-17 * t)}L19 ${n2(-14 * t)}L20.500 ${n2(13 * t)}L5 ${n2(17 * t)}Z`}
      fill="#b98a5c"
    />
    <path
      d={`M5 ${n2(17 * t)}L9 ${n2(-15 * t)}L19 ${n2(-14 * t)}L20.500 ${n2(13 * t)}Z`}
      fill="#94694a"
    />
    <path
      d={`M-19 ${n2(17 * t)}L5 ${n2(17 * t)}L20.500 ${n2(13 * t)}`}
      stroke="#e8c491"
      strokeWidth=".6"
      fill="none"
    />
    <Loaf dent={dent} old={old} />
  </g>
);

export const PlateLoaf: React.FC<{
  t: number;
  dent?: number;
  old?: number;
  empty?: boolean;
}> = ({ t, dent, old, empty }) => (
  <g>
    <ContactShadow rx={20} />
    <ellipse cy={-0.4} rx="19" ry={19 * t} fill="#264f68" />
    <ellipse cy={-1.4} rx="19" ry={19 * t} fill="#4186a0" />
    <path
      d={`M-19 -1.400A19 ${n2(19 * t)} 0 0 0 4 ${n2(18.6 * t - 1.4)}`}
      stroke="#d6eadb"
      strokeWidth=".7"
      fill="none"
    />
    <ellipse cy={-1.4} rx="14.500" ry={14.5 * t} fill="#316f8b" />
    {!empty && (
      <g transform="translate(0 -1.200)">
        <Loaf dent={dent} old={old} />
      </g>
    )}
  </g>
);

const CLOTHS = [
  { base: "#b9574a", stripe: "#f0d4a0" },
  { base: "#e6cf9f", stripe: "#a8483c" },
  { base: "#4f8580", stripe: "#e9d6a8" },
  { base: "#d99a45", stripe: "#7c3f38" },
  { base: "#efe0bb", stripe: "#3f7a80" },
];
const LOOSE = [
  [-8, -5, 15, 6.5],
  [8, -5, 14, 6.5],
  [-4, -10, 14, 6.5],
  [7, -13, 12, 6],
  [-2, -17, 11.5, 6],
];
const STEPS = 40;

/** The metaphor: k = 0 a shaken-out heap, k = 1 a squared stack. */
export const Cloths: React.FC<{
  k: number;
  frame?: number;
  puff?: number;
  wet?: number;
}> = ({ k, frame = 0, puff = 0, wet = 0 }) => {
  const id = useKey();
  return (
    <g>
      <ContactShadow rx={lerp(23, 17, k)} />
      {CLOTHS.map(({ base, stripe }, i) => {
        const own = ramp(k, i * 0.14, i * 0.14 + 0.44);
        const [cx, cy, rx, ry] = LOOSE[i];
        const breathe =
          1 + puff * 0.12 + 0.012 * Math.sin(frame * 0.05 + i * 1.7) * (1 - own);
        const w = 14.6 + (hash(i) - 0.5) * 1.1;
        const lift = -Math.sin(Math.PI * own) * 4.5;
        const pt = (j: number): [number, number] => {
          const a = (j / STEPS) * Math.PI * 2;
          const c = Math.cos(a);
          const s = Math.sin(a);
          const r =
            1 +
            0.13 * Math.sin(3 * a + i * 2.1) +
            0.07 * Math.sin(5 * a + i * 4.3) +
            0.035 * Math.sin(9 * a + i);
          const lx = cx + c * rx * r * breathe;
          const ly = Math.min(-0.1, cy * breathe + s * ry * r * breathe);
          const box = (v: number, e: number) =>
            Math.sign(v) * Math.pow(Math.abs(v), e);
          const fx = (hash(i + 9) - 0.5) * 0.8 + box(c, 0.22) * w;
          const fy = -(i + 0.5) * 3.7 + box(s, 0.45) * 1.8;
          return [lerp(lx, fx, own), lerp(ly, fy, own) + lift];
        };
        const all = range(0, STEPS, 1).map(pt);
        const line = (a: number, b: number, bulge: number) => {
          const [x1, y1] = pt(a);
          const [x2, y2] = pt(b);
          const m = (1 - own) * bulge;
          return `M${n2(x1)} ${n2(y1)}Q${n2((x1 + x2) / 2 + m)} ${n2((y1 + y2) / 2)} ${n2(x2)} ${n2(y2)}`;
        };
        const mid = -(i + 0.5) * 3.7 + lift;
        return (
          <g key={i}>
            <linearGradient id={`${id}${i}`} x1="0" y1="0" x2="1" y2=".55">
              <stop offset="0" stopColor={light(base, 0.22)} />
              <stop offset=".4" stopColor={base} />
              <stop offset="1" stopColor={shade(base, 0.38)} />
            </linearGradient>
            <path
              d={`M${all.map(([x, y]) => `${n2(x)} ${n2(y)}`).join("L")}Z`}
              fill={`url(#${id}${i})`}
            />
            <path
              d={line(6, 34, 4) + line(14, 26, -4)}
              stroke={stripe}
              strokeWidth="1.300"
              fill="none"
              opacity=".85"
            />
            <path
              d={line(4, 36, 3) + line(16, 24, -3)}
              stroke={stripe}
              strokeWidth=".5"
              fill="none"
              opacity=".7"
            />
            {/* soft creases when loose, folded layers when stacked */}
            <path
              d={line(9, 28, 6) + line(12, 33, -5) + line(1, 22, 2)}
              stroke={shade(base, 0.5)}
              strokeWidth=".6"
              fill="none"
              opacity={0.55 * (1 - own)}
            />
            <path
              d={`M${n2(-w + 0.6)} ${n2(mid + 0.6)}H${n2(w - 0.4)}M${n2(-w + 0.6)} ${n2(mid - 0.6)}H${n2(w - 0.4)}`}
              stroke={shade(base, 0.45)}
              strokeWidth=".35"
              opacity={0.65 * own}
            />
            <path
              d={`M${range(21, 30, 1)
                .map((j) => pt(j).map(n2).join(" "))
                .join("L")}`}
              stroke="#fff0cf"
              strokeWidth=".55"
              fill="none"
              opacity=".8"
            />
          </g>
        );
      })}
      {wet > 0 && <Drops amount={wet} />}
    </g>
  );
};

/** Water pushed out: beads gathering beside the stack. */
export const Drops: React.FC<{ amount: number; spread?: number }> = ({
  amount,
  spread = 17,
}) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = ramp(amount, i * 0.13, i * 0.13 + 0.35);
      const side = i % 2 ? 1 : -1;
      const x = side * (spread + a * (1.5 + hash(i + 3) * 5));
      const r = (0.9 + hash(i + 20) * 0.9) * a;
      return (
        <g key={i} transform={`translate(${n2(x)} ${n2(0.3 + hash(i) * 1.6)})`}>
          <ellipse rx={r * 1.5} ry={r * 0.75} fill="#5fa3ad" />
          <ellipse cx={r * 0.3} cy={r * 0.2} rx={r} ry={r * 0.4} fill="#a7d5cf" />
          <circle cx={-r * 0.5} cy={-r * 0.25} r={r * 0.24} fill="#fff6dc" />
        </g>
      );
    })}
  </g>
);

/** Short pale starch chains settling into parallel rows, like stacked towels. */
const NeatRows: React.FC<{ k: number }> = ({ k }) => (
  <g strokeLinecap="round">
    {range(0, 50, 1).map((i) => {
      const loose = 1 - ramp(k, hash(i + 5) * 0.4, hash(i + 5) * 0.4 + 0.6);
      const x = -13.5 + (i % 10) * 3 + (hash(i + 11) - 0.5) * 0.9 * loose;
      const y = -8.9 + Math.floor(i / 10) * 1.85 + (hash(i + 31) - 0.5) * 0.7 * loose;
      const turn = (hash(i + 44) - 0.5) * 50 * loose;
      return (
        <g key={i} transform={`translate(${n2(x)} ${n2(y)}) rotate(${n2(turn)})`}>
          <path d="M-.95 .28H.95" stroke="#cfa768" strokeWidth=".8" />
          <path d="M-.95 0H.95" stroke="#fff6dc" strokeWidth=".8" />
        </g>
      );
    })}
  </g>
);

/** A loaf cut lengthwise: starch strands tangled (k = 0) or in rows (k = 1). */
export const CutLoaf: React.FC<{ k: number; frame: number; warm?: number; neat?: boolean }> = ({
  k,
  frame,
  warm = 0,
  neat = false,
}) => {
  const id = useKey();
  const crumb = neat ? "#e6c88f" : mix("#f7e3b5", "#e2c795", k * 0.7);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stopColor="#eaa653" />
          <stop offset="1" stopColor="#8f4527" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={loafPath()} transform="translate(0 -.5) scale(.93 .88)" />
        </clipPath>
      </defs>
      <ContactShadow rx={16} />
      <path d={loafPath(0, 0, (1 - k) * 0.03)} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}>
        <rect x="-16" y="-12" width="32" height="13" fill={crumb} />
        <path d="M5-12h12V2H-2Q8-3 5-12z" fill="#c98f58" opacity=".22" />
        {neat && <NeatRows k={k} />}
        {!neat && range(0, 34, 1).map((i) => (
          <ellipse
            key={i}
            cx={-13 + hash(i) * 26}
            cy={-9 + hash(i + 50) * 8.4}
            rx={0.35 + hash(i + 90) * 0.75}
            ry={(0.3 + hash(i + 70) * 0.5) * (1 - k * 0.45)}
            fill="#d2a469"
            opacity=".6"
          />
        ))}
        {!neat && range(0, 48, 1).map((i) => {
          const own = ramp(k, hash(i + 5) * 0.5, hash(i + 5) * 0.5 + 0.5);
          const row = i % 4;
          const col = Math.floor(i / 4);
          const x = lerp(-12.5 + hash(i + 11) * 25, -12.4 + col * 2.25, own);
          const y = lerp(-8.8 + hash(i + 31) * 8, -7.7 + row * 2, own);
          const turn =
            (hash(i + 44) - 0.5) * 320 * (1 - own) +
            Math.sin(frame * 0.05 + i) * 7 * (1 - own);
          const b = 1.5 * (1 - own);
          return (
            <path
              key={i}
              transform={`translate(${n2(x)} ${n2(y)}) rotate(${n2(turn)})`}
              d={`M-1 0C-.4 ${n2(-b)} .4 ${n2(b)} 1 0`}
              stroke={i % 3 ? "#b5622f" : "#cf7f3a"}
              strokeWidth=".5"
              strokeLinecap="round"
              fill="none"
            />
          );
        })}
        {warm > 0 && (
          <rect
            x="-16"
            y="-12"
            width="32"
            height="13"
            fill="#ffb450"
            opacity={warm * 0.25}
          />
        )}
      </g>
      <path
        d="M-12.500-6.400Q-9-9.400-3-10.300"
        stroke="#ffe9b8"
        strokeWidth=".6"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
};

/** Sliced bread wrapped tight; frost 0..1. */
export const SlicePack: React.FC<{ frost?: number }> = ({ frost = 0 }) => (
  <g>
    <ContactShadow rx={13} />
    {range(0, 7, 1).map((i) => (
      <g key={i} transform={`translate(${-9 + i * 3} 0)`}>
        <path
          d="M-1.800 0V-6.500Q-1.500-10 1.500-10 4-9.600 4-6V0z"
          fill={mix("#b8713a", "#9fb9bd", frost * 0.15)}
        />
        <path
          d="M-1.800 0V-6.200Q-1.500-9.300 1-9.300 3-9 3-5.800V0z"
          fill={mix("#e8bd74", "#d8e6df", frost * 0.2)}
        />
      </g>
    ))}
    <path
      d="M-13 0Q-13.500-8-10-11 0-12.400 12-10.800 14.500-6 14 0z"
      fill="#d9ebe2"
      opacity=".14"
    />
    <path
      d="M13-9l5-2.500-.6 5.500 1 4.500L13.500-3z"
      fill="#c2dbd5"
      opacity=".75"
    />
    <path
      d="M-10-8.500Q-4-10.500 3-10M-11-3l5-2M5-7l5 1"
      stroke="#fff6dc"
      strokeWidth=".6"
      fill="none"
      opacity=".85"
    />
    {frost > 0 &&
      range(0, 16, 1).map((i) => (
        <circle
          key={i}
          cx={-11 + hash(i + 7) * 23}
          cy={-10.5 + hash(i + 17) * 10}
          r={0.3 + hash(i + 27) * 0.45}
          fill="#f4f7e8"
          opacity={frost * 0.8}
        />
      ))}
  </g>
);

const SLICE =
  "M-5.200 0V-6.300Q-7-7.300-6.600-9.300-5.600-12.300 0-12.300 5.600-12.300 6.600-9.300 7-7.300 5.200-6.300V0z";
/** Frozen sandwich loaf: upright slices with round crust tops in a clear wrap. */
export const FrozenLoaf: React.FC = () => (
  <g>
    <ContactShadow rx={13} />
    {range(0, 6, 1).map((i) => (
      <g key={i} transform={`translate(${n2(6.5 - i * 2.4)} 0)`}>
        <path d={SLICE} fill={i % 2 ? "#b87b48" : "#a96d3f"} />
        <path
          d={SLICE}
          transform="translate(-.5 -.6) scale(.88 .9)"
          fill={i === 5 ? "#f6e6bf" : "#e6c994"}
        />
      </g>
    ))}
    <rect x="-13" y="-13.300" width="27" height="13.300" rx="3" fill="#d9ebe2" opacity=".2" />
    <path
      d="M-10-12.600H10M11.800-9V-3"
      stroke="#fbfbe8"
      strokeWidth=".6"
      strokeLinecap="round"
      fill="none"
      opacity=".8"
    />
    {range(0, 12, 1).map((i) => (
      <circle
        key={i}
        cx={-11 + hash(i + 7) * 23}
        cy={-12 + hash(i + 17) * 11}
        r={0.25 + hash(i + 27) * 0.3}
        fill="#f4f7e8"
        opacity=".75"
      />
    ))}
  </g>
);

/** A loaf rolled in brown paper with string. */
export const WrappedLoaf: React.FC = () => (
  <g>
    <ContactShadow rx={18} />
    <path
      d="M-13 0Q-15.500-5-12-9 0-12 10-9.500L18-11.500 17-5.500 18.500-1 11 0z"
      fill="#c1915f"
    />
    <path d="M4-10.300Q10-10 10-9.500L18-11.500 17-5.500 18.500-1 11 0H2Q8-4 4-10.300z" fill="#936746" />
    <path d="M-13-7.500Q-4-11 5-10.300" stroke="#f0d09c" strokeWidth=".7" fill="none" />
    <path
      d="M-5-10.700Q-3.500-5-5.500 0M5-10.300Q7-5 5 0M-9-6l3 2M-1-3l4-2"
      stroke="#7c4a35"
      strokeWidth=".6"
      fill="none"
    />
    <path d="M-5-10.500q-4-3-4.500-.5 2 1.500 4.500.5 3.500-3 4.500-.6-2 1.600-4.500.6" fill="none" stroke="#b9443a" strokeWidth=".8" />
    <path d="M-5-10.500Q-3.500-5-5.500 0" stroke="#b9443a" strokeWidth=".8" fill="none" />
  </g>
);

/** Paper bag carried with both loaves showing; origin at the hand. */
export const BreadBag: React.FC = () => (
  <g>
    <g transform="translate(-3 -13) rotate(-76) scale(.86)">
      <Loaf />
    </g>
    <g transform="translate(6 -12) rotate(-98) scale(.86)">
      <Loaf />
    </g>
    <path d="M-9-12l3 1.500 4-1.500 4 1.500 4-1.500 5 1.300L10 12H-8z" fill="#bd8e5f" />
    <path d="M5-11l6 .3L10 12H4z" fill="#936746" />
    <path d="M-9-12l3 1.500 4-1.500 4 1.500 4-1.500 5 1.300" stroke="#f0d09c" strokeWidth=".8" fill="none" />
    <path d="M-5-4l3 6M0 4l3-5" stroke="#936746" strokeWidth=".6" />
  </g>
);

export const Jar: React.FC<{ fill: string; h?: number; r?: number }> = ({
  fill,
  h = 15,
  r = 5,
}) => (
  <g>
    <rect x={-r} y={-h} width={r * 2} height={h} rx="1.600" fill="#c9d0b0" opacity=".75" />
    <rect x={-r + 0.8} y={-h * 0.72} width={r * 2 - 1.6} height={h * 0.7} rx="1" fill={fill} />
    <rect x={r * 0.35} y={-h} width={r * 0.65} height={h} rx="1" fill="#3b2433" opacity=".25" />
    <rect x={-r - 0.4} y={-h - 2.6} width={r * 2 + 0.8} height="3.200" rx=".8" fill="#9a5b3c" />
    <path d={`M${-r + 1} ${-h + 1.5}V-2`} stroke="#fff0cf" strokeWidth=".8" opacity=".8" />
  </g>
);

export const Bowl: React.FC<{ fill: string; r?: number }> = ({ fill, r = 8 }) => (
  <g>
    <path d={`M${-r} ${-r * 0.8}Q${-r * 0.8} 0 ${-r * 0.35} 0H${r * 0.35}Q${r * 0.8} 0 ${r} ${-r * 0.8}Z`} fill={fill} />
    <path d={`M${r * 0.3} ${-r * 0.8}Q${r * 0.4} 0 ${r * 0.1} 0H${r * 0.35}Q${r * 0.8} 0 ${r} ${-r * 0.8}Z`} fill={shade(fill, 0.35)} />
    <path d={`M${-r} ${-r * 0.8}H${r}`} stroke="#fff0cf" strokeWidth=".9" />
  </g>
);

export const pulse = (f: number, at: number, inn = 10, hold = 8, out = 12) =>
  clamp(ramp(f, at, at + inn) - ramp(f, at + inn + hold, at + inn + hold + out), 0, 1);
