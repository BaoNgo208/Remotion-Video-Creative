import React from "react";
import type { Projector } from "../../src/characters/human";
import {
  At,
  ContactShadow,
  light,
  LightPool,
  PerspectiveFloor,
  range,
  shade,
  ShadowFall,
  Slab,
  Steam,
} from "../../src/style/museum";
import { Glass, Teapot } from "./props";

const WALL = -1.4;
const PLASTER = "#d2a052";

const Plant = ({ s = 1, pot = "#a5563c" }: { s?: number; pot?: string }) => (
  <g transform={`scale(${s})`}>
    <ContactShadow rx={18} />
    {[-52, -30, -8, 14, 36, 56].map((a, i) => (
      <g key={a} transform={`translate(0 -28) rotate(${a})`}>
        <path d="M0 0q-9-26 0-52 9 26 0 52z" fill={i % 2 ? "#5d7a45" : "#48663f"} />
        <path d="M0-4v-42" stroke="#9db36a" strokeWidth="1" />
      </g>
    ))}
    <path d="M-15-30h30l-4 30h-22z" fill={pot} />
    <path d="M5-30h10l-4 30H4z" fill={shade(pot, 0.36)} />
    <rect x="-17" y="-34" width="34" height="6" fill={light(pot, 0.25)} />
  </g>
);

const Stool = ({ color }: { color: string }) => (
  <g>
    <ContactShadow rx={19} />
    <path d="M-14-42h28l5 42h-6l-3-26h-20l-3 26h-6z" fill={shade(color, 0.22)} />
    <path d="M6-42h8l5 42h-6z" fill={shade(color, 0.44)} />
    <rect x="-17" y="-46" width="34" height="7" rx="2" fill={color} />
    <rect x="-17" y="-46" width="34" height="1.800" rx=".9" fill={light(color, 0.55)} />
  </g>
);

const Interior = () => (
  <g>
    <rect x="-100" y="-250" width="200" height="250" fill="#8f5238" />
    <LightPool cx={0} cy={-190} rx={130} ry={130} color="#ffdc92" strength={0.95} />
    {[-196, -148].map((y, r) => (
      <g key={y}>
        <rect x="-92" y={y} width="184" height="6" fill="#6b3b2c" />
        <rect x="-92" y={y} width="184" height="1.500" fill="#f0bd7c" />
        {range(-82, 86, 24).map((x, i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <rect x="-8" y="-25" width="16" height="25" rx="3" fill="#ead8ae" opacity=".85" />
            <rect x="-7" y={-17 + ((i + r) % 3) * 3} width="14" height={16 - ((i + r) % 3) * 3} fill={["#b5473f", "#d9964a", "#6f8a4c", "#8c5a34"][(i + r) % 4]} />
            <rect x="3" y="-25" width="5" height="25" fill="#2a1530" opacity=".2" />
            <rect x="-7" y="-30" width="14" height="6" fill={r ? "#b5473f" : "#3f6d74"} />
          </g>
        ))}
      </g>
    ))}
    <rect x="-92" y="-96" width="184" height="96" fill="#6f9488" />
    <rect x="-92" y="-100" width="184" height="6" fill="#f0d6a0" />
    {[-84, -40, 4, 48].map((x) => (
      <rect key={x} x={x} y="-86" width="38" height="74" fill="none" stroke="#4d6f6a" strokeWidth="2.500" />
    ))}
    <path d="M0-250v22" stroke="#33222b" strokeWidth="1.600" />
    <path d="M-14-220q2-10 14-10t14 10z" fill="#3f6d74" />
    <circle cy="-217" r="6" fill="#fff3cd" />
  </g>
);

const Shutter = () => (
  <g>
    <rect x="-100" y="-250" width="200" height="250" fill="#6f8f8a" />
    {range(-250, -8, 11).map((y) => (
      <g key={y}>
        <rect x="-100" y={y} width="200" height="3" fill="#4a6668" />
        <rect x="-100" y={y + 3} width="200" height="1.800" fill="#a9c0a8" />
      </g>
    ))}
    <path d="M40-250h60V0H64z" fill="#2a1530" opacity=".2" />
    <path d="M-70-120q18-6 30 4t24 0M-96-40q24-10 40 2" stroke="#a5653f" strokeWidth="3" fill="none" opacity=".35" />
    <rect x="-100" y="-12" width="200" height="12" fill="#4a5d62" />
    <rect x="-100" y="-12" width="200" height="1.800" fill="#c9d2ac" />
    <rect x="-9" y="-20" width="18" height="12" rx="2" fill="#d9a145" />
    <path d="M-5-20v-5q0-5 5-5t5 5v5" stroke="#5a4a50" strokeWidth="2.500" fill="none" />
    <circle cy="-14" r="1.800" fill="#5c3220" />
  </g>
);

