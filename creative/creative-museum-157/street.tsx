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
import { Newspaper } from "./props";

const WALL = -1.9;
const LIME = "#cfa274";
const GREEN = "#3f6a5c";

const Balcony = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="-52" y="-560" width="104" height="178" fill={light(LIME, 0.35)} />
    <rect x="42" y="-560" width="10" height="178" fill={shade(LIME, 0.26)} />
    <rect x="-40" y="-548" width="80" height="166" fill="#5b3a40" />
    <rect x="-36" y="-544" width="72" height="162" fill="#e9b266" />
    <path d="M-36-544h26q4 80-10 162h-16zM36-544H10q-4 80 10 162h16z" fill="#f3d9a4" />
    <path d="M0-544v162M-36-480h72" stroke="#6f4a44" strokeWidth="5" />
    <rect x="-74" y="-548" width="32" height="160" fill="#6f8a80" />
    <rect x="42" y="-548" width="32" height="160" fill="#577069" />
    {range(-540, -392, 10).map((y) => (
      <path key={y} d={`M-71 ${y}h26M45 ${y}h26`} stroke="#3d5552" strokeWidth="2.500" />
    ))}
    <rect x="-84" y="-384" width="168" height="10" fill={light(LIME, 0.45)} />
    <rect x="-84" y="-376" width="168" height="5" fill={shade(LIME, 0.36)} />
    <path d="M-66-374h14l-3 20h-8zM52-374h14l-3 20h-8z" fill={shade(LIME, 0.18)} />
    <path
      d={`M-82-432h164M-82-388h164${range(-78, 82, 13).map((v) => `M${v}-432v44M${v}-410q6.500-12 13 0-6.500 12-13 0`).join("")}`}
      stroke="#33283a"
      strokeWidth="2.200"
      fill="none"
    />
  </g>
);

const Shop = ({ x, w, color, night }: { x: number; w: number; color: string; night: boolean }) => (
  <g transform={`translate(${x} 0)`}>
    <rect width={w} height="330" y="-330" fill={color} />
    <rect x={w - 12} width="12" height="330" y="-330" fill={shade(color, 0.4)} />
    <rect y="-330" width={w} height="4" fill={light(color, 0.5)} />
    <rect x="12" y="-314" width={w - 24} height="34" fill={shade(color, 0.28)} />
    <rect x="12" y="-314" width={w - 24} height="1.600" fill="#e9b95a" />
    <rect x="12" y="-282" width={w - 24} height="1.600" fill="#e9b95a" />
    <rect x="14" y="-268" width={w - 28} height="190" fill="#4b2f38" />
    <rect x="19" y="-263" width={w - 38} height="180" fill={night ? "#f2b45c" : "#c48f5e"} />
    <LightPool cx={w / 2} cy={-205} rx={w * 0.5} ry={90} color="#ffe2a0" strength={night ? 0.85 : 0.4} />
    <path d={`M19-140h${w - 38}M19-200h${w - 38}`} stroke="#6f4636" strokeWidth="5" />
    {range(26, w - 34, 13).map((v, i) => (
      <g key={v}>
        <rect x={v} y={-203 - 22 - (i % 3) * 6} width="9" height={22 + (i % 3) * 6} fill={["#8c3b3a", "#4d6f6a", "#d9b06a", "#5a4260"][i % 4]} />
        <rect x={v} y={-143 - 20 - ((i + 1) % 3) * 7} width="9" height={20 + ((i + 1) % 3) * 7} fill={["#d9b06a", "#5a4260", "#a5603c", "#4d6f6a"][i % 4]} />
      </g>
    ))}
    <path d={`M${w / 2}-268v190`} stroke={shade(color, 0.2)} strokeWidth="6" />
    <path d={`M30-263h26l-60 180h-0z`} fill="#fff0c4" opacity=".14" />
    <rect x="14" y="-66" width={w / 2 - 20} height="50" fill={shade(color, 0.22)} />
    <rect x={w / 2 + 6} y="-66" width={w / 2 - 20} height="50" fill={shade(color, 0.22)} />
    <path d={`M14-66h${w / 2 - 20}M${w / 2 + 6}-66h${w / 2 - 20}`} stroke={light(color, 0.4)} strokeWidth="1.500" />
  </g>
);

