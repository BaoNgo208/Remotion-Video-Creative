import React, { memo } from "react";
import type { Projector } from "../../src/characters/human";
import {
  ContactShadow,
  LightPool,
  PerspectiveFloor,
  ShadowFall,
} from "../../src/style/museum";
import { At, range, Slab } from "./kit";
import { CoffeeGlass, EggBowl, MilkBottle, WarmCup } from "./props";

/** Present-day café: yellow lime wash, blue-green wooden doors. */
const WALL = -1.5;
export const COUNTER = { h: 1.0, zb: 0.1, zf: 0.62, x0: -0.05, x1: 2.4 };
export const CUP = { x: 0.2, z: 0.34 };

const Leaf: React.FC<{ x: number; flip?: boolean }> = ({ x, flip }) => (
  <g transform={`translate(${x} 0)${flip ? " scale(-1 1)" : ""}`}>
    <rect y="-256" width="52" height="256" fill="#3f7f7a" />
    <rect x="44" y="-256" width="8" height="256" fill="#2a5a5c" />
    <rect width="2" y="-256" height="256" fill="#8fc0a8" />
    {range(0, 17, 1).map((i) => (
      <g key={i}>
        <rect x="8" y={-246 + i * 8.200} width="33" height="5.600" fill="#2f6766" />
        <rect x="8" y={-246 + i * 8.200} width="33" height="1.300" fill="#85b8a2" />
      </g>
    ))}
    <rect x="8" y="-92" width="33" height="72" fill="#36726f" />
    <path d="M8-20v-72h33" stroke="#204a4e" strokeWidth="1.800" fill="none" />
    <path d="M41-92v72H8" stroke="#85b8a2" strokeWidth="1.600" fill="none" />
    <circle cx="6" cy="-108" r="2.300" fill="#e0ad55" />
  </g>
);

const Doorway: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <LightPool cx={0} cy={-120} rx={170} ry={190} strength={0.6} />
    <rect x="-64" y="-312" width="128" height="312" fill="#2a5a5c" />
    <rect x="-64" y="-312" width="128" height="3" fill="#8fc0a8" />
    {/* Street outside */}
    <rect x="-54" y="-302" width="108" height="302" fill="#f6cf86" />
    <rect x="-54" y="-252" width="46" height="252" fill="#d2935c" />
    <rect x="6" y="-226" width="48" height="226" fill="#c07f58" />
    <path d="M-54-252h46v5h-46zM6-226h48v5H6z" fill="#8c4c3c" />
    {[-46, -28].map((v) => (
      <g key={v}>
        <rect x={v} y="-232" width="12" height="22" fill="#5a7a70" />
        <rect x={v} y="-190" width="12" height="22" fill="#5a7a70" />
      </g>
    ))}
    {[14, 34].map((v) => (
      <rect key={v} x={v} y="-206" width="12" height="24" fill="#7a4238" />
    ))}
    <path d="M-54-130h40l6 16h-46z" fill="#a8423a" />
    <path d="M12-128h42v16H8z" fill="#ead3a2" />
    <path d="M-54-60H54V0H-54z" fill="#b98a68" />
    <path d="M-54-60H54v3H-54z" fill="#ffe6b4" />
    <path d="M-10-60V-196" stroke="#6b4a38" strokeWidth="4" />
    {[-22, -8, 6, -14, 2].map((v, i) => (
      <circle key={v} cx={v - 2} cy={-214 + (i % 3) * 14} r={15 - i} fill={i % 2 ? "#6d8a4f" : "#557646"} />
    ))}
    {/* Transom */}
    <rect x="-54" y="-268" width="108" height="10" fill="#2a5a5c" />
    <path d="M-27-302v36M0-302v36M27-302v36" stroke="#2a5a5c" strokeWidth="4" />
    <Leaf x={-104} />
    <Leaf x={104} flip />
    <rect x="-118" y="-326" width="236" height="14" fill="#c99a5a" />
    <rect x="-118" y="-326" width="236" height="3" fill="#ffe6b4" />
  </g>
);

