import React from "react";
import type { Performance, Projector } from "../../src/characters/human";
import { ContactShadow, light, range, shade } from "../../src/style/museum";
import { poseAt } from "../../src/style/museum";

/* ---------- The portrait, 62 x 90 cm around its centre ---------- */
export const MonaLisa: React.FC = () => (
  <g>
    <clipPath id="ml-clip">
      <rect x="-31" y="-45" width="62" height="90" />
    </clipPath>
    <linearGradient id="ml-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7d9a83" />
      <stop offset=".5" stopColor="#d9c88b" />
      <stop offset="1" stopColor="#b98f55" />
    </linearGradient>
    <linearGradient id="ml-skin" x1="0" y1="0" x2="1" y2=".3">
      <stop offset=".35" stopColor="#eec28b" />
      <stop offset="1" stopColor="#c98a5b" />
    </linearGradient>
    <g clipPath="url(#ml-clip)">
      <rect x="-31" y="-45" width="62" height="60" fill="url(#ml-sky)" />
      <path
        d="M-31-24l5-7 4 4 5-9 4 8 5-4 4 6v26h-27zM31-28l-4-6-5 6-4-3-5 9-4 2v24h22z"
        fill="#6f9488"
      />
      <path
        d="M-31-14q8-6 14-2t10 0v24h-24zM31-16q-7-5-12-1t-10 1v24h22z"
        fill="#577a68"
      />
      <path d="M-31-6q10-5 24 0v26h-24zM31-8q-9-3-22 2v26h22z" fill="#8a7a45" />
      <path
        d="M-30 8q10-3 7-7t4-7q5-2 1-5"
        stroke="#e2c27c"
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M31-13q-9 1-11 4t5 5 4 5"
        stroke="#a9cbb4"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M17 2q3-4 6 0 3-4 6 0"
        stroke="#d7ab6c"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M-28-37h9M-18-40h7M12-39h10M20-34h9"
        stroke="#f0dda4"
        strokeWidth=".8"
        opacity=".6"
      />
      <rect x="-31" y="13" width="62" height="4" fill="#5d3f2c" />
      <rect x="-31" y="13" width="62" height="1" fill="#c99a58" />
      {/* Hair and veil */}
      <path
        d="M0-35c-10 0-14 8-14 18 0 11-2 17-5 25 6 6 32 7 38 0-4-8-5-14-5-25 0-10-4-18-14-18z"
        fill="#3a2323"
      />
      <path
        d="M-13-15c-1 10-3 16-5 22M-11-8c0 8-2 12-4 17M13-15c1 10 3 16 5 22M11-6c1 7 2 10 4 14"
        stroke="#74492f"
        strokeWidth=".8"
        fill="none"
      />
      {/* Body */}
      <path
        d="M-9 5c-9 3-17 6-20 17-2 9-2 16-2 25h62c0-10 0-18-3-26-4-10-11-13-19-16z"
        fill="#3b3a30"
      />
      <path
        d="M9 5c8 3 15 6 19 16 3 8 3 16 3 26H16c3-13 2-27-7-42z"
        fill="#292630"
      />
      <path
        d="M-6-4h12v8c4 2 6 3 7 5-3 7-22 8-26 0 1-2 4-3 7-5z"
        fill="url(#ml-skin)"
      />
      <path d="M-13 9c5 8 22 8 26 0" stroke="#c7a05a" strokeWidth="1.1" fill="none" />
      {[-9, -5, -1, 3, 7].map((x) => (
        <path
          key={x}
          d={`M${x} 16q${x * 0.4} 9 ${x * 0.9} 20`}
          stroke="#5f5a41"
          strokeWidth=".8"
          fill="none"
        />
      ))}
      {/* Face */}
      <path
        d="M0-31c-7 0-10 6-10 13 0 8 4 16 10 16s10-8 10-16c0-7-3-13-10-13z"
        fill="url(#ml-skin)"
      />
      <path d="M4-30c5 2 6 7 6 12 0 8-4 16-10 16 5-4 7-9 7-15 0-5-1-9-3-13z" fill="#b87850" opacity=".45" />
      <path
        d="M0-32c-8 0-11 6-11 15 2-7 4-12 10-13 7 1 9 6 11 13 0-9-3-15-10-15z"
        fill="#3a2323"
      />
      <path
        d="M-7-18.200q2.600-2.200 5-.2M2-18.400q2.500-2 5 .2"
        stroke="#54301f"
        strokeWidth=".9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M-6.600-17.600q2.200-1.300 4.300.1-2 1.400-4.300-.1zM2.300-17.700q2.200-1.200 4.300.1-2.200 1.300-4.300-.1z"
        fill="#f4e2bd"
      />
      <circle cx="-4.200" cy="-17.700" r=".85" fill="#3b2219" />
      <circle cx="4.500" cy="-17.700" r=".85" fill="#3b2219" />
      <path
        d="M-1.200-17c-.6 3-1 4.600-.9 5.800q1.500 1.300 3 .2"
        stroke="#a2643f"
        strokeWidth=".7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M-3.900-7.900q1.800-.9 3.700-.4 2-.5 4.200-.9-1.600 2.600-4 2.700-2.300 0-3.900-1.400z"
        fill="#b4604a"
      />
      <path
        d="M-4.500-8.200q4.600 1.300 9-1.300"
        stroke="#6f3327"
        strokeWidth=".55"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="-6" cy="-11.500" rx="2.200" ry="1.700" fill="#e08f66" opacity=".35" />
      <path d="M-10-27q10-7 20 0" stroke="#201318" strokeWidth=".5" fill="none" opacity=".7" />
      {/* Sleeves and folded hands */}
      <path
        d="M-29 24c4 8 12 13 24 13l3 8h-29zM29 24c-4 9-12 14-22 15l-2 6h26z"
        fill="#8b6233"
      />
      <path
        d="M-26 30q8 7 18 8M-28 36q9 6 18 6M26 31q-6 6-15 9M27 37q-6 4-14 5"
        stroke="#c79750"
        strokeWidth=".9"
        fill="none"
      />
      <path
        d="M-10 37c5-4 12-4 18-1 3 1 5 3 4 4-5 1-8 0-11 1-4 1-8 1-12-1z"
        fill="url(#ml-skin)"
      />
      <path
        d="M-1 37q5 0 10 2.500M-3 39q5 .4 9 1.500"
        stroke="#a2643f"
        strokeWidth=".5"
        fill="none"
      />
      <path d="M-31-45h62v90h-62z" fill="#7a4a1e" opacity=".07" />
      <path d="M31-45v90H22q8-45-2-90z" fill="#2a1530" opacity=".16" />
    </g>
  </g>
);