const House = ({ open, night }: { open: boolean; night: boolean }) => (
  <g>
    <rect x="-900" y="-1000" width="1800" height="1000" fill={PLASTER} />
    <LightPool cx={-10} cy={-230} rx={260} ry={230} color="#ffdf9a" strength={0.55} />
    {/* Neighbouring houses */}
    <rect x="-900" y="-1000" width="740" height="1000" fill="#5f8a80" />
    <rect x="-164" y="-1000" width="5" height="1000" fill="#3d5a5a" />
    <rect x="176" y="-1000" width="724" height="1000" fill="#b8694c" />
    <rect x="172" y="-1000" width="5" height="1000" fill="#6b3b38" />
    {/* Left: folding wooden door */}
    <rect x="-300" y="-240" width="116" height="240" fill="#3f3a3a" />
    {[-294, -266, -238, -210].map((x) => (
      <g key={x}>
        <rect x={x} y="-234" width="26" height="234" fill="#8c5434" />
        <rect x={x + 18} y="-234" width="8" height="234" fill="#6b3b2f" />
        <rect x={x + 4} y="-222" width="14" height="78" fill="#6b3b2f" />
        <rect x={x + 4} y="-130" width="14" height="104" fill="#a86a40" />
        <rect x={x} y="-234" width="1.200" height="234" fill="#e0a468" />
      </g>
    ))}
    <rect x="-312" y="-256" width="140" height="14" fill="#e6cf9f" />
    {/* Right: barred window */}
    <rect x="204" y="-240" width="110" height="112" fill="#f0dcb0" />
    <rect x="212" y="-232" width="94" height="96" fill={night ? "#f3b75e" : "#6d5a58"} />
    <path d="M212-232h30q4 50-8 96h-22z" fill="#d9705a" opacity=".6" />
    <path d={range(224, 304, 14).map((x) => `M${x}-232v96`).join("") + "M212-184h94"} stroke="#3f5a58" strokeWidth="3" fill="none" />
    <rect x="198" y="-128" width="122" height="8" fill="#f7e6bd" />
    {[218, 254, 292].map((x, i) => (
      <g key={x} transform={`translate(${x} -128)`}>
        <Plant s={0.42} pot={["#d9964a", "#a5563c", "#5a8a86"][i]} />
      </g>
    ))}
    {/* Plaster scars and tiled base */}
    {[-148, 132, 150, 236, -236].map((x, i) => (
      <path key={x} d={`M${x} ${-110 - i * 34}q14-14 30-3 7 14-8 22-24 5-22-19z`} fill="#9a5a40" opacity=".45" />
    ))}
    <rect x="-900" y="-52" width="1800" height="52" fill="#8a5548" />
    <rect x="-900" y="-54" width="1800" height="3" fill="#e6b683" />
    {range(-880, 880, 32).map((x) => (
      <rect key={x} x={x} y="-50" width="1.500" height="50" fill="#5f3638" />
    ))}
    {/* The stall */}
    <rect x="-112" y="-262" width="224" height="262" fill="#6b3b34" />
    <rect x="-112" y="-262" width="3" height="262" fill="#e0a468" />
    {open ? <Interior /> : <Shutter />}
    <rect x="-118" y="-262" width="236" height="13" fill="#4d6266" />
    <rect x="-118" y="-262" width="236" height="2.500" fill="#b9ccb0" />
    <ShadowFall x={-900} y={-900} width={1800} height={820} strength={0.85} />
    {night && <rect x="-900" y="-1000" width="1800" height="1000" fill="#35204f" opacity=".3" />}
    {night && <LightPool cx={-30} cy={-250} rx={230} ry={230} color="#ffb95e" strength={0.72} />}
    {/* Sign */}
    <rect x="-90" y="-352" width="184" height="50" fill="#1f1023" opacity=".35" />
    <rect x="-94" y="-358" width="184" height="50" fill="#8c2f3a" />
    <rect x="-94" y="-358" width="184" height="2.500" fill="#f6cf74" />
    <rect x="-89" y="-352" width="174" height="38" fill="none" stroke="#f0c870" strokeWidth="1.600" />
    <text x="-2" y="-325" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="23" letterSpacing="0.500" fill="#ffe9b8">
      QUÁN NƯỚC
    </text>
    {/* Striped canvas */}
    <path d="M-120-300h240l16 40h-272z" fill="#e8d2a0" />
    {range(0, 6, 1).map((i) => (
      <path key={i} d={`M${-120 + i * 40}-300h20l${1.4 * 2} 40h-22.700z`} transform={`translate(${(i - 2.5) * 2.6} 0)`} fill="#4d7f7a" />
    ))}
    <path d="M-136-260h272v5h-272z" fill="#fff0c9" />
    {range(-136, 136, 17).map((x, i) => (
      <path key={x} d={`M${x}-255h17q-1 13-8.500 13t-8.500-13z`} fill={i % 2 ? "#e8d2a0" : "#4d7f7a"} />
    ))}
    {/* Wall lamp, meter and cables */}
    <path d="M136-300h-0v-14h16" stroke="#3b2f3d" strokeWidth="3" fill="none" />
    <path d="M142-300q2-14 12-14t12 14z" fill="#3f5a58" />
    <circle cx="154" cy="-298" r="6" fill={night ? "#fff3cd" : "#e6cf9f"} />
    {night && <LightPool cx={154} cy={-290} rx={80} ry={80} color="#ffd080" strength={0.8} />}
    <rect x="-156" y="-226" width="26" height="36" fill="#d8c8a6" />
    <rect x="-137" y="-226" width="7" height="36" fill="#a58a80" />
    <circle cx="-145" cy="-212" r="6" fill="#5a4a50" />
    <path d="M-143-226v-150M-900-392q400 60 757 14t1043 10M-900-408q500 50 900 20t900 0M-900-380q300 50 700 26t1100-6" stroke="#33222b" strokeWidth="2" fill="none" />
    <g>
      <path d="M-320-470h560v14h-560z" fill="#a5563c" />
      {range(-320, 240, 20).map((x) => (
        <path key={x} d={`M${x}-456q10 14 20 0z`} fill={x % 40 ? "#8a4434" : "#b8684a"} />
      ))}
    </g>
  </g>
);

