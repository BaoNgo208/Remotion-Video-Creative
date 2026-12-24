import React, { useId } from "react";
import {
  clamp,
  Glaze,
  House,
  Ink,
  INK,
  leaf,
  Leaves,
  rect,
  Shape,
} from "../../../../style/angway/pen-wash";

export const Room: React.FC = () => (
  <g>
    <Shape d="M-20 -20H740V830H-20Z" wash="#f4d99f" ink={null} opacity={0.75} />
    {/* Window on the lane */}
    <Shape d={rect(232, 96, 400, 384)} wash="#a9cbe0" w={2.4} />
    <House x={240} y={236} w={92} wash="#e9c27c" />
    <House x={338} y={178} w={104} wash="#9cc4b4" />
    <House x={448} y={250} w={86} wash="#eaa98c" />
    <House x={540} y={204} w={92} wash="#e9d3a0" />
    <Ink
      d="M232 150Q400 196 632 132M232 166Q420 214 632 156M232 158Q390 226 632 168"
      w={1.5}
    />
    <Ink d="M286 162v-9m8 1q-8 -4 -12 4M560 154v-9m9 1q-9 -4 -13 4" w={2} />
    <Shape
      d="M222 86H642V104H240V478H222Z M624 104H642V478H624Z"
      wash="#5f8f7c"
      ink="M222 86H642V478M222 86V478M240 104H624V478M240 104V478"
    />
    {/* Louvred shutter, folded back against the wall */}
    <Shape d="M642 92L716 70V506L642 480Z" wash="#5f8f7c" />
    <Ink
      d={`M652 106L706 92V484L652 466Z${Array.from({ length: 15 }, (_, i) => `M653 ${128 + i * 23}L705 ${117 + i * 25}`).join("")}`}
      w={1.6}
    />
    <Shape d={rect(208, 478, 450, 20)} wash="#d9b487" />
    {/* Tear-off calendar */}
    <Ink d="M112 178L112 166" w={2.5} />
    <Shape d={rect(60, 178, 106, 26)} wash="#c9473c" />
    <Shape d={rect(60, 204, 106, 116)} wash="#fff6e0" />
    <Ink d="M64 326H170V210" w={1.6} />
    <text
      x={113}
      y={279}
      textAnchor="middle"
      fontFamily="Candara, Segoe UI, sans-serif"
      fontSize={52}
      fill="#c23b32"
    >
      20
    </text>
    <text
      x={113}
      y={307}
      textAnchor="middle"
      fontFamily="Candara, Segoe UI, sans-serif"
      fontSize={15}
      fill={INK}
    >
      Chủ nhật
    </text>
    {/* Pot on the sill */}
    <Leaves seed="pot" at={[588, 428]} spread={[42, 62]} count={16} size={34} />
    <Shape d="M556 430H622L612 480H566Z" wash="#cf7448" />
    <Ink d="M553 430H625V440H555Z" w={2} />
  </g>
);