const Frame: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  children: React.ReactNode;
}> = ({ x, y, w, h, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-3" y="-1" width={w + 10} height={h + 10} fill="#2a1530" opacity=".3" />
    <rect x="-5" y="-5" width={w + 10} height={h + 10} fill="#6b3f2c" />
    <path d={`M-5 ${h + 5}V-5H${w + 5}`} stroke="#d29a60" strokeWidth="1.600" fill="none" />
    <rect width={w} height={h} fill="#ecdab2" />
    <svg x="0" y="0" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {children}
    </svg>
  </g>
);

const Wall = memo(() => (
  <g>
    <rect x="-900" y="-760" width="1800" height="760" fill="#cf9a42" />
    {range(-890, 900, 83).map((x, i) => (
      <path
        key={x}
        d={`M${x} ${-130 - ((i * 73) % 230)}q24-18 52-4 10 18-14 26-36 5-38-22z`}
        fill={i % 2 ? "#bb8334" : "#e0b05c"}
        opacity=".55"
      />
    ))}
    <LightPool cx={70} cy={-215} rx={230} ry={190} strength={0.6} />
    <ShadowFall x={-900} y={-560} width={1800} height={470} strength={0.72} />

    {/* Ceiling */}
    <rect x="-900" y="-760" width="1800" height="352" fill="#4a3038" />
    {range(-880, 900, 66).map((x) => (
      <g key={x}>
        <rect x={x} y="-560" width="20" height="150" fill="#7d4f38" />
        <rect x={x + 14} y="-560" width="6" height="150" fill="#4e2e30" />
        <rect x={x} y="-560" width="1.800" height="150" fill="#b98252" />
      </g>
    ))}
    <rect x="-900" y="-426" width="1800" height="12" fill="#b98a4e" />
    <rect x="-900" y="-414" width="1800" height="16" fill="#e0bb74" />
    <rect x="-900" y="-398" width="1800" height="4" fill="#8f6434" />
    <rect x="-900" y="-394" width="1800" height="12" fill="#2a1530" opacity=".25" />

    {/* Blue-green dado */}
    <rect x="-900" y="-100" width="1800" height="100" fill="#4b827c" />
    {range(-896, 900, 24).map((x) => (
      <g key={x}>
        <rect x={x} y="-94" width="1.600" height="80" fill="#2f5f60" />
        <rect x={x + 1.600} y="-94" width="1" height="80" fill="#7dac9a" />
      </g>
    ))}
    <rect x="-900" y="-105" width="1800" height="7" fill="#6d9d8e" />
    <rect x="-900" y="-105" width="1800" height="1.800" fill="#d9e2bc" />
    <rect x="-900" y="-14" width="1800" height="14" fill="#2f5558" />

    <Doorway x={-215} />
    <Doorway x={470} />

    {/* House sign */}
    <g transform="translate(-28 -44) scale(.85)">
    <rect x="-18" y="-322" width="176" height="42" fill="#2a1530" opacity=".3" />
    <rect x="-22" y="-328" width="176" height="42" fill="#5e3527" />
    <rect x="-18" y="-324" width="168" height="34" fill="#2f6664" />
    <path d="M-22-286v-42h176" stroke="#d29a60" strokeWidth="1.800" fill="none" />
    <rect x="-14" y="-320" width="160" height="26" fill="none" stroke="#e0b65e" strokeWidth="1" />
    <text
      x="66"
      y="-300.500"
      textAnchor="middle"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="700"
      fontSize="17"
      letterSpacing=".6"
      fill="#f8dc93"
    >
      CÀ PHÊ GIẢNG
    </text>
    </g>

    {/* Pictures */}
    <Frame x={-62} y={-262} w={42} h={54}>
      <rect width="42" height="54" fill="#d9bd8a" />
      <path d="M0 40h42v14H0z" fill="#a37b52" />
      <path d="M10 40q0-16 8-18l3 4 3-4q9 2 9 18z" fill="#5a4038" />
      <path d="M19 24l2.500 12 2.500-12z" fill="#f0e2c0" />
      <path d="M21 25l1.300 2-1.300 8-1-8z" fill="#8a4a3a" />
      <circle cx="21.500" cy="16" r="6" fill="#b98f66" />
      <path d="M15.300 15.500q-.8-8.500 6.200-8.500t6.300 8.500q-2.500-4-6.300-4t-6.200 4z" fill="#4a3330" />
    </Frame>
    <Frame x={84} y={-260} w={62} h={44}>
      <rect width="62" height="44" fill="#e7c98c" />
      <circle cx="47" cy="11" r="5" fill="#fbe7b4" />
      <path d="M0 32q10-9 20-5 16-9 42 3v14H0z" fill="#7d9a86" />
      <path d="M0 37h62v7H0z" fill="#8fb0a8" />
      <path d="M24 34v-9h14v9zM21 26l10-7 10 7zM26 19h10l-5-5z" fill="#9a4c38" />
      <path d="M8 40h12M30 41h16" stroke="#e6efd8" strokeWidth="1" />
    </Frame>
    <Frame x={262} y={-250} w={38} h={52}>
      <rect width="38" height="52" fill="#36605f" />
      <path d="M19 46V24M19 34q-9-2-11-10 9 0 11 8M19 30q8-2 10-9-8 0-10 7" stroke="#7da06c" strokeWidth="1.600" fill="#5f8a5c" />
      <path d="M19 25q-8-5-5-14 3 2 5 6 2-4 5-6 3 9-5 14z" fill="#e8a89a" />
    </Frame>

    {/* Cup shelf behind the owner */}
    {[-188, -146].map((y, k) => (
      <g key={y}>
        <rect x="-14" y={y} width="236" height="5" fill="#7a4a33" />
        <rect x="-14" y={y} width="236" height="1.500" fill="#e2a869" />
        <rect x="-14" y={y + 5} width="236" height="6" fill="#2a1530" opacity=".25" />
        {range(0, 214, 17).map((x, i) => {
          const c = ["#e6d9c0", "#4f7f86", "#b5623f", "#efe2c4", "#6d8f7a"][
            (i * 2 + k) % 5
          ];
          return (i + k) % 5 === 4 ? (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M-5 0Q-8-9-4-14H4Q8-9 5 0z" fill="#8a5636" />
              <path d="M1 0Q4-8 1-14h3Q8-9 5 0z" fill="#4e2b2a" />
              <rect x="-4.600" y="-16.500" width="9.200" height="3" fill="#d6a24e" />
            </g>
          ) : (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M-5.500-9.500H5.500L4 0H-4z" fill={c} />
              <path d="M1.500-9.500h4L4 0H1.500z" fill="#2a1530" opacity=".28" />
              <path d="M5-8q4 0 3.400 3T4.500-2.500" stroke={c} strokeWidth="1.400" fill="none" />
              <path d="M-5.500-9.500h11" stroke="#fff6e0" strokeWidth=".9" />
              <path d="M-5-6h9.600" stroke="#c98a3b" strokeWidth=".9" opacity=".8" />
            </g>
          );
        })}
      </g>
    ))}
    <rect x="-900" y="-26" width="1800" height="26" fill="#2b1420" opacity=".2" />
  </g>
));
Wall.displayName = "CafeWall";

const Plant = memo(() => (
  <g>
    <ContactShadow rx={22} />
    <path d="M-16-36h32l-4 36h-24z" fill="#4f7f86" />
    <path d="M5-36h11L12 0H3z" fill="#2f5566" />
    <rect x="-18" y="-40" width="36" height="6" fill="#86adaa" />
    {[-62, -40, -20, 0, 18, 38, 60].map((a, i) => (
      <g key={a} transform={`translate(0 -40) rotate(${a})`}>
        <path d="M0 0V-46" stroke="#4a6b42" strokeWidth="1.800" />
        <path d={`M0-40q-13-10-${3 + (i % 2) * 2}-34 2 4 3 8 1-4 4-8 13 20-4 34z`} fill={i % 2 ? "#6f9358" : "#4f7549"} />
        <path d="M0-40v-26" stroke="#a9c07f" strokeWidth=".9" />
      </g>
    ))}
  </g>
));
Plant.displayName = "Plant";

const Lantern: React.FC<{ x: number; c: string }> = ({ x, c }) => (
  <g transform={`translate(${x} -262)`}>
    <LightPool cx={0} cy={6} rx={56} ry={52} strength={0.55} />
    <path d="M0-520v495" stroke="#4e2e30" strokeWidth="1.400" />
    <path d="M-8-26H8v4H-8z" fill="#6b3f2c" />
    <path d="M-8-22Q-25-12-22 2-18 18-8 22H8Q18 18 22 2 25-12 8-22z" fill={c} />
    <path d="M3-22Q14-8 13 4 11 18 5 22h3Q18 18 22 2 25-12 8-22z" fill="#5a2530" opacity=".4" />
    <path d="M-4-22Q-13-8-12 4-10 18-4 22M4-22Q12-8 11 4 9 18 4 22" stroke="#ffe3a0" strokeWidth="1" fill="none" opacity=".7" />
    <ellipse cx="-4" cy="2" rx="9" ry="13" fill="#fff0c0" opacity=".4" />
    <path d="M-8 22H8v3H-8z" fill="#6b3f2c" />
    <path d="M-3 25v12M0 25v15M3 25v12" stroke="#d6a24e" strokeWidth="1.200" />
  </g>
);

export const cafeBack = (p: Projector) => (
  <>
    <g transform={p.plane(WALL)}>
      <Wall />
    </g>
    <PerspectiveFloor
      p={p}
      back={WALL}
      base="#cdab7c"
      dark="#4f7470"
      line="#5b3338"
      size={0.4}
      lightX={-0.3}
    />
    <g transform={`${p.plane(-1.1)} translate(-84 0)`}>
      <Plant />
    </g>
    <g transform={p.plane(-0.7)}>
      <Lantern x={-98}c="#d9843c" />
      <Lantern x={196}c="#c85a3c" />
    </g>
  </>
);

const Front = memo(() => (
  <g>
    <ellipse cx="124" cy="2" rx="136" ry="8" fill="#2a1420" opacity=".45" />
    <rect x="-2" y="-96" width="242" height="96" fill="#8a5636" />
    {range(4, 240, 46).map((x) => (
      <g key={x}>
        <rect x={x} y="-82" width="38" height="58" fill="#97623c" />
        <path d={`M${x}-24v-58h38`} stroke="#54312b" strokeWidth="1.800" fill="none" />
        <path d={`M${x + 38}-82v58h-38`} stroke="#cf9760" strokeWidth="1.500" fill="none" />
      </g>
    ))}
    <rect x="-2" y="-92" width="242" height="4" fill="#40242a" opacity=".5" />
    <rect x="-2" y="-14" width="242" height="14" fill="#54312b" />
    <rect x="-2" y="-15" width="242" height="1.600" fill="#c98d58" />
    <rect x="-2" y="-96" width="2.500" height="96" fill="#e2b07a" />
  </g>
));
Front.displayName = "CafeCounterFront";

export const Counter: React.FC<{
  p: Projector;
  frame: number;
  cup?: boolean;
  /** Close shots: no front panel, and the front edge moved to this depth. */
  deep?: number;
}> = ({ p, frame, cup = true, deep }) => (
  <g>
    {!deep && (
      <g transform={p.plane(COUNTER.zf - 0.03)}>
        <Front />
      </g>
    )}
    <Slab
      p={p}
      x0={deep ? -1.6 : COUNTER.x0}
      x1={deep ? 2.4 : COUNTER.x1}
      h={COUNTER.h}
      zb={deep ? -0.4 : COUNTER.zb}
      zf={deep ?? COUNTER.zf}
      top="#a06a42"
      glow="#d9a066"
      edge="#a06a42"
      lip="#ffe6b4"
      grain="#80502f"
    />
    <At p={p} x={1.16} h={COUNTER.h} z={0.36} s={1.15}>
      {(t) => <EggBowl t={t} />}
    </At>
    <At p={p} x={0.96}h={COUNTER.h} z={0.34} s={1.1}>
      {(t) => <MilkBottle t={t} />}
    </At>
    {deep && (
      <At p={p} x={-0.1} h={COUNTER.h} z={-0.12} s={1.1}>
        {(t) => <CoffeeGlass t={t} />}
      </At>
    )}
    <At p={p} x={CUP.x} h={COUNTER.h} z={CUP.z} s={1.3}>
      {(t) => <WarmCup t={t} frame={frame} cup={cup} />}
    </At>
  </g>
);