/** Vietnamese alley with the tea stall. The left-behind stool never moves. */
export const alley = (state: "open" | "closed", when: "day" | "night") => {
  const open = state === "open";
  const night = when === "night";
  const Backdrop = (p: Projector, f: number) => (
    <>
      <g transform={p.plane(WALL)}>
        <House open={open} night={night} />
      </g>
      <PerspectiveFloor
        p={p}
        back={WALL}
        base={night ? "#86605f" : "#a8806a"}
        dark={night ? "#785358" : "#98705f"}
        line="#5f3f45"
        size={0.62}
        lightX={0}
      />
      <g transform={`${p.plane(-1.15)} translate(-138 0)`}>
        <Plant s={1.25} />
      </g>
      <g transform={`${p.plane(-1.15)} translate(146 0)`}>
        <Plant s={1} pot="#4d7f7a" />
      </g>
      <g transform={`${p.plane(-0.75)} translate(5 0)`}>
        <Stool color="#c94f42" />
      </g>
      {open && (
        <g transform={`${p.plane(-0.75)} translate(116 0)`}>
          <Stool color="#4a7fa0" />
        </g>
      )}
      {/* Low wooden table */}
      <g transform={`${p.plane(-0.75)} translate(62 0)`}>
        <ContactShadow rx={44} />
        {[-33, 27].map((x) => (
          <g key={x}>
            <rect x={x} y="-60" width="6" height="60" fill="#8a5034" />
            <rect x={x + 4} y="-60" width="2" height="60" fill="#5c3230" />
          </g>
        ))}
        <rect x="-33" y="-24" width="66" height="4" fill="#6b3b2f" />
      </g>
      <Slab p={p} x0={0.24} x1={1} h={0.64} zb={-0.98} zf={-0.58} top="#b5764a" glow="#d99a5c" edge="#8a5034" lip="#ffd99a" thick={6} grain="#8a5034" />
      <At p={p} x={0.52} h={0.64} z={-0.78} s={1.25}>
        {(t) => (
          <>
            {open && <Steam frame={f} w={5} h={24} y={-20} />}
            <Teapot t={t} />
          </>
        )}
      </At>
      {(open ? [0.36, 0.72, 0.84] : [0.76]).map((x, i) => (
        <At key={x} p={p} x={x} h={0.64} z={-0.68 - (i % 2) * 0.12} s={1.1}>
          {(t) => <Glass t={t} tea={open ? "#d0923a" : "#a87848"} />}
        </At>
      ))}
    </>
  );
  return Backdrop;
};