/** Phone lying on the table, its screen toward the mother. */
export const Phone: React.FC<{ press: number; call: number }> = ({
  press,
  call,
}) => {
  const id = useId().replaceAll(":", "");
  const k = clamp(call);
  // On answer the small picture grows over the whole screen.
  const [rx, ry] = [27 + k * 62, 21 + k * 78];
  const cy = 918 - k * 26;
  const s = 1 + k * 0.75;
  return (
    <g>
      <Glaze d="M392 962L486 964L482 852L498 974H392Z" c="#7a4a4a" o={0.5} />
      <path
        d="M413 838H472Q479 838 480 845L489 949Q490 957 482 957H398Q390 957 391 949L405 845Q406 838 413 838Z"
        fill="#33323f"
        stroke={INK}
        strokeWidth={2.4}
      />
      <clipPath id={`${id}screen`}>
        <path d="M413 845H473L481 949H399Z" />
      </clipPath>
      <clipPath id={`${id}face`}>
        <ellipse cx={441} cy={cy} rx={rx} ry={ry} />
      </clipPath>
      <g clipPath={`url(#${id}screen)`}>
        <path d="M413 845H473L481 949H399Z" fill="#cfe6e6" />
        <g clipPath={`url(#${id}face)`}>
          <rect x={380} y={830} width={130} height={140} fill="#f0b071" />
          <g transform={`translate(441 ${cy}) scale(${s})`}>
            <path
              d="M-19 -26C-14 -13 14 -13 19 -26Z"
              fill="#7fa9c9"
              stroke={INK}
              strokeWidth={1.2}
            />
            <ellipse
              cy={-3}
              rx={11}
              ry={11.5}
              fill="#fbdcc3"
              stroke={INK}
              strokeWidth={1.2}
            />
            <path
              d="M-11.5 -2C-12 14 12 14 11.5 -2C7 5 -7 5 -11.5 -2Z"
              fill="#6d4a3e"
            />
            <path
              d="M-4 -8Q0 -11.5 4 -8"
              fill="none"
              stroke={INK}
              strokeWidth={1.4}
              strokeLinecap="round"
            />
            <circle cx={-4} cy={-1.5} r={1.4} fill={INK} />
            <circle cx={4} cy={-1.5} r={1.4} fill={INK} />
          </g>
        </g>
        {k < 0.6 ? (
          <ellipse
            cx={441}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke={INK}
            strokeWidth={1.8}
          />
        ) : null}
      </g>
      <g
        opacity={1 - k}
        transform={`translate(444 870) scale(${1 - press * 0.14})`}
      >
        <ellipse
          rx={17}
          ry={12}
          fill="#36a852"
          stroke={INK}
          strokeWidth={1.8}
        />
        <path d="M-8 -4h9v8h-9ZM3 0l6 -4v8Z" fill="#fffaf0" />
      </g>
    </g>
  );
};

const STEMS = [0, 1, 2, 3, 4, 5, 6];

export const TableThings: React.FC = () => (
  <g>
    {/* Tea */}
    <Glaze
      d="M40 962C70 976 130 974 160 954C140 984 60 984 40 962Z"
      c="#7a4a4a"
      o={0.5}
    />
    <Shape d="M44 884H104L97 966H51Z" wash="#dce9e4" />
    <Glaze d="M47 912H101L97 965H51Z" c="#d98f3c" o={0.75} />
    <Ink d="M46 912H102M90 892L86 956" w={1.6} />
    {/* A few stems already picked */}
    <Ink
      d="M178 948C214 934 250 934 292 920M184 960C220 950 256 950 298 936"
      w={4}
      c="#6f9247"
    />
    {[
      [286, 922, 0.1],
      [292, 934, 0.4],
      [270, 930, -0.7],
      [264, 946, 0.7],
    ].map(([x, y, a]) => (
      <Shape
        key={`${x}`}
        d={leaf(x, y, 34, a)}
        wash="#7fa04a"
        w={1.7}
        off={1}
      />
    ))}
    {/* Basket of water spinach */}
    <Glaze
      d="M508 968C560 990 660 990 706 962C690 1000 530 1000 508 968Z"
      c="#7a4a4a"
      o={0.5}
    />
    {STEMS.map((i) => (
      <Ink
        key={i}
        d={`M${560 + i * 14} 920C${552 + i * 16} 890 ${540 + i * 20} 876 ${528 + i * 25} ${862 - Math.sin((i / 6) * 3.1) * 22}`}
        w={3.4}
        c="#6f9247"
      />
    ))}
    <Leaves seed="rau" at={[606, 916]} spread={[84, 74]} count={34} size={38} />
    <Shape
      d="M506 906C510 950 540 984 570 986H642C676 984 700 950 706 906C650 924 562 924 506 906Z"
      wash="#ddb25f"
    />
    <Ink
      d="M508 922C560 940 652 940 704 922M516 944C564 960 648 960 696 944M530 966C570 978 644 978 682 966M544 918L562 984M576 922L586 986M608 923V987M640 922L630 986M670 918L652 984"
      w={1.5}
      o={0.8}
    />
  </g>
);
