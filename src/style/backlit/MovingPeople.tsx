/**
 * The three shadows, moving. The engine supplies joints through `figureAt`; the
 * outlines are the still picture's own. Wrap each one in <Shadow>.
 */
import React from "react";
import { Hand } from "./Hand";
import {
  type Build,
  type Figure,
  type HandFrame,
  sub,
  taper,
  warpPath,
} from "./rig";
import { BUYER, CHILD, SELLER } from "./shapes";

export type Acting = {
  figure: Figure;
  hand: HandFrame;
  /** 0 open hand, 1 thumb and forefinger together. */
  pinch: number;
};

/** Sleeve and hand: overlapping pieces that melt into one outline. */
const Arm: React.FC<Acting & { build: Build }> = ({
  figure: { arm },
  hand,
  pinch,
  build: {
    sleeve: [a, b, c],
  },
}) => (
  <>
    <g strokeWidth={0}>
      <path d={taper(arm.shoulder, arm.elbow, a, b)} />
      <path d={taper(arm.elbow, arm.wrist, b, c)} />
    </g>
    <Hand frame={hand} pinch={pinch} />
  </>
);

const Bent: React.FC<{ of: readonly string[]; figure: Figure }> = ({
  of,
  figure,
}) => (
  <>
    {of.map((d) => (
      <path key={d} d={warpPath(d, figure.body)} />
    ))}
  </>
);

const Head: React.FC<{
  of: readonly string[];
  figure: Figure;
  children?: React.ReactNode;
}> = ({ of, figure, children }) => (
  <g transform={figure.head}>
    {of.map((d) => (
      <path key={d} d={d} />
    ))}
    {children}
  </g>
);

export const SELLER_BUILD: Build = {
  metre: 365,
  neck: [216, 560],
  hips: 800,
  ground: 1012,
  side: "R",
  shoulder: [226, 604],
  sleeve: [30, 20, 13],
  hand: 1.12,
};
export const BUYER_BUILD: Build = {
  ...SELLER_BUILD,
  neck: [586, 562],
  side: "L",
  shoulder: [560, 606],
};
export const CHILD_BUILD: Build = {
  metre: 225,
  neck: [446, 862],
  hips: 950,
  ground: 1014,
  side: "L",
  shoulder: [434, 880],
  sleeve: [17, 11.5, 8.5],
  hand: 0.74,
};

export const MovingSeller: React.FC<Acting> = (acting) => (
  <>
    <g strokeWidth={0}>
      <Head of={SELLER.head} figure={acting.figure} />
      <Bent of={SELLER.body} figure={acting.figure} />
    </g>
    <Arm {...acting} build={SELLER_BUILD} />
  </>
);

export const MovingBuyer: React.FC<Acting> = (acting) => {
  const { figure } = acting;
  const [dx, dy] = sub(figure.body([656, 730]), [656, 730]);
  return (
    <>
      <g strokeWidth={0}>
        <Head of={BUYER.head} figure={figure}>
          <circle cx={634} cy={490} r={24} />
        </Head>
        <Bent of={BUYER.body} figure={figure} />
        <g transform={`translate(${dx.toFixed(1)} ${dy.toFixed(1)})`}>
          {BUYER.basket.map((d) => (
            <path key={d} d={d} />
          ))}
          <path d={BUYER.handle} fill="none" strokeWidth={7} />
        </g>
      </g>
      <Arm {...acting} build={BUYER_BUILD} />
    </>
  );
};

export const MovingChild: React.FC<Acting> = (acting) => (
  <>
    <g strokeWidth={0}>
      <Head of={CHILD.head} figure={acting.figure} />
      <Bent of={CHILD.body} figure={acting.figure} />
    </g>
    <Arm {...acting} build={CHILD_BUILD} />
  </>
);
