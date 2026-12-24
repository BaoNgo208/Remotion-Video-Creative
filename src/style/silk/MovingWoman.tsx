/**
 * Woman in a black headscarf, sitting low. The engine supplies the joints through `figureAt`; washes,
 * face and hands are this style's own.
 */
import React from "react";
import type { Side } from "../../characters/human";
import { Hand, type HandPose } from "./Hand";
import { Head } from "./Head";
import { BROWN, type P, SKIN, UMBER } from "./ink";
import { add, type Figure, type Limb, mix, sub, tube, warpPath } from "./rig";
import { Wash } from "./Wash";

const LEGS =
  "M150 1010C84 960 92 872 168 838C250 806 470 806 552 838C626 872 636 960 570 1010C470 1040 250 1040 150 1010Z";
const BODY =
  "M322 536C270 550 232 572 208 610C170 664 150 760 168 822C172 850 174 868 176 884C290 918 430 918 530 884C532 868 534 850 538 822C554 760 534 664 498 610C474 572 436 550 384 536C364 548 342 548 322 536Z";
const BODICE =
  "M316 540C322 610 338 660 354 700C372 660 386 610 390 540C366 552 340 552 316 540Z";

const upperSleeve = ({ shoulder, elbow }: Limb) =>
  tube([
    [shoulder, 38],
    [mix(shoulder, elbow, 0.5), 44],
    [elbow, 42],
    [add(elbow, sub(elbow, shoulder), 0.16), 26],
  ]);

/**
 * A sleeve is two washes. The upper one comes out of the body's wash without an
 * edge at the shoulder; the lower one comes out of the upper at the elbow.
 */
const Sleeve: React.FC<{ id: string; limb: Limb }> = ({ id, limb }) => {
  const { shoulder, elbow, wrist } = limb;
  const heel = add(elbow, sub(elbow, wrist), 0.22);
  const cuff = mix(wrist, elbow, -0.05);
  const fade = (name: string, a: P, b: P, from: number, to: number) => (
    <>
      <linearGradient
        id={`${name}-${id}`}
        gradientUnits="userSpaceOnUse"
        x1={a[0]}
        y1={a[1]}
        x2={b[0]}
        y2={b[1]}
      >
        <stop offset={from} stopColor="#fff" stopOpacity={0} />
        <stop offset={to} stopColor="#fff" />
      </linearGradient>
      <mask
        id={`${name}-m-${id}`}
        maskUnits="userSpaceOnUse"
        x={0}
        y={400}
        width={720}
        height={600}
      >
        <rect y={400} width={720} height={600} fill={`url(#${name}-${id})`} />
      </mask>
    </>
  );
  return (
    <>
      <defs>
        {fade("up", shoulder, elbow, 0.25, 0.95)}
        {fade("low", heel, wrist, 0.08, 0.5)}
      </defs>
      <g mask={`url(#up-m-${id})`}>
        <Wash id={`up-${id}`} d={upperSleeve(limb)} fill={BROWN} soft={16} />
      </g>
      <g mask={`url(#low-m-${id})`}>
        <Wash
          id={`low-${id}`}
          d={tube([
            [heel, 26],
            [elbow, 42],
            [mix(elbow, wrist, 0.5), 36],
            [cuff, 28],
          ])}
          fill={BROWN}
          soft={13}
        />
      </g>
    </>
  );
};

export type WomanActing = {
  figure: Figure;
  hands: Record<Side, HandPose>;
  turn: number;
  open: number;
  children?: React.ReactNode;
};

/** Children lie over her lap, under her sleeves and hands. */
export const MovingWoman: React.FC<WomanActing> = ({
  figure,
  hands,
  turn,
  open,
  children,
}) => (
  <>
    <Wash id="legs" d={LEGS} fill="#2f2825" lift="#c79a68" soft={24} />
    {/* Where an elbow leaves the body's outline the sleeve must be solid */}
    {(["R", "L"] as const).map((side) => (
      <Wash
        key={side}
        id={`back-${side}`}
        d={upperSleeve(figure.arm(side))}
        fill={BROWN}
        soft={16}
      />
    ))}
    <Wash id="body" d={warpPath(BODY, figure.body)} fill={BROWN} soft={24} />
    <path d={warpPath(BODICE, figure.body)} fill="#e8d6ae" />
    <path
      d={warpPath(
        "M330 500L376 500L380 552C366 574 340 574 326 552Z",
        figure.body,
      )}
      fill="#cf9f77"
    />
    <path
      d={warpPath(
        "M328 516Q352 540 378 514L379 532Q352 552 327 534Z",
        figure.body,
      )}
      fill={UMBER}
      opacity={0.35}
    />
    <g transform={figure.head}>
      <Head turn={turn} open={open} />
    </g>
    {children}
    {/* Hands come out of the cuffs, so they lie under them */}
    {(["R", "L"] as const).map((side) => (
      <React.Fragment key={side}>
        <Hand
          id={side}
          {...hands[side]}
          thumb={side === "L" ? 1 : -1}
          fill={side === "L" ? "#dcae84" : SKIN}
        />
        <Sleeve id={side} limb={figure.arm(side)} />
      </React.Fragment>
    ))}
  </>
);
