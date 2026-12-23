import React, { memo } from "react";
import type { Projector } from "../../src/characters/human";
import {
  ContactShadow,
  LightPool,
  PerspectiveFloor,
  ShadowFall,
} from "../../src/style/museum";
import { range, Slab } from "./kit";
import { Bowl } from "./props";

/** Small kitchen: terracotta lime wash, tiled dado, one sunny window. */
const WALL = -1.4;
export const TABLE = { h: 0.82, zb: 0.12, zf: 0.68, x0: -0.62, x1: 0.95 };

const Window: React.FC = () => (
  <g transform="translate(46 -262)">
    <LightPool cx={56} cy={60} rx={180} ry={170} strength={0.75} />
    <rect x="-10" y="-10" width="134" height="140" fill="#4c2c2c" />
    <rect x="-10" y="-10" width="134" height="3" fill="#c48a56" />
    <rect width="114" height="120" fill="#f8d489" />
    <path d="M0 62q18-16 34-8 12-18 30-6 20-16 50 0v72H0z" fill="#c9a558" />
    <path d="M0 84q24-14 48-2 30-16 66 2v36H0z" fill="#8f8a4c" />
    <path d="M70 120V52h34v68z" fill="#d99a5e" />
    <path d="M64 54l23-14 23 14z" fill="#9c4c38" />
    <path d="M78 64h7v10h-7zM90 64h7v10h-7z" fill="#6b3b34" />
    <path d="M0 0h114v20Q56 34 0 18z" fill="#ffeab4" opacity=".7" />
    <path d="M57 0v120M0 42h114" stroke="#6b4030" strokeWidth="5" />
    <path d="M55 0v120M0 40h114" stroke="#c48a56" strokeWidth="1.200" />
    {[-60, 124].map((x) => (
      <g key={x} transform={`translate(${x} -8)`}>
        <rect width="50" height="136" fill="#5f7a68" />
        <rect x="42" width="8" height="136" fill="#3f564f" />
        {range(0, 14, 1).map((i) => (
          <g key={i}>
            <rect x="6" y={7 + i * 8.800} width="35" height="5.800" fill="#49645a" />
            <rect x="6" y={7 + i * 8.800} width="35" height="1.300" fill="#93ab8b" />
          </g>
        ))}
      </g>
    ))}
    <rect x="-18" y="126" width="150" height="9" fill="#d9ac78" />
    <rect x="-18" y="126" width="150" height="2" fill="#ffe6b4" />
    <rect x="-18" y="135" width="150" height="4" fill="#5a3030" opacity=".5" />
    {/* Herb pots on the sill */}
    {[62, 92].map((x, i) => (
      <g key={x} transform={`translate(${x} 126)`}>
        <path d="M-9-14H9L7 0H-7z" fill="#b4603e" />
        <path d="M3-14h6L7 0H3z" fill="#7d3b34" />
        {[-7, -3, 1, 5, 8].map((a) => (
          <path
            key={a}
            d={`M${a * 0.5}-14q${a} -8 ${a * 1.300} ${-17 - ((a + i) % 3) * 3}q-5 4-${3} 9z`}
            fill={a % 2 ? "#6d8a4f" : "#4f6f48"}
          />
        ))}
      </g>
    ))}
  </g>
);