/** Carved gilt frame around a w x h opening centred on the origin. */
export const Gilt: React.FC<{
  w: number;
  h: number;
  b?: number;
  children?: React.ReactNode;
}> = ({ w, h, b = 12, children }) => {
  const [x, y] = [-w / 2 - b, -h / 2 - b];
  const [W, H] = [w + b * 2, h + b * 2];
  return (
    <g>
      <rect x={x + 3} y={y + 5} width={W + 3} height={H + 3} fill="#1f1023" opacity=".42" />
      <rect x={x} y={y} width={W} height={H} fill="#b57a2c" />
      <path d={`M${x} ${y}h${W}l${-b} ${b}h${-w}v${h}l${-b} ${b}z`} fill="#dda746" />
      <path d={`M${x} ${y}h${W}v1.200h${-W + 1.2}v${H - 1.2}h-1.200z`} fill="#ffe7a6" />
      <rect
        x={x + b * 0.45}
        y={y + b * 0.45}
        width={W - b * 0.9}
        height={H - b * 0.9}
        fill="none"
        stroke="#80491f"
        strokeWidth={b * 0.3}
      />
      <rect
        x={x + b * 0.45}
        y={y + b * 0.45}
        width={W - b * 0.9}
        height={H - b * 0.9}
        fill="none"
        stroke="#ffd980"
        strokeWidth={b * 0.12}
        strokeDasharray="1.6 2"
      />
      <rect x={-w / 2 - 1.5} y={-h / 2 - 1.5} width={w + 3} height={h + 3} fill="#5c3220" />
      {children}
      <path d={`M${-w / 2} ${-h / 2}h${w}v3h${-w}z`} fill="#1f1023" opacity=".3" />
      {[
        [x, y],
        [x + W, y],
        [x, y + H],
        [x + W, y + H],
        [0, y],
        [0, y + H],
      ].map(([cx, cy], i) => (
        <g
          key={i}
          transform={`translate(${cx + Math.sign(-cx) * b * 0.45} ${cy + Math.sign(-cy) * b * 0.45})`}
        >
          <path d={`M0${-b * 0.62}L${b * 0.62} 0 0 ${b * 0.62} ${-b * 0.62} 0z`} fill="#8c5420" />
          <path d={`M0${-b * 0.5}L${b * 0.5} 0 0 ${b * 0.5} ${-b * 0.5} 0z`} fill="#f6cf74" />
          <path d={`M0${-b * 0.24}L${b * 0.24} 0 0 ${b * 0.24} ${-b * 0.24} 0z`} fill="#fff3cd" />
        </g>
      ))}
    </g>
  );
};

