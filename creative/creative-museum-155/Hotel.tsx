import React, { memo } from "react";
import type { Projector } from "../../src/characters/human";
import {
  ContactShadow,
  LightPool,
  PerspectiveFloor,
  ShadowFall,
} from "../../src/style/museum";
import { At, range, Slab } from "./kit";
import { Bottle, EggBowl, Goblet, MilkBottle, Phin } from "./props";

/** Hotel bar, 1940s: walnut back bar, bottle-green walls, brass lamps. */
const WALL = -1.5;
export const BAR = { h: 1.0, zb: 0.2, zf: 0.7 };

const Shutter: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="-8" y="-318" width="126" height="318" fill="#3a2028" />
    <rect x="-8" y="-318" width="126" height="4" fill="#a8764a" />
    <rect x="0" y="-308" width="110" height="308" fill="#c98d4d" />
    <rect x="0" y="-308" width="110" height="52" fill="#f0c879" />
    <path d="M0-256h110M55-308v52M27-308v52M83-308v52" stroke="#4a2a2a" strokeWidth="4" />
    {[0, 56].map((v) => (
      <g key={v} transform={`translate(${v} 0)`}>
        <rect y="-254" width="54" height="254" fill="#5f3a2c" />
        <rect x="46" y="-254" width="8" height="254" fill="#44262a" />
        <rect x="7" y="-246" width="38" height="150" fill="#efbf72" />
        {range(0, 19, 1).map((i) => (
          <g key={i}>
            <rect x="7" y={-246 + i * 7.900} width="38" height="5.400" fill="#7a4c34" />
            <rect x="7" y={-246 + i * 7.900} width="38" height="1.200" fill="#c68b55" />
          </g>
        ))}
        <rect x="7" y="-84" width="38" height="66" fill="#4f2e28" />
        <path d="M7-18V-84H45" stroke="#2f1a20" strokeWidth="1.600" fill="none" />
        <path d="M45-84V-18H7" stroke="#97663f" strokeWidth="1.600" fill="none" />
      </g>
    ))}
    <circle cx="51" cy="-104" r="2.600" fill="#e0ad55" />
    <circle cx="60" cy="-104" r="2.600" fill="#e0ad55" />
  </g>
);