const Jar: React.FC<{ x: number; y: number; i: number }> = ({ x, y, i }) => {
  const c = ["#6d8480", "#b0683f", "#d2b98c", "#7f5a44", "#5b7a6a"][i % 5];
  const r = 6.500 + (i % 3) * 1.400;
  const h = 13 + ((i * 3) % 4) * 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r * 0.6} 0Q${-r * 1.250} ${-h * 0.5} ${-r * 0.62} ${-h}H${r * 0.62}Q${r * 1.250} ${-h * 0.5} ${r * 0.6} 0z`} fill={c} />
      <path d={`M${r * 0.2} 0Q${r * 0.7} ${-h * 0.5} ${r * 0.25} ${-h}H${r * 0.62}Q${r * 1.250} ${-h * 0.5} ${r * 0.6} 0z`} fill="#2a1530" opacity=".32" />
      <path d={`M${-r * 0.55} ${-h * 0.8}Q${-r * 0.85} ${-h * 0.5} ${-r * 0.65} ${-h * 0.25}`} stroke="#fff0c9" strokeWidth="1.100" fill="none" opacity=".8" strokeLinecap="round" />
      <rect x={-r * 0.72} y={-h - 2.500} width={r * 1.440} height="3.400" fill={i % 2 ? "#8a5636" : "#e3cfa6"} />
      {i % 2 === 0 && <path d={`M${-r * 0.9} ${-h * 0.56}q${r * 0.9} 2.500 ${r * 1.800} 0`} stroke="#f0dcb0" strokeWidth="1" fill="none" />}
    </g>
  );
};

const Wall = memo(() => (
  <g>
    <defs>
      <linearGradient id="kitchen-sun" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9b0" stopOpacity=".55" />
        <stop offset="1" stopColor="#ffd58a" stopOpacity=".12" />
      </linearGradient>
    </defs>
    <rect x="-900" y="-760" width="1800" height="760" fill="#b87a50" />
    {range(-880, 900, 97).map((x, i) => (
      <path
        key={x}
        d={`M${x} ${-150 - ((i * 67) % 170)}q22-16 48-3 8 17-13 24-32 5-35-21z`}
        fill={i % 2 ? "#a8683f" : "#cb9060"}
        opacity=".55"
      />
    ))}
    <ShadowFall x={-900} y={-560} width={1800} height={460} strength={0.78} />
    {/* Exposed brick where the plaster has come off */}
    {[
      [-58, -330],
      [-420, -250],
      [330, -300],
    ].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`} opacity=".9">
        <path d="M-4 4Q10-10 34-4 60-8 66 10 72 30 48 38 20 46 2 34-12 22-4 4z" fill="#8a4a38" />
        <path d="M0 6h60M-2 16h66M0 26h60M14-4v10M40-4v10M26 6v10M52 6v10M14 16v10M40 16v10M28 26v11" stroke="#c98d62" strokeWidth="1.300" />
      </g>
    ))}
    {/* Roof beams */}
    <rect x="-900" y="-760" width="1800" height="352" fill="#3a2430" />
    {range(-870, 900, 78).map((x) => (
      <g key={x}>
        <rect x={x} y="-560" width="26" height="150" fill="#6b4030" />
        <rect x={x + 18} y="-560" width="8" height="150" fill="#43262a" />
        <rect x={x} y="-560" width="2" height="150" fill="#a87048" />
      </g>
    ))}
    <rect x="-900" y="-424" width="1800" height="24" fill="#7a4a33" />
    <rect x="-900" y="-424" width="1800" height="3" fill="#cb9060" />
    <rect x="-900" y="-400" width="1800" height="14" fill="#24121f" opacity=".32" />
    {/* Tiled dado */}
    <rect x="-900" y="-112" width="1800" height="112" fill="#8fa08a" />
    {range(-900, 900, 18).map((x, i) => (
      <g key={x}>
        {range(0, 6, 1).map((j) => (
          <rect
            key={j}
            x={x + 0.700}
            y={-104 + j * 17.500}
            width="16.600"
            height="16.100"
            fill={(i * 5 + j * 3) % 7 === 0 ? "#a9b59a" : (i + j) % 2 ? "#96a78f" : "#879a86"}
          />
        ))}
        <path d={`M${x + 9}-92l5 5-5 5-5-5z`} fill="#c08a4e" />
      </g>
    ))}
    <rect x="-900" y="-113" width="1800" height="8" fill="#4f6f6a" />
    <rect x="-900" y="-113" width="1800" height="1.800" fill="#d5dbb8" />
    <rect x="-900" y="-10" width="1800" height="10" fill="#4c3838" />
    <Window />
    {/* Sun thrown on the wall */}
    <path d="M-14-206L-74-114H10L40-150z" fill="url(#kitchen-sun)" opacity=".5" />

    {/* Two shelves of jars */}
    {[
      [-190, -26, -226],
      [-190, -26, -172],
      [320, 520, -200],
      [-560, -380, -190],
    ].map(([a, b, y], k) => (
      <g key={k}>
        <rect x={a} y={y} width={b - a} height="6" fill="#7a4a33" />
        <rect x={a} y={y} width={b - a} height="1.600" fill="#dba46a" />
        <rect x={a} y={y + 6} width={b - a} height="6" fill="#24121f" opacity=".3" />
        {[a + 14, b - 18].map((x) => (
          <path key={x} d={`M${x} ${y + 6}h4v14q-4-4-4-14z`} fill="#4c2c2c" />
        ))}
        {range(a + 14, b - 6, 20).map((x, i) => (
          <Jar key={x} x={x} y={y} i={i * 2 + k * 3} />
        ))}
      </g>
    ))}
    {/* Rail with ladles, garlic and chillies */}
    <rect x="-186" y="-150" width="158" height="2.600" fill="#5a3226" />
    {[-174, -156, -138].map((x, i) => (
      <g key={x} transform={`translate(${x} -149)`}>
        <path d="M0 0V23" stroke="#a97634" strokeWidth="1.800" />
        {i === 1 ? (
          <path d="M-5 22H5V34Q0 38-5 34z" fill="#b0683f" />
        ) : (
          <path d="M-6.500 23H6.500Q6 32 0 32T-6.500 23z" fill="#c9a05a" />
        )}
        <path d="M1.500 24h4.500q-1 7-5 8z" fill="#6d4426" opacity=".6" />
      </g>
    ))}
    {[-112, -98].map((x, i) => (
      <g key={x} transform={`translate(${x} -149)`}>
        <path d="M0 0v30" stroke="#7a5a38" strokeWidth="1.400" />
        {range(0, 6, 1).map((k) => (
          <g key={k} transform={`translate(${k % 2 ? 3 : -3} ${7 + k * 4.600})`}>
            <ellipse rx="4" ry="3.500" fill={i ? "#a83a30" : "#ecdcbc"} />
            <path d="M1-3q3 2 1 6-3 0-1-6z" fill={i ? "#6f2430" : "#b59a88"} />
          </g>
        ))}
      </g>
    ))}
    {[-76, -48].map((x, i) => (
      <g key={x} transform={`translate(${x} -149)`}>
        <path d="M0 0v7" stroke="#5a3226" strokeWidth="1.600" />
        <circle cy="20" r={13 - i * 2} fill="#4c3a42" />
        <circle cy="20" r={10 - i * 2} fill="#6a525a" />
        <path d="M-7 15q3-5 8-5" stroke="#d8c0a4" strokeWidth="1.300" fill="none" strokeLinecap="round" />
      </g>
    ))}
    <rect x="-900" y="-26" width="1800" height="26" fill="#2b1420" opacity=".2" />
  </g>
));
Wall.displayName = "KitchenWall";