/** Front page. `news` picks the picture: her portrait, or him beside it. */
export const Newspaper: React.FC<{ news?: "her" | "him"; w?: number }> = ({
  news = "her",
  w = 27,
}) => (
  <g transform={`scale(${w / 27})`}>
    <path d="M-12.500-17.500l26 1 1 35-26 .5z" fill="#bfa67f" />
    <rect x="-13.500" y="-18" width="27" height="36" fill="#f1e2bf" />
    <path d="M7-18h6.500v36H9z" fill="#d3bb91" opacity=".7" />
    <path d="M-13.500-18h27v.7h-27z" fill="#fff6dc" />
    <rect x="-11" y="-15.500" width="22" height="3.400" fill="#4b303a" />
    <path d="M-11-10.600h22" stroke="#7a5a50" strokeWidth=".6" />
    {news === "her" ? (
      <g transform="translate(0 1) scale(.2)">
        <rect x="-33" y="-47" width="66" height="94" fill="#4b303a" />
        <MonaLisa />
      </g>
    ) : (
      <g>
        <rect x="-11" y="-9" width="22" height="19" fill="#4b303a" />
        <rect x="-10.500" y="-8.500" width="21" height="18" fill="#c9a877" />
        <g transform="translate(5 .5) scale(.17)">
          <MonaLisa />
        </g>
        <path d="M-10.500 9.500q0-6 3.500-7l1.500-.8h1.500l1.700.8q3 1 3 7z" fill="#efe3cb" />
        <path d="M-6.800-3.500q0-3 2.200-3t2.200 3-1 4.700l-.4 1.600h-1.600l-.4-1.600q-1-1.500-1-4.700z" fill="#dba274" />
        <path d="M-7.100-3q-.4-4.400 2.600-4.400 2.900 0 2.400 4.400-.5-2.200-2.400-2.200t-2.600 2.200z" fill="#33222b" />
        <path d="M-6-.3q1.500-.9 3 0" stroke="#33222b" strokeWidth=".8" fill="none" />
      </g>
    )}
    <path
      d="M-11 12.500h10M-11 14.300h10M-11 16h7M1.500 12.500H11M1.500 14.300H11M1.500 16H8"
      stroke="#8a6d60"
      strokeWidth=".7"
    />
  </g>
);