const Facade = ({ night }: { night: boolean }) => (
  <g>
    <rect x="-1000" y="-1200" width="2000" height="1200" fill={LIME} />
    {range(-1180, -330, 34).map((y, r) => (
      <g key={y}>
        <rect x="-1000" y={y} width="2000" height="1.600" fill={shade(LIME, 0.24)} opacity=".7" />
        <rect x="-1000" y={y + 1.6} width="2000" height="1" fill={light(LIME, 0.5)} opacity=".6" />
        {range(-600 + (r % 2) * 36, 600, 72).map((x) => (
          <rect key={x} x={x} y={y} width="1.400" height="34" fill={shade(LIME, 0.24)} opacity=".5" />
        ))}
      </g>
    ))}
    <LightPool cx={-30} cy={-260} rx={330} ry={300} color={night ? "#ffb45e" : "#ffd592"} strength={0.62} />
    <Shop x={-430} w={190} color="#7c3f3f" night={night} />
    <Shop x={-208} w={200} color="#44626a" night={night} />
    <Shop x={64} w={190} color="#7a5a34" night={night} />
    <Shop x={288} w={190} color="#5a4260" night={night} />
    {[-222, 22, 270].map((x) => (
      <g key={x}>
        <rect x={x} y="-346" width="28" height="346" fill={light(LIME, 0.2)} />
        <rect x={x + 20} y="-346" width="8" height="346" fill={shade(LIME, 0.3)} />
      </g>
    ))}
    <rect x="-1000" y="-352" width="2000" height="12" fill={light(LIME, 0.42)} />
    <rect x="-1000" y="-340" width="2000" height="6" fill={shade(LIME, 0.4)} />
    {[-330, -110, 158, 380].map((x) => (
      <Balcony key={x} x={x} />
    ))}
    <rect x="-1000" y="-16" width="2000" height="16" fill={shade(LIME, 0.42)} />
    <ShadowFall x={-1000} y={-900} width={2000} height={850} strength={night ? 1 : 0.8} />
    {night && <rect x="-1000" y="-1200" width="2000" height="1200" fill="#3a2050" opacity=".3" />}
  </g>
);

const Kiosk = ({ night, news }: { night: boolean; news: "her" | "him" }) => (
  <g>
    <ContactShadow rx={112} />
    <rect x="-92" y="-232" width="184" height="232" fill="#4a2d38" />
    <LightPool cx={0} cy={-165} rx={110} ry={80} color="#ffd08a" strength={night ? 0.95 : 0.6} />
    {/* Papers pegged on two wires */}
    {[-203, -152].map((y, r) => (
      <g key={y}>
        <path d={`M-84 ${y}q84 5 168 0`} stroke="#e0b878" strokeWidth="1" fill="none" />
        {[-64, -32, 0, 32, 64].map((x, i) => (
          <g key={x} transform={`translate(${x} ${y + 21}) rotate(${((i * 7 + r * 5) % 5) - 2})`}>
            <Newspaper w={27} news={(i + r) % 2 ? news : "her"} />
            <rect x="-1.500" y="-21" width="3" height="6" fill="#b5653d" />
          </g>
        ))}
      </g>
    ))}
    {/* Counter with piles */}
    <rect x="-98" y="-90" width="196" height="90" fill={GREEN} />
    <rect x="74" y="-90" width="24" height="90" fill={shade(GREEN, 0.36)} />
    {[-90, -36, 18].map((x) => (
      <g key={x}>
        <rect x={x} y="-76" width="48" height="58" fill={shade(GREEN, 0.26)} />
        <rect x={x + 4} y="-72" width="44" height="54" fill={light(GREEN, 0.1)} />
        <path d={`M${x + 24}-64q14 19 0 38-14-19 0-38z`} fill="none" stroke="#d9a145" strokeWidth="1.600" />
      </g>
    ))}
    <rect x="-98" y="-8" width="196" height="8" fill={shade(GREEN, 0.5)} />
    {[-66, -26, 40, 74].map((x, i) => (
      <g key={x}>
        {range(0, 4 + (i % 2) * 2, 1).map((k) => (
          <g key={k}>
            <rect x={x - 15 + (k % 2)} y={-100 - k * 3.4} width="30" height="3.200" fill={k % 2 ? "#e9d7b0" : "#f6e9c8"} />
            <rect x={x + 6} y={-100 - k * 3.4} width="10" height="3.200" fill="#bfa282" />
          </g>
        ))}
      </g>
    ))}
    <rect x="-104" y="-98" width="208" height="9" fill="#dcb47c" />
    <rect x="-104" y="-98" width="208" height="2" fill="#fff0c9" />
    {/* Posts, sign and roof */}
    {[-98, 88].map((x) => (
      <g key={x}>
        <rect x={x} y="-246" width="10" height="150" fill={GREEN} />
        <rect x={x + 6} y="-246" width="4" height="150" fill={shade(GREEN, 0.4)} />
        <rect x={x} y="-246" width="1.200" height="150" fill={light(GREEN, 0.5)} />
      </g>
    ))}
    {range(0, 10, 1).map((i) => (
      <path key={i} d={`M${-112 + i * 22.4}-250h22.400v28q-11 12-22.400 0z`} fill={i % 2 ? "#f0dcb0" : "#b5473f"} />
    ))}
    <path d="M44-250h68v28q-11 12-22 0-11 12-23 0-11 12-23 0z" fill="#2a1530" opacity=".18" />
    <rect x="-116" y="-286" width="232" height="38" fill={shade(GREEN, 0.18)} />
    <rect x="-116" y="-286" width="232" height="3" fill="#f0c870" />
    <rect x="-116" y="-251" width="232" height="3" fill="#d9a145" />
    <text y="-261" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="19" letterSpacing="3" fill="#ffe7a6">
      JOURNAUX
    </text>
    <path d="M-108-286q18-46 108-54 90 8 108 54z" fill={GREEN} />
    <path d="M20-339q74 12 88 53H52q-4-34-32-53z" fill={shade(GREEN, 0.36)} />
    <path d="M-96-290q20-34 74-44" stroke={light(GREEN, 0.55)} strokeWidth="2" fill="none" />
    <path d="M-60-286q12-38 60-53M0-340v54M60-286Q50-324 0-339" stroke={shade(GREEN, 0.4)} strokeWidth="1.800" fill="none" />
    <path d="M-5-340h10l-2-12h-6z" fill="#d9a145" />
    <circle cy="-357" r="6" fill="#e9b95a" />
    <circle cx="-2" cy="-359" r="1.800" fill="#fff3cd" />
  </g>
);