/** Brick stove with an enamel kettle, right under the window. */
const Stove = memo(() => (
  <g>
    <ContactShadow rx={80} />
    <rect x="-72" y="-74" width="144" height="74" fill="#96553c" />
    {range(0, 6, 1).map((j) => (
      <g key={j}>
        <path d={`M-72 ${-62 + j * 12}H72`} stroke="#6b3636" strokeWidth="1.200" />
        <path
          d={range(-72 + (j % 2) * 12, 72, 24)
            .map((x) => `M${x} ${-62 + j * 12}v-12`)
            .join("")}
          stroke="#6b3636"
          strokeWidth="1.200"
        />
      </g>
    ))}
    <rect x="44" y="-74" width="28" height="74" fill="#2a1530" opacity=".34" />
    <rect x="-78" y="-82" width="156" height="9" fill="#d3a273" />
    <rect x="-78" y="-82" width="156" height="2.200" fill="#ffe6b4" />
    <path d="M-34 0v-32q18-20 36 0V0z" fill="#2c1622" />
    <path d="M-28 0q4-16 12-8 4-14 10-2 6-6 6 10z" fill="#e8873a" />
    <path d="M-20 0q4-9 8-4 4-6 7 4z" fill="#ffd071" />
    <g transform="translate(-14 -82)">
      <path d="M-20 0Q-24-20-13-26H13Q24-20 20 0z" fill="#51748a" />
      <path d="M8 0Q14-14 6-26h7Q24-20 20 0z" fill="#2f4a62" />
      <path d="M19-16q12-2 14-14l4 1Q36-8 19-6z" fill="#51748a" />
      <path d="M-14-24Q-14-46 0-46T14-24" fill="none" stroke="#3a2430" strokeWidth="2.600" />
      <ellipse cy="-26" rx="12" ry="3" fill="#7d9caa" />
      <circle cy="-30" r="2.800" fill="#e0ad55" />
      <path d="M-15-20q-4 7-2 14" stroke="#cfe0d8" strokeWidth="1.800" fill="none" strokeLinecap="round" />
    </g>
    <g transform="translate(44 -82)">
      <path d="M-16 0Q-21-14-12-20H12Q21-14 16 0z" fill="#7d4a38" />
      <path d="M5 0Q12-10 5-20h7Q21-14 16 0z" fill="#4c2c30" />
      <rect x="-15" y="-23" width="30" height="4" fill="#a5674a" />
      <circle cy="-26" r="2.600" fill="#a5674a" />
    </g>
  </g>
));
Stove.displayName = "Stove";

