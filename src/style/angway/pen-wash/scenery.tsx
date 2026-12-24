import React from "react";
import { random } from "remotion";
import { Glaze, Ink, Shape } from "./kit";

export const rect = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

export const leaf = (x: number, y: number, len: number, a: number) => {
  const p = (l: number, s: number) =>
    `${(x + Math.cos(a) * l - Math.sin(a) * s).toFixed(1)} ${(y + Math.sin(a) * l + Math.cos(a) * s).toFixed(1)}`;
  return `M${p(0, 0)}Q${p(len * 0.45, len * 0.26)} ${p(len, 0)}Q${p(len * 0.45, -len * 0.26)} ${p(0, 0)}Z`;
};

export const Leaves: React.FC<{
  seed: string;
  at: readonly [number, number];
  spread: readonly [number, number];
  count: number;
  size: number;
}> = ({ seed, at, spread, count, size }) => (
  <g>
    {Array.from({ length: count }, (_, i) => {
      const r = (k: string) => random(`${seed}${k}${i}`);
      const a = -Math.PI * (0.05 + 0.9 * r("a"));
      const reach = 0.25 + 0.75 * r("d");
      const x = at[0] + Math.cos(a) * spread[0] * reach;
      const y = at[1] + Math.sin(a) * spread[1] * reach;
      const green = ["#7fa04a", "#5f8c4c", "#a3b552"][Math.floor(r("c") * 3)];
      return (
        <Shape
          key={i}
          d={leaf(x, y, size * (0.75 + 0.5 * r("s")), a + (r("t") - 0.5))}
          wash={green}
          w={1.7}
          off={1}
        />
      );
    })}
  </g>
);

export const House: React.FC<{
  x: number;
  y: number;
  w: number;
  wash: string;
}> = ({ x, y, w, wash }) => (
  <g>
    <Shape d={rect(x, y, w, 480 - y)} wash={wash} w={1.8} opacity={0.75} />
    <Ink
      d={`M${x - 5} ${y}H${x + w + 5}M${x + 12} ${y + 24}h${w - 24}v52h${24 - w}ZM${x + w / 2} ${y + 24}v52M${x + 4} ${y + 104}h${w - 8}M${x + 4} ${y + 82}h${w - 8}${[1, 2, 3, 4, 5].map((i) => `M${x + 4 + ((w - 8) * i) / 6} ${y + 82}v22`).join("")}M${x + 12} ${y + 126}h${w - 24}v54h${24 - w}Z`}
      w={1.4}
      o={0.8}
    />
  </g>
);

/** Table seen from the front: back edge at y 806, front edge at y 1000. */
export const Table: React.FC<{ wash?: string; front?: string }> = ({
  wash = "#d6a06a",
  front = "#b0744a",
}) => (
  <g>
    <Shape
      d="M96 1010L108 1190H138L142 1010ZM584 1010L590 1190H620L632 1010Z"
      wash={front}
    />
    <Shape d="M14 806H706L760 1000H-40Z" wash={wash} />
    <Shape d="M-40 1000H760V1031H-40Z" wash={front} />
    <Ink d="M200 808L160 996M360 808V996M520 808L560 996" w={1.3} o={0.4} />
  </g>
);

/** Soft contact shadow for something standing on the table. */
export const Shadow: React.FC<{ x: number; y: number; w: number }> = ({
  x,
  y,
  w,
}) => (
  <Glaze
    d={`M${x - w * 0.5} ${y - 5}H${x + w * 0.52}L${x + w * 0.64} ${y + 9}H${x - w * 0.55}Z`}
    c="#7a4a4a"
    o={0.42}
  />
);