const StreetLamp = ({ night }: { night: boolean }) => (
  <g>
    <ContactShadow rx={18} />
    {night && <LightPool cx={0} cy={-318} rx={130} ry={130} color="#ffd080" strength={0.75} />}
    <path d="M-13 0h26l-5-20h-16z" fill="#3a3044" />
    <rect x="-4" y="-286" width="8" height="270" fill="#463a50" />
    <rect x="1" y="-286" width="3" height="270" fill="#2a1f34" />
    <rect x="-4" y="-286" width="1.200" height="270" fill="#a58a80" />
    <path d="M-9-70h18v6H-9zM-7-200H7v5H-7zM-26-268h52v4h-52z" fill="#5a4a60" />
    <path d="M-12-288h24l7-46h-38z" fill={night ? "#ffe6a4" : "#e6cf9f"} />
    <path d="M4-288h8l7-46H6z" fill="#c98f4e" opacity=".6" />
    <path d="M-12-288l-7-46M12-288l7-46M0-288v-46M-15-288h30" stroke="#33283a" strokeWidth="2.500" />
    <path d="M-23-334h46L8-352H-8z" fill="#463a50" />
    <circle cy="-356" r="4" fill="#d9a145" />
  </g>
);

/** Paris pavement with the news kiosk, afternoon or evening. */
export const street = (when: "day" | "night", news: "her" | "him" = "her") => {
  const night = when === "night";
  const Backdrop = (p: Projector) => (
    <>
      <g transform={p.plane(WALL)}>
        <Facade night={night} />
      </g>
      <PerspectiveFloor
        p={p}
        back={WALL}
        base={night ? "#7d5a5e" : "#a88368"}
        dark={night ? "#694a55" : "#92705e"}
        line="#573a42"
        size={0.36}
        lightX={-0.2}
      />
      <g transform={`${p.plane(-1.3)} translate(148 0)`}>
        <StreetLamp night={night} />
      </g>
      <g transform={`${p.plane(-0.95)} translate(-12 0)`}>
        <Kiosk night={night} news={news} />
      </g>
    </>
  );
  return Backdrop;
};