/** Mesh food cupboard. */
const Cupboard = memo(() => (
  <g>
    <ContactShadow rx={58} />
    <path d="M-50 0v-14h8V0zM42 0v-14h8V0z" fill="#33454a" />
    <rect x="-54" y="-196" width="108" height="184" fill="#54776f" />
    <rect x="38" y="-196" width="16" height="184" fill="#395650" />
    <path d="M-60-196H60l-5-10H-55z" fill="#7d9a86" />
    <rect x="-60" y="-198" width="120" height="3" fill="#d5dbb8" />
    {[-46, -3].map((x) => (
      <g key={x}>
        <rect x={x} y="-186" width="39" height="86" fill="#3a2c34" />
        <path
          d={`${range(3, 39, 4)
            .map((v) => `M${x + v}-186v86`)
            .join("")}${range(4, 86, 4)
            .map((v) => `M${x} ${-186 + v}h39`)
            .join("")}`}
          stroke="#8fa08a"
          strokeWidth=".5"
          opacity=".6"
        />
        <path d={`M${x + 6}-124h12q0 10-6 10t-6-10zM${x + 20}-144q8-10 14 0v16h-14z`} fill="#b99a76" opacity=".55" />
        <path d={`M${x}-100v-86h39`} stroke="#2f4a48" strokeWidth="2" fill="none" />
        <path d={`M${x + 39}-186v86h-39`} stroke="#93ab8b" strokeWidth="2" fill="none" />
        <rect x={x} y="-88" width="39" height="64" fill="#486a64" />
        <path d={`M${x}-24v-64h39`} stroke="#2f4a48" strokeWidth="1.800" fill="none" />
        <path d={`M${x + 39}-88v64h-39`} stroke="#93ab8b" strokeWidth="1.600" fill="none" />
      </g>
    ))}
    <circle cx="-10" cy="-94" r="2.200" fill="#e0ad55" />
    <circle cy="-94" r="2.200" fill="#e0ad55" />
    {/* Baskets on top */}
    <path d="M-44-206q-4-22 18-22t20 22z" fill="#b98a4e" />
    <path d="M-42-212h36M-40-218h32M-36-206l6-20M-26-206v-22M-16-206l-4-21" stroke="#7a5230" strokeWidth="1.200" />
    <path d="M8-206v-20q12-6 24 0v20z" fill="#c9b48c" />
    <path d="M22-206v-23q8 1 10 3v20z" fill="#8f7862" />
  </g>
));
Cupboard.displayName = "Cupboard";

export const kitchenBack = (p: Projector) => (
  <>
    <g transform={p.plane(WALL)}>
      <Wall />
    </g>
    <PerspectiveFloor
      p={p}
      back={WALL}
      base="#b9785a"
      dark="#96553f"
      line="#5b3338"
      size={0.36}
      lightX={0.3}
    />
    <g transform={`${p.plane(-1.05)} translate(-262 0)`}>
      <Cupboard />
    </g>
    <g transform={`${p.plane(-1.05)} translate(128 0)`}>
      <Stove />
    </g>
  </>
);

/** Work table in front of the people. `deep` extends it for close shots. */
export const Table: React.FC<{
  p: Projector;
  deep?: boolean;
  children?: React.ReactNode;
}> = ({ p, deep, children }) => {
  const x0 = deep ? -1.6 : TABLE.x0;
  const x1 = deep ? 1.6 : TABLE.x1;
  const w = (x1 - x0) * 100;
  const leg = (x: number, z: number, dark: boolean) => (
    <g key={`${x}${z}`} transform={`${p.plane(z)} translate(${x * 100} 0)`}>
      <ellipse cx="3" rx="9" ry="1.800" fill="#2a1420" opacity=".45" />
      <rect x="-4" y="-80" width="8" height="80" fill={dark ? "#4c2c2c" : "#80502f"} />
      <rect x="1.500" y="-80" width="2.500" height="80" fill="#43262a" />
      {!dark && <rect x="-4" y="-80" width="1.200" height="80" fill="#d29a60" />}
    </g>
  );
  return (
    <g>
      {!deep && (
        <>
          <g transform={`${p.plane(0.4)} translate(${(x0 + x1) * 50} 0)`}>
            <ellipse cx="8" rx={w * 0.54} ry="9" fill="#2a1420" opacity=".34" />
          </g>
          {leg(x0 + 0.08, TABLE.zb + 0.05, true)}
          {leg(x1 - 0.08, TABLE.zb + 0.05, true)}
          {leg(x0 + 0.07, TABLE.zf - 0.05, false)}
          {leg(x1 - 0.07, TABLE.zf - 0.05, false)}
          <g transform={p.plane(TABLE.zf - 0.04)}>
            <rect x={x0 * 100 + 4} y="-80" width={w - 8} height="15" fill="#734429" />
            <rect x={x0 * 100 + 4} y="-78" width={w - 8} height="3" fill="#3b2024" opacity=".5" />
            <rect x={x0 * 100 + 4} y="-66" width={w - 8} height="1.400" fill="#a5693f" />
            <path
              d={`M${(x0 + x1) * 50 - 24}-75h48v8h-48z`}
              fill="#80502f"
              stroke="#4c2c2c"
              strokeWidth="1"
            />
            <circle cx={(x0 + x1) * 50} cy="-71" r="1.800" fill="#e0ad55" />
          </g>
        </>
      )}
      <Slab
        p={p}
        x0={x0}
        x1={x1}
        h={TABLE.h}
        zb={deep ? -0.42 : TABLE.zb}
        zf={deep ? 0.8 : TABLE.zf}
        top="#8f5a38"
        glow="#c98d58"
        edge="#94603a"
        lip="#ffdca2"
        grain="#7a4a30"
      />
      {children}
    </g>
  );
};

