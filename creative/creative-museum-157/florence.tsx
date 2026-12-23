import React from "react";
import type { Projector } from "../../src/characters/human";
import {
  ContactShadow,
  light,
  LightPool,
  PerspectiveFloor,
  range,
  shade,
  ShadowFall,
} from "../../src/style/museum";
import { Gilt, MonaLisa } from "./props";

const WALL = -1.4;
const OCHRE = "#b9723f";

/** Arched window over Florence at dusk. */
const Window = () => (
  <g>
    <path d="M-66-130v-130q0-70 66-70t66 70v130z" fill="#e3c08c" />
    <path d="M50-130v-130q0-54-40-68 56 4 56 68v130z" fill="#a5714f" />
    <clipPath id="fl-win">
      <path d="M-52-138v-122q0-56 52-56t52 56v122z" />
    </clipPath>
    <g clipPath="url(#fl-win)">
      <rect x="-60" y="-330" width="120" height="200" fill="#e9a06c" />
      <rect x="-60" y="-330" width="120" height="70" fill="#8f6f80" />
      <LightPool cx={-20} cy={-196} rx={80} ry={60} color="#ffe7ad" strength={1} />
      <path d="M-60-190q30-24 60-10t60-10v90H-60z" fill="#8d6a74" />
      <path d="M-14-180q-2-40 20-46 22 6 20 46z" fill="#b5533c" />
      <path d="M8-226q20 8 18 46H14q2-30-6-46z" fill="#84393a" />
      <path d="M6-226v46M-6-216q-4 14-4 36M18-216q4 14 4 36" stroke="#f0c08c" strokeWidth="1.400" fill="none" />
      <path d="M3-226h6v-9H3zM5-235h2v-7H5z" fill="#f0d8a8" />
      <rect x="-18" y="-182" width="48" height="46" fill="#d8a474" />
      <rect x="18" y="-182" width="12" height="46" fill="#a06a58" />
      <path d="M-42-228h12v92h-12zM-44-232h16v5h-16z" fill="#e0b080" />
      <path d="M-34-228h4v92h-4z" fill="#a06a58" />
      <path d="M-60-160h16v-8l9 8h12v30h-37zM30-158l12-9 12 9v28H30z" fill="#a5563c" />
      <path d="M-60-150h120v20H-60z" fill="#7c4440" />
    </g>
    <path d="M0-316v178M-52-250H52M-52-196H52" stroke="#6b3f34" strokeWidth="4.500" />
    <rect x="-74" y="-138" width="148" height="10" fill="#f0d6a0" />
    <rect x="-74" y="-129" width="148" height="4" fill="#7c4a38" />
  </g>
);

