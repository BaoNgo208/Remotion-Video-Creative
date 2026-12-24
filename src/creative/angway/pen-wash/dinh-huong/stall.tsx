import React from "react";
import {
  clamp,
  Glaze,
  House,
  Ink,
  INK,
  Leaves,
  rect,
  Shape,
  type P,
} from "../../../../style/angway/pen-wash";

const WOOD = "#d79d66";

/** The office side of the picture never gets colour: it is still just an idea. */
const Office: React.FC = () => (
  <g>
    <Ink d="M28 476V212L128 176V476M128 176L176 204V476" w={1.8} />
    <Ink
      d={[0, 1, 2, 3, 4, 5]
        .map(
          (i) =>
            `M42 ${246 + i * 38}L114 ${222 + i * 42}M140 ${222 + i * 42}L166 ${234 + i * 40}`,
        )
        .join("")}
      w={1.3}
      o={0.7}
    />
    <Ink d="M66 204V470M92 194V472M152 192V474" w={1.2} o={0.55} />
    {/* Shirt and staff card hung up for the weekend */}
    <Ink d="M108 372C108 360 124 360 122 372C121 379 114 380 114 388" w={2} />
    <Shape d="M114 388L62 420L40 500L66 508L74 470V612H154V470L162 508L188 500L166 420Z" />
    <Ink
      d="M114 388L96 402L114 424L132 402ZM114 424V612M74 470L78 446M154 470L150 446M126 470H146V494H126Z"
      w={1.5}
    />
    <Ink
      d="M100 404C92 450 98 490 106 512M128 404C136 450 122 490 112 512"
      w={1.5}
    />
    <Shape d={rect(92, 512, 34, 46)} w={1.8} />
    <Ink
      d="M103 526a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M99 546C101 536 117 536 119 546M99 552H119"
      w={1.2}
    />
  </g>
);

export const Street: React.FC = () => (
  <g>
    <Shape d="M-20 -20H740V830H-20Z" wash="#cfe3e6" ink={null} opacity={0.7} />
    <Leaves
      seed="cay"
      at={[470, 330]}
      spread={[120, 170]}
      count={120}
      size={38}
    />
    <House x={424} y={262} w={100} wash="#efc98a" />
    <House x={530} y={214} w={104} wash="#eaa98c" />
    <House x={640} y={276} w={92} wash="#a9cdbd" />
    <Shape d="M-20 480H740V830H-20Z" wash="#eedcb4" ink={null} opacity={0.8} />
    <Ink d="M-20 480H740" w={1.6} />
    <Office />
    <Leaves
      seed="bui"
      at={[646, 712]}
      spread={[72, 118]}
      count={52}
      size={44}
    />
    <Shape d="M606 700H694L682 800H618Z" wash="#cf7448" />
  </g>
);

const STRIPES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const Awning: React.FC = () => (
  <g>
    <Shape d="M52 150H66V820H52ZM654 150H668V820H654Z" wash={WOOD} w={1.8} />
    {STRIPES.map((i) => {
      const [a, b] = [70 + i * 58, 70 + (i + 1) * 58];
      const [c, d] = [20 + i * 68, 20 + (i + 1) * 68];
      return (
        <Shape
          key={i}
          d={`M${a} 84H${b}L${d} 168C${d} 196 ${c} 196 ${c} 168Z`}
          wash={i % 2 ? "#fff6e2" : "#e98f5c"}
          w={1.8}
        />
      );
    })}
    <Ink d="M20 168H700" w={1.4} o={0.7} />
  </g>
);

export const Counter: React.FC = () => (
  <g>
    <Shape d="M40 912H680V1190H40Z" wash="#c9875a" />
    <Shape d="M34 806H690L728 912H-8Z" wash={WOOD} />
    <Shape d="M-8 912H728V936H-8Z" wash="#b97a4c" />
    <Ink
      d="M200 808L176 910M360 808V910M524 808L548 910M210 938V1190M510 938V1190"
      w={1.3}
      o={0.45}
    />
    {/* Hand-lettered board */}
    <Ink d="M262 936L274 958M458 936L446 958" w={1.8} />
    <Shape d={rect(232, 958, 256, 96)} wash="#4f6560" w={2.2} />
    <Ink d="M240 966H480V1046H240Z" w={1.2} o={0.5} c="#fff6e2" />
  </g>
);

