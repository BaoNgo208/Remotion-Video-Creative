/**
 * The seller, moving. The engine supplies joints through `figureAt`; the planes
 * are the still drawing's own. Drawn in the still's pixels, facing right, behind
 * a table whose top is at y = 940.
 */
import React from "react";
import { Fist, HEEL, RimHand, Scoop } from "./Hands";
import { C } from "./palette";
import {
  add,
  bend,
  type Figure,
  gripAt,
  mix,
  type P,
  sleeve,
  spin,
  unit,
  warpPath,
} from "./rig";

const at = ([x, y]: P) => `translate(${x.toFixed(1)} ${y.toFixed(1)})`;

export const Worker: React.FC<{
  figure: Figure;
  /** Angle of the scoop: 0 points right, 90 straight down. */
  tilt: number;
  /** Ice in the scoop, 0 to 1. */
  load: number;
  /** Point on a rim the far hand holds; draw `RimFingers` there afterwards. */
  hold: P;
  /** Eye closed, 0 to 1. */
  blink?: number;
}> = ({ figure, tilt, load, hold, blink = 0 }) => {
  const body = (d: string) => warpPath(d, figure.body);
  const near = figure.arm("R");
  const arm = sleeve(near, [55, 47, 29]);
  // The shaded back starts where the sleeve leaves it: high when the arm is
  // forward, low when it hangs.
  const [armX] = unit([
    near.elbow[0] - near.shoulder[0],
    near.elbow[1] - near.shoulder[1],
  ]);
  const back = 780 - 110 * Math.max(0, Math.min(1, (armX + 0.05) / 0.4));
  const farShoulder = figure.arm("L").shoulder;
  const farWrist: P = [hold[0] - 40, hold[1] - 34];
  const far = sleeve(
    {
      shoulder: farShoulder,
      elbow: bend(farShoulder, farWrist, 160, 160),
      wrist: farWrist,
    },
    [40, 34, 24],
  );
  const grip = gripAt(near, tilt);
  const heel = HEEL.map((q) => add(grip, spin(q, [0, 0], tilt)));
  const cuff = arm.cuff.map((q) => mix(near.wrist, q, 0.72));
  const farCuff = far.cuff.map((q) => mix(farWrist, q, 0.72));
  const quad = (points: P[]) =>
    `M${points.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join("L")}Z`;
  return (
    <>
      {/* Far arm steadies the bucket */}
      <path d={far.whole} fill={C.wine} stroke={C.wine} strokeWidth={1.5} />
      <path
        d={quad([
          farCuff[1],
          farCuff[0],
          [hold[0] - 22, hold[1] + 2],
          [hold[0] + 6, hold[1] - 28],
        ])}
        fill={C.tan}
      />
      <g transform={at(hold)}>
        <RimHand />
      </g>

      {/* Neck and torso */}
      <path d={body("M292 500L352 500L356 590L280 598Z")} fill={C.tan} />
      <path
        d={body(
          `M286 566Q196 578 188 668L188 ${back}L204 1000H438L426 680Q420 590 356 562L330 600Z`,
        )}
        fill={C.coral}
      />
      <path
        d={body(`M188 ${back}L290 ${back + 90}L372 720L388 1000H204Z`)}
        fill={C.red}
      />
      <path
        d={body("M356 562Q420 590 426 680L438 1000H372L388 700Z")}
        fill={C.wine}
      />
      <path
        d={body("M286 566L330 600L356 562L366 580L332 630L272 580Z")}
        fill={C.cream}
      />
      <path
        d={body("M318 690H424L438 1000H240Q262 790 318 690Z")}
        fill={C.green}
      />
      <path d={body("M382 690H424L438 1000H392Z")} fill={C.pine} />
      <path d={body("M318 690L286 574L298 570L334 690Z")} fill={C.pine} />

      {/* Head: one rigid piece */}
      <g transform={figure.head}>
        <path
          d="M286 400H396L398 446L418 480L399 487L402 499L396 505L399 517Q396 545 366 546H330L286 510Z"
          fill={C.skin}
        />
        <path
          d="M366 546H330L318 520Q362 526 399 517Q396 545 366 546Z"
          fill={C.tan}
        />
        <path d="M396 505L376 502L402 499Z" fill={C.wine} />
        <path
          d={`M364 452Q376 ${443 + blink * 12} 390 450L388 456Q376 ${452 + blink * 8} 364 452Z`}
          fill={C.hair}
        />
        <path d="M362 431L392 432V437L362 436Z" fill={C.hair} />
        <circle cx={360} cy={482} r={13} fill={C.red} opacity={0.35} />
        <path
          d="M262 396H346Q350 440 334 470Q340 520 322 556Q276 566 244 540Q262 470 262 396Z"
          fill={C.hair}
        />
        <path d="M322 298L470 404Q340 444 188 430Z" fill={C.cream} />
        <path d="M322 298L470 404Q412 424 340 430Z" fill={C.amber} />
      </g>

      {/* Near arm: one plane, continuous with the shoulder */}
      <path d={quad([cuff[0], cuff[1], heel[1], heel[0]])} fill={C.skin} />
      <g transform={`${at(grip)} rotate(${tilt.toFixed(1)})`}>
        <Scoop load={load} />
        <Fist />
      </g>
      <path d={arm.whole} fill={C.coral} />
      <path d={arm.shade} fill={C.red} />
    </>
  );
};