const Vase = ({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5-34h10l-2 7q10 5 9 14T5 0H-5q-7-4-7-13t9-14z" fill={c} />
    <path d="M1-34h4l-2 7q10 5 9 14T5 0H0q6-6 6-14t-5-13z" fill={shade(c, 0.36)} />
    <path d="M-9-14q0-6 5-9" stroke={light(c, 0.6)} strokeWidth="1.600" fill="none" />
    <path d="M-12-13h24" stroke="#f0d6a0" strokeWidth="1.500" opacity=".7" />
  </g>
);

const Room = () => (
  <g>
    <rect x="-900" y="-1000" width="1800" height="1000" fill={OCHRE} />
    {range(-400, 400, 26).map((x) => (
      <path key={x} d={`M${x}-400v288`} stroke={shade(OCHRE, 0.16)} strokeWidth="5" opacity=".6" />
    ))}
    {range(-387, 400, 52).map((x, i) => (
      <path key={x} d={range(-380, -120, 52).map((y) => `M${x} ${y + (i % 2) * 26}q7 8 0 17-7-9 0-17z`).join("")} fill={light(OCHRE, 0.24)} opacity=".6" />
    ))}
    <LightPool cx={0} cy={-190} rx={210} ry={190} strength={0.62} />
    <g transform="translate(-96 0)">
      <Window />
      <path d="M-110-346h46q-2 70-20 110 8 40 4 100h-30zM110-346H64q2 70 20 110-8 40-4 100h30z" fill="#7c2f3f" />
      <path d="M-100-344v206M-84-344q-2 60-12 104v100M100-344v206M84-344q2 60 12 104v100" stroke="#b5574f" strokeWidth="3" fill="none" />
      <rect x="-114" y="-352" width="228" height="7" rx="3" fill="#d9a145" />
    </g>
    {/* Shelves of antiques */}
    {[-262, -206, -150].map((y, r) => (
      <g key={y}>
        <rect x="52" y={y} width="150" height="7" fill="#6b3b2f" />
        <rect x="52" y={y} width="150" height="1.800" fill="#e0a468" />
        <rect x="56" y={y + 7} width="146" height="5" fill="#1f1023" opacity=".25" />
        <Vase x={72} y={y} c={["#4d7f7a", "#b5473f", "#d9b06a"][r]} />
        <Vase x={132} y={y} c={["#d9964a", "#5a6a8a", "#7c4a5a"][r]} s={0.8} />
        {range(92, 116, 8).map((x, i) => (
          <rect key={x} x={x} y={y - 26 - i * 3} width="7" height={26 + i * 3} fill={["#7c2f3f", "#d9b06a", "#4d6f6a"][i]} />
        ))}
        <g transform={`translate(172 ${y - 18})`}>
          <Gilt w={20} h={24} b={4}>
            <rect x="-10" y="-12" width="20" height="24" fill="#5f7f78" />
            <circle cy={-2} r="5" fill="#eec28b" />
            <path d="M-8 12q1-9 8-9t8 9z" fill="#7c2f3f" />
          </Gilt>
        </g>
      </g>
    ))}
    <rect x="-900" y="-108" width="1800" height="108" fill="#7a4636" />
    <rect x="-900" y="-112" width="1800" height="6" fill="#e0a468" />
    {range(-590, 590, 52).map((x) => (
      <g key={x}>
        <rect x={x} y="-94" width="42" height="72" fill="#643632" />
        <rect x={x + 3} y="-91" width="39" height="69" fill="#8f5640" />
      </g>
    ))}
    <rect x="-900" y="-420" width="1800" height="18" fill="#7a4636" />
    {range(-600, 600, 90).map((x) => (
      <rect key={x} x={x} y="-1000" width="30" height="580" fill="#5a3438" />
    ))}
    <ShadowFall x={-900} y={-760} width={1800} height={680} strength={0.9} />
  </g>
);

const Easel = () => (
  <g>
    <ContactShadow rx={42} />
    <path d="M-4-206h8L10 0H2zM-10-176h7L-32 0h-8zM4-176h7L40 0h-8z" fill="#7a4a30" />
    <path d="M1-206h3L10 0H7zM8-176h3L40 0h-3z" fill="#4e2c2c" />
    <g transform="translate(0 -138)">
      <rect x="-31" y="-46" width="69" height="96" fill="#1f1023" opacity=".35" />
      <rect x="-34" y="-48" width="68" height="96" fill="#7c4c2c" />
      <rect x="-34" y="-48" width="68" height="1.600" fill="#e9b878" />
      <MonaLisa />
    </g>
    <rect x="-42" y="-91" width="84" height="7" fill="#a5683e" />
    <rect x="-42" y="-91" width="84" height="1.800" fill="#f0bd7c" />
    {/* The cloth it travelled in */}
    <path d="M-42-90q-7 14-3 30l13 5q5-16 4-35z" fill="#ead9b8" />
    <path d="M-33-90q-4 16-3 33l4 2q5-16 4-35z" fill="#b89c8a" />
  </g>
);

export const florence = (p: Projector) => (
  <>
    <g transform={p.plane(WALL)}>
      <Room />
    </g>
    <PerspectiveFloor p={p} back={WALL} base="#9c6248" dark="#7e4a40" line="#4e2c33" pattern="planks" lightX={0} />
    <g transform={`${p.plane(-0.75)} translate(4 0)`}>
      <Easel />
    </g>
  </>
);
