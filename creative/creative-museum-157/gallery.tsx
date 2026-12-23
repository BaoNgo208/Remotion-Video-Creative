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
import { Gilt, MonaLisa, Ropes } from "./props";

const WALL = -1.4;
const TEAL = "#557f78";
const STONE = "#d5c19b";

/** Height of the portrait's centre and its opening, in centimetres. */
export const ART_Y = -230;

export type GalleryState = {
  /** What hangs in the niche. */
  art: "mona" | "empty";
  mood: "morning" | "day" | "lamp" | "dusk";
  ropes?: boolean;
  /** Offset of the portrait while it is being lifted, cm and degrees. */
  lift?: (f: number) => readonly [number, number, number];
  /** Opacity of the empty frame of sunlight beside the portrait. */
  sunFrame?: (f: number) => number;
};

const MOODS = {
  morning: { pool: "#ffe3a6", poolK: 0.5, dim: 0.2, tint: "#2c2448", fall: 0.8 },
  day: { pool: "#ffdc9c", poolK: 0.58, dim: 0, tint: "#2a1530", fall: 0.68 },
  lamp: { pool: "#ffbf6a", poolK: 0.66, dim: 0.16, tint: "#4a2030", fall: 0.85 },
  dusk: { pool: "#ffab62", poolK: 0.55, dim: 0.22, tint: "#55243a", fall: 0.82 },
} as const;

const Damask = () => (
  <pattern id="g-damask" width="44" height="58" patternUnits="userSpaceOnUse">
    <g fill={shade(TEAL, 0.17)}>
      <path d="M22 5q8 9 0 20-8-11 0-20zM22 27q11-7 15 1-3 8-15 2-12 6-15-2 4-8 15-1z" />
      <path d="M21 31h2v10h-2z" />
      <path d="M0 34q8 9 0 20-8-11 0-20zM44 34q8 9 0 20-8-11 0-20z" />
      <path d="M0 0q9-5 12 2-3 6-12 0zM44 0q-9-5-12 2 3 6 12 0z" />
    </g>
    <path d="M22 8q4 7 0 14M0 37q4 7 0 14" stroke={light(TEAL, 0.14)} strokeWidth=".9" fill="none" />
  </pattern>
);

const Pilaster = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="19" y="-396" width="9" height="396" fill="#1f1023" opacity=".28" />
    <rect x="-20" y="-372" width="40" height="372" fill={STONE} />
    <rect x="10" y="-372" width="10" height="372" fill={shade(STONE, 0.3)} />
    {[-13, -6, 1].map((v) => (
      <g key={v}>
        <rect x={v} y="-352" width="3.500" height="228" fill={shade(STONE, 0.34)} />
        <rect x={v + 3.5} y="-352" width="1" height="228" fill={light(STONE, 0.5)} />
      </g>
    ))}
    <rect x="-20" y="-372" width="1.500" height="372" fill="#fff0cc" />
    <path d="M-28-396h56l-5 14h-46z" fill={light(STONE, 0.3)} />
    <path d="M8-396h20l-5 14H8z" fill={shade(STONE, 0.22)} />
    <path d="M-24-382q-10 0-9 9t9 6 4-8M24-382q10 0 9 9t-9 6-4-8" fill="none" stroke={shade(STONE, 0.12)} strokeWidth="4" />
    <rect x="-23" y="-372" width="46" height="5" fill={light(STONE, 0.35)} />
    <rect x="-25" y="-112" width="50" height="112" fill={light(STONE, 0.1)} />
    <rect x="13" y="-112" width="12" height="112" fill={shade(STONE, 0.28)} />
    <rect x="-18" y="-98" width="28" height="70" fill="none" stroke={shade(STONE, 0.3)} strokeWidth="1.500" />
    <rect x="-28" y="-116" width="56" height="7" fill={light(STONE, 0.42)} />
    <rect x="-28" y="-16" width="56" height="16" fill={shade(STONE, 0.18)} />
  </g>
);

const Lamp = ({ y, w = 46 }: { y: number; w?: number }) => (
  <g>
    <path d={`M0 ${y + 12}v-9`} stroke="#8c5a24" strokeWidth="2.500" />
    <rect x={-w / 2} y={y - 3} width={w} height="6" rx="1.500" fill="#d9a145" />
    <rect x={-w / 2} y={y - 3} width={w} height="1.600" fill="#fff0c4" />
    <rect x={-w / 2 + 2} y={y + 2.4} width={w - 4} height="2" fill="#fff6d8" />
  </g>
);