const Sconce: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} -232)`}>
    <LightPool cx={0} cy={-14} rx={70} ry={86} strength={0.75} />
    <path d="M0 26V4q0-6 0-8" stroke="#a97634" strokeWidth="4" />
    <path d="M-5 28h10l-2-14h-6z" fill="#d6a24e" />
    <path d="M-13-6Q-15-24 0-30 15-24 13-6 0 0-13-6z" fill="#ffe2a0" />
    <path d="M5-28Q15-22 13-6 9-3 4-3 9-16 5-28z" fill="#e0a553" />
    <path d="M-14-6q14 7 28 0v4q-14 7-28 0z" fill="#b98338" />
  </g>
);

const Shelf: React.FC<{ y: number; from: number; to: number; seed: number; glasses?: boolean }> = ({
  y,
  from,
  to,
  seed,
  glasses,
}) => (
  <g>
    <rect x={from} y={y - 44} width={to - from} height="8" fill="#1c0d18" opacity=".35" />
    {glasses
      ? range(from + 9, to - 4, 9.500).map((x) => <Goblet key={x} x={x} y={y} />)
      : range(from + 7.500, to - 5, 11).map((x, i) => (
          <Bottle key={x} i={i * 5 + seed + ((i * i) % 7)} x={x} y={y} />
        ))}
    <rect x={from} y={y} width={to - from} height="4.500" fill="#8a5636" />
    <rect x={from} y={y} width={to - from} height="1.200" fill="#e2a869" />
    <rect x={from} y={y + 4.500} width={to - from} height="5" fill="#1c0d18" opacity=".4" />
  </g>
);

const Column: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="-9" y="-300" width="25" height="300" fill="#1c0d18" opacity=".3" />
    <rect x="-11" y="-300" width="22" height="300" fill="#7d4b32" />
    <rect x="4" y="-300" width="7" height="300" fill="#4e2b2a" />
    {[-7, -2.500].map((v) => (
      <g key={v}>
        <rect x={v} y="-280" width="2" height="172" rx="1" fill="#4e2b2a" />
        <rect x={v + 2} y="-280" width=".8" height="172" fill="#c98f5b" />
      </g>
    ))}
    <path d="M-15-300h30l-3 14h-24z" fill="#a5693f" />
    <path d="M-15-300h30v3h-30z" fill="#ecb878" />
    <rect x="-12.500" y="-286" width="25" height="3" fill="#d6a24e" />
    <rect x="-13.500" y="-104" width="27" height="5" fill="#a5693f" />
  </g>
);

const Wall = memo(() => (
  <g>
    <defs>
      <pattern id="hotel-paper" width="36" height="52" patternUnits="userSpaceOnUse">
        <path
          d="M18 3q8 10 0 21-8-11 0-21zM18 24q11-7 12 4-5 7-12-1-7 8-12 1 1-11 12-4zM18 30v16M0 29q8 10 0 21M36 29q-8 10 0 21"
          fill="#6f8b72"
          opacity=".4"
        />
      </pattern>
      <linearGradient id="hotel-mirror" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8d7a58" />
        <stop offset=".5" stopColor="#d9b071" />
        <stop offset="1" stopColor="#6a5146" />
      </linearGradient>
      <clipPath id="hotel-arch">
        <path d="M-50-104V-222Q-50-276 0-276T50-222V-104z" />
      </clipPath>
    </defs>
    <rect x="-900" y="-760" width="1800" height="760" fill="#48655a" />
    <rect x="-900" y="-420" width="1800" height="330" fill="url(#hotel-paper)" />
    <LightPool cx={0} cy={-215} rx={250} ry={190} strength={0.5} />
    <ShadowFall x={-900} y={-520} width={1800} height={420} strength={0.7} />

    {/* Wainscot */}
    <rect x="-900" y="-104" width="1800" height="104" fill="#5d3629" />
    {range(-896, 900, 64).map((x) => (
      <g key={x}>
        <rect x={x} y="-90" width="52" height="66" fill="#6c4030" />
        <path d={`M${x}-24V-90h52`} fill="none" stroke="#341b22" strokeWidth="1.800" />
        <path d={`M${x + 52}-90v66h-52`} fill="none" stroke="#a87048" strokeWidth="1.600" />
      </g>
    ))}
    <rect x="-900" y="-110" width="1800" height="7" fill="#a5693f" />
    <rect x="-900" y="-110" width="1800" height="1.800" fill="#ecb878" />

    {/* Cornice, frieze and beams of the ceiling */}
    <rect x="-900" y="-760" width="1800" height="345" fill="#39272f" />
    {range(-880, 900, 110).map((x) => (
      <g key={x}>
        <rect x={x} y="-560" width="92" height="96" fill="#48303a" />
        <path d={`M${x}-464v-96h92`} stroke="#241622" strokeWidth="2.500" fill="none" />
        <path d={`M${x + 92}-560v96h-92`} stroke="#75504a" strokeWidth="2" fill="none" />
      </g>
    ))}
    <rect x="-900" y="-452" width="1800" height="20" fill="#8a5a3d" />
    <rect x="-900" y="-434" width="1800" height="20" fill="#b58457" />
    {range(-900, 900, 13).map((x) => (
      <rect key={x} x={x} y="-430" width="7" height="12" fill="#6b4034" />
    ))}
    <rect x="-900" y="-414" width="1800" height="6" fill="#dcae74" />
    <rect x="-900" y="-408" width="1800" height="12" fill="#1c0d18" opacity=".3" />

    <Shutter x={-390} />
    <Shutter x={-640} />
    <Shutter x={280} />
    <Shutter x={530} />
    <Sconce x={-232} />
    <Sconce x={226} />

    {/* Back bar */}
    <rect x="-184" y="-318" width="380" height="318" fill="#1c0d18" opacity=".3" />
    <rect x="-186" y="-300" width="372" height="300" fill="#51302a" />
    {range(-180, 186, 9).map((x) => (
      <rect key={x} x={x} y="-300" width=".8" height="196" fill="#3b2024" />
    ))}
    <LightPool cx={-112} cy={-215} rx={80} ry={100} strength={0.55} />
    <LightPool cx={112} cy={-215} rx={80} ry={100} strength={0.55} />
    {[-1, 1].map((s) => {
      const from = s < 0 ? -168 : 56;
      const to = s < 0 ? -56 : 168;
      return (
        <g key={s}>
          <Shelf y={-248} from={from} to={to} seed={s < 0 ? 2 : 7} />
          <Shelf y={-201} from={from} to={to} seed={s < 0 ? 4 : 1} />
          <Shelf y={-154} from={from} to={to} seed={0} glasses />
        </g>
      );
    })}
    {/* Arched mirror */}
    <path d="M-56-104V-222Q-56-284 0-284T56-222V-104z" fill="#8a5636" />
    <path d="M-56-104V-222Q-56-284 0-284" fill="none" stroke="#ecb878" strokeWidth="2" />
    <g clipPath="url(#hotel-arch)">
      <rect x="-50" y="-280" width="100" height="180" fill="url(#hotel-mirror)" />
      <path d="M-60-150L20-290h22L-50-130zM-20-110L60-250v18L-6-110z" fill="#ffe9b8" opacity=".28" />
      <rect x="-50" y="-150" width="100" height="50" fill="#4a3035" opacity=".45" />
      <path d="M-50-150h100" stroke="#e8bd7c" strokeWidth="1.500" opacity=".7" />
      {[-30, 26].map((x) => (
        <g key={x} opacity=".75">
          <path d={`M${x}-290v38`} stroke="#7a522f" strokeWidth="1.500" />
          <path d={`M${x - 10}-240q2-12 10-12t10 12z`} fill="#c08a42" />
          <ellipse cx={x} cy="-239" rx="8" ry="3" fill="#fff0c0" />
        </g>
      ))}
    </g>
    <path d="M-50-104V-222Q-50-276 0-276T50-222V-104" fill="none" stroke="#3b2024" strokeWidth="1.600" />
    {/* Lower shelf with small ware */}
    <rect x="-170" y="-108" width="340" height="7" fill="#9d6540" />
    <rect x="-170" y="-108" width="340" height="1.600" fill="#ecb878" />
    {range(-160, -58, 13).map((x, i) => (
      <Bottle key={x} i={i * 2 + 5} x={x} y={-108} />
    ))}
    {range(64, 168, 13).map((x, i) => (
      <Bottle key={x} i={i * 5 + 3} x={x} y={-108} />
    ))}
    {range(-164, 168, 56).map((x) => (
      <g key={x}>
        <rect x={x} y="-94" width="48" height="76" fill="#6b3f2f" />
        <path d={`M${x}-18v-76h48`} stroke="#2f1a20" strokeWidth="1.600" fill="none" />
        <path d={`M${x + 48}-94v76h-48`} stroke="#a87048" strokeWidth="1.600" fill="none" />
        <circle cx={x + 42} cy="-58" r="1.800" fill="#e0ad55" />
      </g>
    ))}
    {[-176, -56, 56, 176].map((x) => (
      <Column key={x} x={x} />
    ))}
    {/* Entablature and hotel sign */}
    <rect x="-198" y="-322" width="396" height="22" fill="#7d4b32" />
    {range(-194, 194, 9).map((x) => (
      <rect key={x} x={x} y="-307" width="4.500" height="6" fill="#4e2b2a" />
    ))}
    <rect x="-204" y="-328" width="408" height="7" fill="#a5693f" />
    <rect x="-204" y="-328" width="408" height="1.800" fill="#f3c484" />
    <path d="M-92-328Q-80-366 0-368T92-328z" fill="#8a5636" />
    <path d="M-92-328Q-80-366 0-368T92-328" fill="none" stroke="#ecb878" strokeWidth="2" />
    <path d="M-66-333h132q-10-24-66-25t-66 25z" fill="#4e2b2a" />
    <text
      y="-337"
      textAnchor="middle"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="700"
      fontSize="14"
      letterSpacing="2"
      fill="#f0c56e"
    >
      METROPOLE
    </text>
    <rect x="-900" y="-26" width="1800" height="26" fill="#1c0d18" opacity=".28" />
  </g>
));
Wall.displayName = "HotelWall";

const Pendant: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} -248)`}>
    <LightPool cx={0} cy={10} rx={62} ry={52} strength={0.55} />
    <path d="M0-520V-26" stroke="#5a3626" strokeWidth="1.800" />
    <path d="M-.7-520V-26" stroke="#d9a550" strokeWidth=".7" />
    <path d="M-4-30h8l2 9H-6z" fill="#a97634" />
    <path d="M-25 0Q-22-22 0-23T25 0z" fill="#c48d3f" />
    <path d="M7-22Q23-18 25 0H12Q14-12 7-22z" fill="#875426" />
    <path d="M-20-4Q-16-17-6-20" stroke="#ffe9b0" strokeWidth="2" fill="none" strokeLinecap="round" />
    <ellipse rx="25" ry="4.500" fill="#7a4a22" />
    <ellipse cy=".5" rx="21" ry="3.400" fill="#ffefc0" />
  </g>
);

