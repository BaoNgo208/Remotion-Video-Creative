import React from "react";
import { curve, INK, ROSE, SKIN, UMBER, type P } from "./ink";
import { Wash } from "./Wash";

const FACE: P[] = [
  [300, 392],
  [352, 366],
  [402, 392],
  [412, 440],
  [402, 484],
  [376, 516],
  [350, 524],
  [324, 512],
  [302, 480],
  [294, 436],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** One eye between two corners; the lid lifts with `open`. */
const Eye: React.FC<{
  id: string;
  from: P;
  to: P;
  /** Height of the lid's curve when lowered. */
  low: number;
  open: number;
  look: number;
}> = ({ id, from, to, low, open, look }) => {
  const mid = (from[0] + to[0]) / 2;
  const lid = `M${from.join(" ")}Q${mid} ${lerp(low, 427, open).toFixed(1)} ${to.join(" ")}`;
  return (
    <>
      {open > 0.02 && (
        <>
          <clipPath id={`eye-${id}`}>
            <path d={`${lid}Q${mid} ${low} ${from.join(" ")}Z`} />
          </clipPath>
          <g clipPath={`url(#eye-${id})`} stroke="none">
            <rect x={mid - 20} y={425} width={40} height={32} fill="#f1dfba" />
            <circle cx={mid + look * 2.5} cy={443} r={7} fill={INK} />
          </g>
        </>
      )}
      <path d={lid} strokeWidth={3} />
    </>
  );
};

/**
 * Head in a black scarf, drawn upright about (352, 520). The defaults are the
 * lowered eyes of the still.
 */
export const Head: React.FC<{
  /** 0 straight on, 1 a little to the right, -1 to the left. */
  turn?: number;
  /** 0 eyes lowered, 1 open. */
  open?: number;
}> = ({ turn = 0, open = 0 }) => {
  // Features slide across the round face; the scarf hardly moves.
  const slide = `translate(${(turn * 7).toFixed(2)} ${(-open * 5).toFixed(2)})`;
  return (
    <>
      <Wash
        id="scarf-b"
        d="M352 312C270 312 254 384 262 452C268 510 292 540 318 552L386 552C414 540 438 508 442 452C450 384 434 312 352 312Z"
        fill="#2b2523"
        lift="#d8b27c"
      />
      <Wash
        id="face"
        d={curve(FACE)}
        fill={SKIN}
        pool={UMBER}
        lift="#fff0cc"
        soft={12}
        at={[12, -6]}
      />
      <g transform={slide}>
        <ellipse
          cx={320}
          cy={466}
          rx={20}
          ry={15}
          fill={ROSE}
          opacity={0.3}
          style={{ filter: "blur(6px)" }}
        />
        <ellipse
          cx={390}
          cy={466}
          rx={16}
          ry={15}
          fill={ROSE}
          opacity={0.3}
          style={{ filter: "blur(6px)" }}
        />
      </g>
      {/* Hair parted in the middle, then the scarf's beak */}
      <path
        d="M356 366C318 372 298 400 294 440C286 404 294 362 356 350C420 362 422 404 412 440C408 400 392 374 356 366Z"
        fill={INK}
      />
      <path
        d="M262 440C254 350 300 316 352 314C406 316 446 350 442 440C434 392 404 356 357 366C304 356 272 392 262 440Z"
        fill="#26201e"
      />
      <path d="M357 330L372 364Q357 382 342 364Z" fill="#26201e" />
      <g transform={slide}>
        <g fill="none" stroke={INK} strokeLinecap="round">
          <Eye
            id="l"
            from={[311, 443]}
            to={[341, 446]}
            low={453}
            open={open}
            look={turn}
          />
          <Eye
            id="r"
            from={[371, 446]}
            to={[399, 442]}
            low={453}
            open={open}
            look={turn}
          />
          <path
            d="M309 423Q325 414 341 420M371 420Q386 414 400 421"
            strokeWidth={2}
            opacity={0.65}
          />
          <path
            d="M360 446Q364 466 361 474Q356 479 350 475"
            strokeWidth={1.8}
            opacity={0.5}
          />
        </g>
        <path
          d="M341 494Q349 489 356 492Q363 489 371 493Q356 507 341 494Z"
          fill="#a4483b"
        />
      </g>
    </>
  );
};