export const BoardText: React.FC = () => (
  <text
    textAnchor="middle"
    fontFamily="Candara, Segoe UI, sans-serif"
    fontWeight={700}
    fill="#fff6e2"
    stroke={INK}
    strokeWidth={3}
    paintOrder="stroke"
  >
    <tspan x={360} y={1002} fontSize={32}>
      Quán bán thử
    </tspan>
    <tspan x={360} y={1034} fontSize={23}>
      thứ Bảy, Chủ nhật
    </tspan>
  </text>
);

export const CounterThings: React.FC = () => (
  <g>
    {/* Drip coffee on a glass */}
    <Glaze
      d="M84 892C110 904 160 902 186 888C170 912 104 914 84 892Z"
      c="#7a4a4a"
      o={0.45}
    />
    <Shape d="M96 818H164L158 896H102Z" wash="#dce9e4" />
    <Glaze d="M99 854H161L158 896H102Z" c="#6b3d28" o={0.85} />
    <Shape d="M82 806H178V816H82Z" wash="#c3c8cb" />
    <Shape d="M98 762H162L158 806H102Z" wash="#d5dadc" />
    <Shape d="M94 752H166V762H94Z" wash="#c3c8cb" />
    <Ink d="M124 752V744H136V752M108 772V800M154 822L150 886" w={1.6} />
    <Ink
      d="M116 736C108 720 124 712 116 696M140 734C132 718 148 708 140 692"
      w={1.6}
      o={0.5}
    />
    {/* Cups waiting */}
    {[2, 1, 0].map((i) => (
      <g key={i} transform={`translate(0 ${-i * 16})`}>
        <Shape d="M584 838H640L632 896H592Z" wash="#fff6e2" />
        <Shape d="M580 830H644V840H580Z" wash="#e98f5c" />
      </g>
    ))}
  </g>
);

/** Three words, then a tick. */
const WORDS = [
  [432, 848, 26],
  [434, 860, 34],
  [436, 872, 28],
] as const;
/** The page fills up as he writes: `words` from 0 to 3, `tick` from 0 to 1. */
export const Notebook: React.FC<{ words: number; tick: number }> = ({
  words,
  tick,
}) => (
  <g>
    <Glaze d="M312 900L520 902L534 916H306Z" c="#7a4a4a" o={0.45} />
    <Shape d="M330 830L416 834L414 900L312 896Z" wash="#fffaf0" w={1.9} />
    <Shape d="M416 834L504 830L524 896L414 900Z" wash="#fffaf0" w={1.9} />
    <Ink
      d="M340 846L402 848M337 858L402 860M334 870L390 872M331 882L402 885"
      w={1.3}
      o={0.6}
    />
    {WORDS.map(([x, y, w], i) => {
      const k = clamp(words - i);
      return k > 0 ? (
        <Ink key={y} d={`M${x} ${y}l${w * k} -1`} w={1.7} o={0.75} />
      ) : null;
    })}
    {tick > 0 ? (
      <path
        d="M478 862l8 9l16 -18"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - tick}
        fill="none"
        stroke="#5f8c4c"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : null}
  </g>
);

/** Pencil held just above its point. */
export const Pencil: React.FC<{ at: P; tilt?: number }> = ({
  at,
  tilt = 0,
}) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${tilt})`}>
    <Ink d="M-26 -58L5 11" w={6.5} />
    <Ink d="M-26 -58L2 4" w={3.2} c="#e98f5c" />
  </g>
);

/** Glass of iced coffee, held low by its side. */
export const Glass: React.FC<{ at: P; tilt: number }> = ({ at, tilt }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${tilt})`}>
    <Ink d="M-8 -60L-22 -100" w={5} />
    <Ink d="M-8 -60L-22 -100" w={2.6} c="#e98f5c" />
    <Shape d="M-34 -72H14L9 30H-29Z" wash="#dce9e4" />
    <Glaze d="M-32 -48H12L9 30H-29Z" c="#8a5231" o={0.8} />
    <Ink d="M-24 -62L-21 18" w={1.2} o={0.5} />
  </g>
);