const Palm = memo(() => (
  <g>
    <ContactShadow rx={26} />
    <path d="M-17-38h34l-5 38h-24z" fill="#b5653f" />
    <path d="M6-38h11l-5 38H4z" fill="#7a3a34" />
    <rect x="-20" y="-44" width="40" height="8" fill="#d08a58" />
    {[-74, -48, -22, 4, 26, 52, 78].map((a, i) => (
      <g key={a} transform={`translate(0 -44) rotate(${a})`}>
        <path d={`M0 0Q${a * 0.12}-60 ${a * 0.3} ${-112 + Math.abs(a) * 0.3}`} stroke="#3d5a41" strokeWidth="2.200" fill="none" />
        {range(1, 9, 1).map((k) => {
          const y = -28 - k * 9.500;
          const x = a * 0.02 * k;
          return (
            <path
              key={k}
              d={`M${x} ${y}q-15-2-21 9 13 0 21-5 9 5 21 5-6-11-21-9z`}
              fill={(i + k) % 2 ? "#5b8055" : "#456a4b"}
            />
          );
        })}
      </g>
    ))}
  </g>
));
Palm.displayName = "Palm";

export const hotelBack = (p: Projector) => (
  <>
    <g transform={p.plane(WALL)}>
      <Wall />
    </g>
    <PerspectiveFloor
      p={p}
      back={WALL}
      base="#b99a76"
      dark="#54413f"
      line="#3b2430"
      size={0.42}
    />
    <g transform={`${p.plane(-0.9)} translate(-262 0)`}>
      <Palm />
    </g>
    <g transform={p.plane(-0.75)}>
      {[-135, 0, 135].map((x) => (
        <Pendant key={x} x={x} />
      ))}
    </g>
  </>
);

