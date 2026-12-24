import React from "react";
import {
  clamp,
  Ink,
  INK,
  mix,
  rect,
  Shadow,
  Shape,
  type P,
} from "../../../../style/angway/pen-wash";

const PINK = "#f7b6a0";

export const Kitchen: React.FC = () => (
  <g>
    <Shape d="M-20 -20H740V830H-20Z" wash="#f6dfae" ink={null} opacity={0.8} />
    {/* Tiles behind the stove */}
    <Shape d="M-20 330H740V640H-20Z" wash="#cfe2d6" ink={null} opacity={0.8} />
    <Ink
      d={`M-20 330H740${[0, 1, 2, 3, 4].map((i) => `M-20 ${392 + i * 62}H740`).join("")}${Array.from({ length: 12 }, (_, i) => `M${20 + i * 62} 330V640`).join("")}`}
      w={1.1}
      o={0.35}
    />
    {/* Sign */}
    <Ink d="M286 70L298 104M434 70L422 104" w={1.6} />
    <Shape d={rect(262, 104, 196, 70)} wash="#e58f5f" w={2.2} />
    <text
      x={360}
      y={151}
      textAnchor="middle"
      fontFamily="Candara, Segoe UI, sans-serif"
      fontWeight={700}
      fontSize={36}
      fill="#fffaf0"
      stroke={INK}
      strokeWidth={3.5}
      paintOrder="stroke"
    >
      Bếp chung
    </text>
    {/* Shelf of pots */}
    <Shape d={rect(28, 262, 210, 12)} wash="#c9905f" />
    <Shape d="M44 206H112V262H44ZM38 198H118V207H38Z" wash="#c6cdd0" />
    <Shape d="M136 220H190V262H136Z" wash="#e2a063" />
    <Shape d="M132 212H194V221H132Z" wash="#cf7448" />
    <Shape d="M204 232H230V262H204Z" wash="#9dbf9a" />
    <Ink d="M70 198V190H86V198M36 226H44M112 226H120" w={2} />
    {/* Window, late afternoon */}
    <Shape d={rect(500, 88, 184, 190)} wash="#f3c68f" w={2.2} />
    <Ink
      d="M592 88V278M500 183H684M512 100H580V171H512ZM604 100H672V171H604Z"
      w={1.6}
    />
    <Shape d={rect(490, 278, 204, 12)} wash="#c9905f" />
    {/* Clock */}
    <circle
      cx={186}
      cy={126}
      r={34}
      fill="none"
      stroke={INK}
      strokeWidth={2.2}
    />
    <Ink
      d="M186 126L178 146M186 126V100M186 97V101M186 151V155M157 126H161M211 126H215"
      w={2}
    />
  </g>
);

/** Open meal box; `rice` grows with every scoop. */
export const MealBox: React.FC<{ x: number; y: number; rice: number }> = ({
  x,
  y,
  rice,
}) => (
  <g>
    <Shadow x={x} y={y + 40} w={104} />
    <g transform={`translate(${x} ${y})`}>
      <Shape d="M-52 0L-40 -22H40L52 0Z" wash="#fffaf0" />
      {rice > 0.02 ? (
        <Shape
          d={`M-42 -3C-38 ${-10 - rice * 16} -12 ${-12 - rice * 18} 0 -8L-2 -3Z`}
          wash="#fffdf4"
          w={1.5}
        />
      ) : null}
      <Shape d="M4 -3C8 -18 22 -20 40 -3Z" wash="#7fa04a" w={1.5} />
      <Shape d="M-6 -4C-4 -13 10 -13 12 -4Z" wash="#e98f5c" w={1.5} />
      <Shape d="M-52 0H52L46 38H-46Z" wash="#fff3d6" />
    </g>
  </g>
);

/** Box being closed: each side of the lid goes down when pressed. */
export const LidBox: React.FC<{
  x: number;
  y: number;
  left: number;
  right: number;
}> = ({ x, y, left, right }) => {
  const [l, r] = [(1 - left) * -11, (1 - right) * -11];
  return (
    <g>
      <Shadow x={x} y={y + 40} w={104} />
      <g transform={`translate(${x} ${y})`}>
        <Shape d="M-52 0H52L46 38H-46Z" wash="#fff3d6" />
        <Shape
          d={`M-56 ${l}L-44 ${l - 19}L44 ${r - 19}L56 ${r}V${r + 8}L-56 ${l + 8}Z`}
          wash="#f3c66c"
        />
        <Ink d={`M-56 ${l}L56 ${r}`} w={1.4} o={0.7} />
      </g>
    </g>
  );
};