const Hills = () => (
  <g>
    <rect x="-46" y="-34" width="92" height="68" fill="#e7b979" />
    <rect x="-46" y="-34" width="92" height="26" fill="#d99a6c" />
    <circle cx="18" cy="-12" r="9" fill="#ffe7ad" />
    <path d="M-46-2q18-20 36-8t30-4 26 2v26h-92z" fill="#7d8f82" />
    <path d="M-46 8q24-14 48-4t44-6v36h-92z" fill="#8f9250" />
    <path d="M-46 18q30-12 56 0t36-4v20h-92z" fill="#5f7646" />
    <path d="M-40 24q20-7 38 0M-10 14q20-4 34 2M4 28q16-5 34 0" stroke="#d9cf7c" strokeWidth="1.600" fill="none" />
    <path d="M-24 2l9-8 9 8v9h-18z" fill="#e8cfa0" />
    <path d="M-27 3l12-11 12 11z" fill="#9c4334" />
    <path d="M28-4q3-16 6 0l1 16h-8zM36 0q3-13 5 0l1 13h-7z" fill="#3e5a44" />
  </g>
);
const Still = () => (
  <g>
    <rect x="-34" y="-42" width="68" height="84" fill="#4b3444" />
    <path d="M-34-42h30L-34 6z" fill="#6b4a52" />
    <rect x="-34" y="18" width="68" height="24" fill="#a5663d" />
    <path d="M-34 18h68v2h-68z" fill="#e2a868" />
    <path d="M-12 22h52" stroke="#7a4430" strokeWidth="3" opacity=".5" />
    <path d="M-18-8q0-10 6-12v-6h10v6q6 2 6 12v30h-22z" fill="#5a8a86" />
    <path d="M-2-8v30h6V-8q0-6-3-10z" fill="#3b6068" />
    <path d="M-15-6v22" stroke="#b9dccb" strokeWidth="1.600" />
    <path d="M-7-26q-10-8-14-4M-6-26q0-10 6-12M-5-26q8-6 14-2" stroke="#6f8a4c" strokeWidth="1.800" fill="none" />
    <circle cx="-21" cy="-30" r="5" fill="#e9a08a" />
    <circle cx="1" cy="-36" r="5.500" fill="#f0c9a0" />
    <circle cx="10" cy="-28" r="5" fill="#d9695a" />
    {[
      [12, 18, 7],
      [23, 20, 6.5],
      [17, 25, 7],
    ].map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#e08f3f" />
        <path d={`M${x} ${y - r}a${r} ${r} 0 0 1 0 ${r * 2}q5-7 0-${r * 2}z`} fill="#a85a30" />
        <circle cx={x - 2.4} cy={y - 2.6} r="1.500" fill="#ffe0a0" />
      </g>
    ))}
  </g>
);
const Ship = () => (
  <g>
    <rect x="-62" y="-42" width="124" height="84" fill="#7fa59c" />
    <path d="M-62-10h124v-14q-40-12-66-4t-58-6z" fill="#f0c88c" />
    <path d="M-62 4h124v38h-124z" fill="#3f6d74" />
    <path d="M-50 12h24M-20 18h34M20 10h30M-40 26h30M6 30h40M-56 34h20" stroke="#a9cbb8" strokeWidth="1.700" />
    <path d="M-24 6h50l-8 13h-34z" fill="#6b352d" />
    <path d="M-24 6h50l-1.500 2.500h-47z" fill="#d08a55" />
    <path d="M-10 6v-42M10 6v-36" stroke="#4b2f2c" strokeWidth="1.800" />
    <path d="M-8-34q18 6 14 32h-14zM12-28q14 6 11 27h-11z" fill="#f4e3ba" />
    <path d="M0-30q8 8 6 28h-5q3-14-1-28z" fill="#cfae80" />
    <path d="M-12-32q-10 12-14 32h14z" fill="#d9a878" />
  </g>
);

const Bust = () => (
  <g>
    <ContactShadow rx={32} />
    <rect x="-24" y="-8" width="48" height="8" fill="#b8a184" />
    <rect x="-20" y="-104" width="40" height="96" fill="#dccbaa" />
    <rect x="8" y="-104" width="12" height="96" fill="#a48b80" />
    <rect x="-20" y="-104" width="1.600" height="96" fill="#fff2d2" />
    <rect x="-25" y="-111" width="50" height="8" fill="#eddcb9" />
    <path d="M-9-111h18l-3-10h-12z" fill="#bda68a" />
    <path d="M-20-122q3-15 14-18l1-9h10l1 9q12 3 14 18-20 9-40 0z" fill="#e6d8ba" />
    <path d="M5-149l1 9q12 3 14 18-7 3-13 4 3-15-3-31z" fill="#ab938a" />
    <path d="M-11-163q0-14 12-14t11 14-9 17q-6 1-9-4l-2-5-4-1z" fill="#ecdfc3" />
    <path d="M3-177q10 1 9 14t-9 17q4-15 0-31z" fill="#b39b90" />
    <path d="M-12-166q-2-14 12-14 14 0 13 15-4-8-12-8t-13 7z" fill="#cbb698" />
  </g>
);