/* ---------- Hats: built in head space, so they follow every turn ---------- */
type P2 = readonly [number, number];
const hull = (pts: readonly P2[]): P2[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: readonly P2[]) => {
    const out: P2[] = [];
    for (const q of list) {
      while (out.length > 1) {
        const [a, b] = [out[out.length - 2], out[out.length - 1]];
        if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0)
          break;
        out.pop();
      }
      out.push(q);
    }
    return out.slice(0, -1);
  };
  return [...half(s), ...half([...s].reverse())];
};
const path = (pts: readonly P2[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

export type HatKind = "brim" | "beret" | "guard" | "flat";
export type Hatted = {
  performance: Performance;
  hat?: { kind: HatKind; color: string; band: string };
};

const INK = "#2c1c29";
const Hat: React.FC<{
  p: Projector;
  perf: Performance;
  f: number;
  kind: HatKind;
  color: string;
  band: string;
}> = ({ p, perf, f, kind, color, band }) => {
  const pose = poseAt(perf, f);
  const c = pose.headCenter;
  const world = (x: number, y: number, z: number) =>
    c.clone().set(x, y, z).applyQuaternion(pose.headQ).add(c);
  const dot = (x: number, y: number, z: number): P2 => {
    const v = world(x, y, z);
    const [a, b] = p.point(v.x, v.y, v.z);
    return [a, b];
  };
  const ring = (rx: number, rz: number, y: number, cx = 0, cz = -0.008, tip = 0) =>
    range(0, 28, 1).map((i) => {
      const a = (i / 28) * Math.PI * 2;
      const z = Math.sin(a) * rz;
      return [cx + Math.cos(a) * rx, y + tip * z, cz + z] as const;
    });
  const flat = (r: readonly (readonly [number, number, number])[]) =>
    r.map(([x, y, z]) => dot(x, y, z));
  const u = p.point(1, 1, c.z)[0] - p.point(0, 1, c.z)[0];
  const ink = { stroke: INK, strokeWidth: u * 0.0034, strokeLinejoin: "round" as const };
  const dark = shade(color, 0.36);
  const mid = dot(0, 0.09, 0)[0];
  /** Solid with a darker right plane. */
  const solid = (pts: readonly P2[], fill: string, side: string) => {
    const edge = hull(pts);
    return (
      <>
        <path d={path(edge)} fill={fill} {...ink} />
        <path
          d={path(hull(edge.filter(([x]) => x > mid + u * 0.034)))}
          fill={side}
        />
      </>
    );
  };
  const forward = world(0, 0, 1).z - c.z;
  const visor = (reach: number, y: number, drop: number) => {
    const arc = range(-6, 7, 1).map((i) => (i / 6) * 1.12);
    const inner = arc.map((a) => dot(Math.sin(a) * 0.092, y, Math.cos(a) * 0.106));
    const outer = arc.map((a) =>
      dot(Math.sin(a) * 0.1, y - drop, Math.cos(a) * (0.106 + reach)),
    );
    return forward > -0.45 ? (
      <path
        d={path([...inner, ...[...outer].reverse()])}
        fill={kind === "guard" ? "#33283f" : dark}
        {...ink}
      />
    ) : null;
  };

  if (kind === "brim") {
    const brim = ring(0.205, 0.215, 0.05, 0, -0.012, -0.1);
    const pts = flat(brim);
    const area = pts.reduce((s, [x, y], i) => {
      const [a, b] = pts[(i + 1) % pts.length];
      return s + x * b - a * y;
    }, 0);
    const fromBelow = area < 0;
    const near = brim
      .filter(([x, y, z]) => world(x, y, z).z >= c.z - 0.03)
      .map(([x, y, z]) => dot(x, y, z));
    const crown = [
      ...flat(ring(0.104, 0.12, 0.05)),
      ...flat(ring(0.1, 0.112, 0.135)),
      ...flat(ring(0.075, 0.085, 0.158)),
    ];
    const ribbon = [
      ...flat(ring(0.106, 0.122, 0.052)),
      ...flat(ring(0.105, 0.12, 0.084)),
    ];
    const plate = (list: readonly P2[], fill: string) => (
      <path d={path(hull(list))} fill={fill} {...ink} strokeWidth={u * 0.007} />
    );
    const bloom = dot(0.09, 0.08, 0.07);
    return (
      <g>
        {!fromBelow && plate(pts, color)}
        {solid(crown, color, dark)}
        {solid(ribbon, band, shade(band, 0.36))}
        {fromBelow && plate(near, dark)}
        {world(0.09, 0.08, 0.07).z > c.z - 0.05 && (
          <g transform={`translate(${bloom[0]} ${bloom[1]}) scale(${u / 100})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cy="-2.800" rx="1.900" ry="2.800" transform={`rotate(${a})`} fill="#f0c878" />
            ))}
            <circle r="1.500" fill="#9c5a34" />
          </g>
        )}
      </g>
    );
  }
  if (kind === "beret") {
    const top = [
      ...flat(ring(0.112, 0.126, 0.062)),
      ...flat(ring(0.138, 0.145, 0.095, 0.022, -0.012)),
      ...flat(ring(0.085, 0.095, 0.142, 0.018, -0.014)),
    ];
    const [sx, sy] = dot(0.016, 0.143, -0.014);
    return (
      <g>
        <path d={`M${sx} ${sy + u * 0.008}l${u * 0.004} ${-u * 0.024}`} stroke={dark} strokeWidth={u * 0.009} strokeLinecap="round" />
        {solid(
          [...flat(ring(0.099, 0.114, 0.045)), ...flat(ring(0.103, 0.118, 0.07))],
          band,
          shade(band, 0.3),
        )}
        {solid(top, color, dark)}
      </g>
    );
  }
  const guard = kind === "guard";
  return (
    <g>
      {forward <= 0 && visor(guard ? 0.055 : 0.05, 0.05, 0.022)}
      {solid(
        [...flat(ring(0.1, 0.117, 0.045)), ...flat(ring(0.102, 0.118, guard ? 0.085 : 0.075))],
        band,
        shade(band, 0.3),
      )}
      {solid(
        guard
          ? [
              ...flat(ring(0.104, 0.12, 0.082)),
              ...flat(ring(0.13, 0.142, 0.116)),
              ...flat(ring(0.118, 0.13, 0.136)),
            ]
          : [
              ...flat(ring(0.108, 0.124, 0.062)),
              ...flat(ring(0.118, 0.138, 0.085, 0, 0.004, -0.1)),
              ...flat(ring(0.08, 0.1, 0.128, 0, -0.01)),
            ],
        color,
        dark,
      )}
      {forward > 0 && visor(guard ? 0.055 : 0.05, 0.05, 0.022)}
      {guard && forward > 0.1 && (
        <circle
          cx={dot(0, 0.1, 0.134)[0]}
          cy={dot(0, 0.1, 0.134)[1]}
          r={u * 0.012}
          fill="#f3c766"
          stroke="#7d5120"
          strokeWidth={u * 0.003}
        />
      )}
    </g>
  );
};

/** All hats of a shot, farthest person first. */
export const Hats: React.FC<{
  p: Projector;
  f: number;
  cast: readonly Hatted[];
}> = ({ p, f, cast }) => (
  <>
    {[...cast]
      .sort(
        (a, b) =>
          poseAt(a.performance, f).headCenter.z -
          poseAt(b.performance, f).headCenter.z,
      )
      .map(({ performance, hat }, i) =>
        hat ? <Hat key={i} p={p} perf={performance} f={f} {...hat} /> : null,
      )}
  </>
);

/** Rope barrier, centimetres, posts at the given x. */
export const Ropes: React.FC<{ xs: readonly number[] }> = ({ xs }) => (
  <g>
    {xs.slice(1).map((x, i) => {
      const a = xs[i];
      const m = (a + x) / 2;
      return (
        <g key={x} fill="none" strokeLinecap="round">
          <path d={`M${a} -84Q${m} -48 ${x} -84`} stroke="#5d1c30" strokeWidth="5" />
          <path d={`M${a} -85Q${m} -49 ${x} -85`} stroke="#a83a4a" strokeWidth="3" />
          <path d={`M${a + 4} -84Q${m} -51 ${x - 8} -83`} stroke="#d9776c" strokeWidth=".8" />
        </g>
      );
    })}
    {xs.map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <ContactShadow rx={17} />
        <ellipse cy="-2" rx="13" ry="3" fill="#8c5a24" />
        <ellipse cy="-4" rx="12.500" ry="2.800" fill="#e0ab4e" />
        <rect x="-2" y="-88" width="4" height="84" fill="#d9a145" />
        <rect x=".6" y="-88" width="1.400" height="84" fill="#8c5a24" />
        <rect x="-1.700" y="-88" width=".9" height="84" fill="#ffe7a6" />
        <rect x="-3.500" y="-90" width="7" height="8" fill="#b57a2c" />
        <circle cy="-93" r="4" fill="#e9b95a" />
        <circle cx="-1.300" cy="-94.300" r="1.300" fill="#fff3cd" />
      </g>
    ))}
  </g>
);

export const Teapot: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <ellipse cx="2" cy="0" rx="12" ry={12 * t * 0.8} fill="#2a1530" opacity=".35" />
    <path d="M9-9q8-1 9-9l3 .5q-1 11-11 13z" fill="#8a4a30" />
    <path d="M-9-15q-9-1-8 6t9 5" stroke="#8a4a30" strokeWidth="2.200" fill="none" />
    <path d="M-10-8q0-9 10-9t10 9-7 8.500H-3Q-10 0-10-8z" fill="#b5653d" />
    <path d="M4-16.500q6 2 6 8.500T3 .5q4-7 1-17z" fill="#85452f" />
    <path d="M-8-10q1-5 5-5.500" stroke="#f0b27c" strokeWidth="1.200" fill="none" />
    <path d="M-6-16.500q6-4 12 0z" fill="#d07f4d" />
    <circle cy="-19.500" r="1.700" fill="#e9a56a" />
  </g>
);

export const Glass: React.FC<{ t: number; tea?: string }> = ({
  t,
  tea = "#c98a34",
}) => (
  <g>
    <ellipse cx="1" rx="4.500" ry={4.5 * t} fill="#2a1530" opacity=".3" />
    <path d="M-3.700-10h7.400L3 0h-6z" fill="#e8dcc0" opacity=".5" />
    <path d="M-3.400-7h6.800L3-.4h-6z" fill={tea} />
    <path d="M1-7h2.400L3-.4H1.200z" fill={shade(tea, 0.3)} />
    <path d="M-3-9.500l.5 8" stroke="#fff3d4" strokeWidth=".7" />
    <ellipse cy="-10" rx="3.700" ry={3.7 * t} fill="none" stroke={light("#e8dcc0", 0.4)} strokeWidth=".6" />
  </g>
);