/** One end of the bag, from the knot to the fingers. */
const Loop: React.FC<{ a: P; b: P }> = ({ a, b }) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const n: P = [(-(b[1] - a[1]) / l) * 9, ((b[0] - a[0]) / l) * 9];
  const p = (k: number, s: number) => {
    const c = mix(a, b, k);
    return `${(c[0] + n[0] * s).toFixed(1)} ${(c[1] + n[1] * s).toFixed(1)}`;
  };
  return (
    <g>
      <Shape
        d={`M${p(0, 0.3)}C${p(0.4, 0.7)} ${p(0.75, 1.1)} ${p(1, 0.8)}C${p(1.16, 0.5)} ${p(1.16, -0.5)} ${p(1, -0.8)}C${p(0.75, -1.1)} ${p(0.4, -0.7)} ${p(0, -0.3)}Z`}
        wash={PINK}
        w={1.8}
        off={1}
      />
      <Ink d={`M${p(0.15, 0)}L${p(0.7, 0.1)}`} w={1} o={0.5} />
    </g>
  );
};

/** Bag whose neck closes as `cinch` goes to 1; `ends` are the two loops. */
export const Bag: React.FC<{
  at: P;
  cinch: number;
  ends: readonly [P, P];
}> = ({ at: [x, y], cinch, ends }) => {
  const c = clamp(cinch);
  const n = 22 - c * 17;
  const top = -30 + c * 4;
  const knot: P = [x, y - 27];
  return (
    <g>
      <Shadow x={x} y={y + 51} w={86} />
      <g transform={`translate(${x} ${y})`}>
        <Shape
          d={`M-42 50C-50 20 ${-46 + c * 2} -8 ${-n} ${top}Q0 ${top + 9 - c * 8} ${n} ${top}C${46 - c * 2} -8 50 20 42 50Q0 54 -42 50Z`}
          wash={PINK}
        />
        <Ink
          d={`M${-n * 0.6} ${top + 10}C-16 0 -20 20 -18 42M${n * 0.6} ${top + 10}C16 0 20 20 18 42M${-n * 0.1} ${top + 12}C-2 4 0 14 0 24`}
          w={1.2}
          o={0.6}
        />
      </g>
      <Loop a={[x + 16 - c * 15, y - 28]} b={ends[1]} />
      <Loop a={[x - 16 + c * 15, y - 28]} b={ends[0]} />
      {c > 0.6 ? (
        <Shape
          d={`M${knot[0] - 7} ${knot[1] - 5}C${knot[0] - 4} ${knot[1] - 10} ${knot[0] + 5} ${knot[1] - 10} ${knot[0] + 7} ${knot[1] - 4}C${knot[0] + 8} ${knot[1] + 5} ${knot[0] - 7} ${knot[1] + 6} ${knot[0] - 7} ${knot[1] - 5}Z`}
          wash="#f29f86"
          w={1.7}
        />
      ) : null}
    </g>
  );
};

/** Wooden scoop held at `at`; the bowl hangs lower right. */
export const Scoop: React.FC<{ at: P; tilt: number; full: boolean }> = ({
  at,
  tilt,
  full,
}) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${tilt})`}>
    <Ink d="M-12 -30L36 62" w={9} />
    <Ink d="M-12 -30L36 62" w={5} c="#d79d66" />
    <Shape
      d="M26 58C38 48 54 52 60 68C62 86 50 94 40 88C30 82 24 70 26 58Z"
      wash="#d79d66"
    />
    {full ? (
      <Shape
        d="M30 62C36 44 58 46 64 64C60 74 38 78 30 62Z"
        wash="#fffdf6"
        w={1.5}
      />
    ) : null}
  </g>
);

export const RicePot: React.FC = () => (
  <g>
    <Shadow x={122} y={978} w={176} />
    <Shape
      d="M30 878C30 850 214 850 214 878L206 972C190 988 54 988 38 972Z"
      wash="#c3cbd0"
    />
    <Shape
      d="M30 878C34 852 210 852 214 878C206 898 38 898 30 878Z"
      wash="#eef0ee"
    />
    <Shape
      d="M44 878C60 846 90 858 108 848C140 842 184 852 200 878C180 890 64 890 44 878Z"
      wash="#fffdf6"
      w={1.6}
    />
    <Ink
      d="M72 868l6 -3M96 864l5 3M124 862l6 -2M152 868l6 2M110 876l6 -1M84 879l5 1M138 879l6 -2M172 876l5 2"
      w={1.4}
      o={0.6}
    />
    <Ink
      d="M28 900C12 900 12 924 32 924M216 900C232 900 232 924 212 924"
      w={3}
    />
  </g>
);