const Door = () => (
  <g transform="translate(-352 0)">
    <rect x="-78" y="-318" width="156" height="318" fill={STONE} />
    <rect x="-78" y="-318" width="2" height="318" fill="#fff0cc" />
    <rect x="-86" y="-334" width="172" height="17" fill={light(STONE, 0.3)} />
    <rect x="-86" y="-334" width="172" height="3" fill="#fff6dc" />
    <rect x="-60" y="-300" width="120" height="300" fill="#8a5844" />
    <LightPool cx={0} cy={-170} rx={74} ry={150} color="#ffe2a0" strength={0.9} />
    <rect x="-22" y="-232" width="44" height="232" fill="#f6d391" opacity=".75" />
    <path d="M-22-116h44M0-232V0" stroke="#a8764c" strokeWidth="3" />
    <path d="M-60 0l38-24h44L60 0z" fill="#e2b276" />
    <rect x="44" y="-300" width="16" height="300" fill="#4a2838" opacity=".5" />
  </g>
);

/** Bare hooks and the pale rectangle that the frame protected from light. */
const EmptyPlace = () => (
  <g transform={`translate(0 ${ART_Y})`}>
    <rect x="-45" y="-59" width="90" height="118" fill="#1f1023" opacity=".25" />
    <rect x="-43" y="-57" width="86" height="114" fill="#b9c79f" />
    <rect x="-43" y="-57" width="86" height="114" fill="url(#g-damask)" opacity=".3" />
    <LightPool cx={-6} cy={-8} rx={62} ry={74} color="#fff0be" strength={0.7} />
    <path d="M-43-57h86v1.500h-84.500V57h-1.500z" fill="#fff3cf" opacity=".85" />
    <path d="M-34 57l22-114h20L-14 57z" fill="#fff6d8" opacity=".22" />
    {[
      [-25, -38],
      [25, -38],
      [-25, 24],
      [25, 24],
    ].map(([x, y]) => (
      <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
        <path d="M2-3l7 17-4 1z" fill="#2a1530" opacity=".35" />
        <rect x="-4" y="-7" width="8" height="9" rx="1.500" fill="#6b4425" />
        <rect x="-4" y="-7" width="8" height="1.500" fill="#e9b95a" />
        <circle cy="-3" r="1.200" fill="#f6cf74" />
        <path d="M0 0v7q0 5 5 5 4 0 4-5" stroke="#3b2433" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M-.6 0v7q0 5 5 5" stroke="#d9a145" strokeWidth="1.100" fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

const Plaque = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="1" y="1.500" width="17" height="11" fill="#1f1023" opacity=".35" />
    <rect width="17" height="11" fill="#f0e2c0" />
    <path d="M3 3.500h11M3 6h8M3 8.500h9" stroke="#8a6d60" strokeWidth=".9" />
  </g>
);

const Wall: React.FC<{ s: GalleryState; f: number }> = ({ s, f }) => {
  const m = MOODS[s.mood];
  const [lx, ly, rot] = s.lift ? s.lift(f) : [0, 0, 0];
  const sun = s.sunFrame ? s.sunFrame(f) : 0;
  return (
    <g>
      <defs>
        <Damask />
      </defs>
      <rect x="-900" y="-1000" width="1800" height="1000" fill={TEAL} />
      <rect x="-900" y="-400" width="1800" height="290" fill="url(#g-damask)" />
      <rect x="-900" y="-1000" width="1800" height="1000" fill={m.tint} opacity={m.dim} />
      <LightPool cx={0} cy={-225} rx={190} ry={190} color={m.pool} strength={m.poolK} />
      <LightPool cx={-196} cy={-240} rx={90} ry={110} color={m.pool} strength={m.poolK * 0.55} />
      <LightPool cx={208} cy={-240} rx={110} ry={110} color={m.pool} strength={m.poolK * 0.55} />
      <Door />

      {/* Wainscot */}
      <rect x="-262" y="-112" width="1162" height="112" fill={STONE} />
      <rect x="-900" y="-112" width="462" height="112" fill={STONE} />
      <rect x="-262" y="-118" width="1162" height="8" fill={light(STONE, 0.45)} />
      <rect x="-262" y="-110" width="1162" height="3" fill={shade(STONE, 0.36)} />
      {[...range(-250, -140, 54), ...range(-88, 280, 60), ...range(312, 700, 60)].map((x) => (
        <g key={x}>
          <rect x={x} y="-96" width="48" height="66" fill={shade(STONE, 0.12)} />
          <path d={`M${x} -30v-66h48v2h-46v64z`} fill={shade(STONE, 0.42)} />
          <path d={`M${x + 48} -96v66h-48v-2h46v-64z`} fill={light(STONE, 0.6)} />
          <rect x={x + 7} y="-88" width="34" height="50" fill={light(STONE, 0.12)} />
        </g>
      ))}
      <rect x="-262" y="-18" width="1162" height="18" fill={shade(STONE, 0.26)} />
      <rect x="-262" y="-19" width="1162" height="2" fill={light(STONE, 0.4)} />
      <LightPool cx={0} cy={-60} rx={210} ry={90} color={m.pool} strength={0.3} />

      {/* Neighbours */}
      <g transform="translate(-196 -238)">
        <Gilt w={92} h={68} b={9}>
          <Hills />
        </Gilt>
        <Lamp y={-56} w={40} />
      </g>
      <g transform="translate(204 -236)">
        <Gilt w={68} h={84} b={10}>
          <Still />
        </Gilt>
        <Lamp y={-66} w={36} />
      </g>
      <Plaque x={-162} y={-182} />
      <Plaque x={252} y={-178} />
      <g transform="translate(400 -240)">
        <Gilt w={124} h={84} b={10}>
          <Ship />
        </Gilt>
        <Lamp y={-66} w={52} />
      </g>

      {/* The niche */}
      <EmptyPlace />
      {s.art === "mona" && (
        <g transform={`translate(${lx} ${ART_Y + ly}) rotate(${rot})`}>
          <Gilt w={62} h={90}>
            <MonaLisa />
          </Gilt>
          <path d="M-31-45h30l-26 60h-4z" fill="#fff0c4" opacity=".1" />
        </g>
      )}
      <Lamp y={-306} w={58} />
      <path d="M-29-302h58l46 134h-150z" fill="#ffe9b0" opacity=".13" />
      <Plaque x={56} y={-182} />

      {sun > 0 && (
        <g opacity={sun}>
          <LightPool cx={98} cy={-228} rx={66} ry={90} color="#ffcf80" strength={0.6} />
          <filter id="g-soft" x="-.2" y="-.2" width="1.4" height="1.4">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
          <g filter="url(#g-soft)">
            <path d="M66-289l64 5v118l-64-5z" fill="#ffc873" opacity=".5" />
            <path d="M70-283l56 4.500v107l-56-4.500z" fill="#ffe3a0" opacity=".62" />
          </g>
          <path d="M70-283l56 4.500v107l-56-4.500z" fill="url(#g-damask)" opacity=".28" />
          <path d="M70-250l56-24v46l-56 32z" fill="#fff3cc" opacity=".3" />
        </g>
      )}

      <Pilaster x={-112} />
      <Pilaster x={292} />
      <Pilaster x={500} />

      {/* Entablature and ceiling cove */}
      <rect x="-900" y="-1000" width="1800" height="548" fill="#4a3548" />
      {range(-880, 880, 110).map((x) => (
        <g key={x}>
          <rect x={x} y="-566" width="92" height="96" fill="#5f4452" />
          <rect x={x} y="-566" width="92" height="3" fill="#a57c62" />
          <rect x={x + 12} y="-554" width="68" height="72" fill="#3d2b42" />
        </g>
      ))}
      <rect x="-900" y="-456" width="1800" height="60" fill={shade(STONE, 0.08)} />
      <rect x="-900" y="-456" width="1800" height="9" fill={light(STONE, 0.45)} />
      <rect x="-900" y="-447" width="1800" height="4" fill={shade(STONE, 0.4)} />
      {range(-900, 900, 14).map((x) => (
        <rect key={x} x={x} y="-436" width="8" height="13" fill={shade(STONE, 0.38)} />
      ))}
      <rect x="-900" y="-418" width="1800" height="5" fill={light(STONE, 0.38)} />
      <rect x="-900" y="-396" width="1800" height="10" fill="#1f1023" opacity=".3" />
      <ShadowFall x={-900} y={-760} width={1800} height={650} strength={m.fall} />
    </g>
  );
};

/** Backdrop of the gallery in one of its states. */
export const gallery = (s: GalleryState) => {
  const Backdrop = (p: Projector, f: number) => (
    <>
      <g transform={p.plane(WALL)}>
        <Wall s={s} f={f} />
      </g>
      <PerspectiveFloor
        p={p}
        back={WALL}
        base="#b98a68"
        dark="#8d5f52"
        line="#5b3338"
        size={0.5}
        lightX={0}
      />
      <g transform={`${p.plane(-1.05)} translate(-112 0)`}>
        <Bust />
      </g>
      {s.ropes && (
        <g transform={p.plane(-0.9)}>
          <Ropes xs={[-66, 0, 66, 132, 198, 264]} />
        </g>
      )}
    </>
  );
  return Backdrop;
};