export const STAND = { x: -1.47, h: 0.8 };
/** Wash stand for the soap, well clear of the table: he stands in between. */
export const WashStand: React.FC<{ p: Projector }> = ({ p }) => {
  const [x0, x1] = [STAND.x - 0.31, STAND.x + 0.31];
  const leg = (x: number, z: number, dark: boolean) => (
    <g key={`${x}${z}`} transform={`${p.plane(z)} translate(${x * 100} 0)`}>
      <ellipse cx="2" rx="6" ry="1.300" fill="#2a1420" opacity=".45" />
      <rect x="-2.500" y="-78" width="5" height="78" fill={dark ? "#34504c" : "#5b7c74"} />
      {!dark && <rect x="1" y="-78" width="1.500" height="78" fill="#395650" />}
    </g>
  );
  return (
    <g>
      <g transform={`${p.plane(0.26)} translate(${STAND.x * 100} 0)`}>
        <ContactShadow rx={36} />
      </g>
      {leg(x0 + 0.05, 0.12, true)}
      {leg(x1 - 0.05, 0.12, true)}
      <g transform={`${p.plane(0.26)} translate(${STAND.x * 100} 0)`}>
        <rect x="-27" y="-28" width="54" height="3.500" fill="#5b7c74" />
        <rect x="-27" y="-28" width="54" height="1" fill="#a9c0a4" />
      </g>
      {leg(x0 + 0.04, 0.4, false)}
      {leg(x1 - 0.04, 0.4, false)}
      <Slab
        p={p}
        x0={x0}
        x1={x1}
        h={STAND.h}
        zb={0.08}
        zf={0.44}
        top="#5b7c74"
        glow="#83a294"
        edge="#4f6f6a"
        lip="#d5dbb8"
        thick={6}
      />
    </g>
  );
};

/** Small sugar bowl and a tin, always to the left of the mixing bowl. */
export const SugarTin: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <g transform="translate(-13 0)">
      <Bowl t={t} r={5.6} h={4.2} color="#b0683f" inside="#7d3b34" level={0.05}>
        <ellipse rx="5" ry={5 * t} fill="#f6ead2" />
        <ellipse cx="-1" cy={-0.8 * t - 0.4} rx="2.800" ry={2.6 * t} fill="#fffaf0" />
      </Bowl>
    </g>
    <ellipse cx="1" rx="5" ry={5 * t} fill="#2a1420" opacity=".35" />
    <path d={`M-4 -9.500V0A4 ${4 * t} 0 0 0 4 0V-9.500z`} fill="#d8c49a" />
    <path d={`M-4 -7.500A4 ${4 * t} 0 0 0 4 -7.500V-2A4 ${4 * t} 0 0 1 -4 -2z`} fill="#4c7486" />
    <path d={`M1.500 -9.500V${4 * t * 0.9}Q4 ${2 * t} 4 0V-9.500z`} fill="#2a1530" opacity=".34" />
    <path d="M-2.900 -9V-.5" stroke="#fff6e0" strokeWidth=".7" opacity=".8" />
    <ellipse cy="-9.500" rx="4" ry={4 * t} fill="#a39488" stroke="#fff0d0" strokeWidth=".4" />
    <ellipse cy="-9.500" rx="3.100" ry={3.1 * t} fill="#f7ead0" />
  </g>
);