const Front = memo(() => (
  <g>
    <ellipse cx="20" cy="2" rx="330" ry="9" fill="#2a1420" opacity=".5" />
    <rect x="-300" y="-96" width="600" height="96" fill="#64392b" />
    {range(-294, 300, 74).map((x) => (
      <g key={x}>
        <rect x={x} y="-80" width="62" height="56" fill="#74452f" />
        <path d={`M${x}-24v-56h62`} stroke="#38202a" strokeWidth="1.800" fill="none" />
        <path d={`M${x + 62}-80v56h-62`} stroke="#ad7449" strokeWidth="1.600" fill="none" />
        <path d={`M${x + 31}-74l22 22-22 22-22-22z`} fill="#6a3d2d" stroke="#8e5a3b" strokeWidth="1" />
      </g>
    ))}
    <rect x="-300" y="-92" width="600" height="4" fill="#38202a" opacity=".5" />
    <rect x="-300" y="-14" width="600" height="14" fill="#40242a" />
    <rect x="-300" y="-15" width="600" height="1.800" fill="#a87048" />
    {range(-280, 300, 110).map((x) => (
      <rect key={x} x={x} y="-24" width="4" height="12" fill="#a97634" />
    ))}
    <rect x="-300" y="-27" width="600" height="4.500" rx="2" fill="#c48d3f" />
    <rect x="-300" y="-27" width="600" height="1.300" rx=".6" fill="#ffe3a0" />
  </g>
));
Front.displayName = "HotelBarFront";

/** `deep` runs the counter past the lens, so close shots show no bright edge. */
export const Bar: React.FC<{
  p: Projector;
  deep?: boolean;
  children?: React.ReactNode;
}> = ({ p, deep, children }) => (
  <g>
    {!deep && (
      <g transform={p.plane(BAR.zf - 0.03)}>
        <Front />
      </g>
    )}
    <Slab
      p={p}
      x0={-3}
      x1={3}
      h={BAR.h}
      zb={BAR.zb}
      zf={deep ? 1.05 : BAR.zf}
      top="#6d3f2f"
      glow="#a4663f"
      edge="#8a5636"
      lip="#ffd79a"
      grain="#5a3029"
    />
    {children}
  </g>
);

/** Things on the counter keep their places in every hotel shot. */
export const BarProps: React.FC<{
  p: Projector;
  frame: number;
  phin?: boolean;
}> = ({ p, frame, phin = true }) => (
  <>
    <At p={p} x={-0.36} h={BAR.h} z={0.4} s={1.2}>
      {(t) => <MilkBottle t={t} />}
    </At>
    {phin && (
      <At p={p} x={0.42} h={BAR.h} z={0.42} s={1.25}>
        {(t) => <Phin t={t} frame={frame} />}
      </At>
    )}
    <At p={p} x={0.72} h={BAR.h} z={0.42} s={1.15}>
      {(t) => <EggBowl t={t} />}
    </At>
  </>
);
