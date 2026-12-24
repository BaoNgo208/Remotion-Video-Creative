import React, { useMemo } from "react";
import { interpolate } from "remotion";
import {
  PaperShot,
  cut,
  EmptySpot,
  Paper,
  thienNguyen,
} from "../../../../style/angway/paper-cut";
import { FarCrowd } from "../../../../crowd";
import { lens } from "../../../../style/museum";
import { ARRIVAL, front, middle, newcomer, SPOT } from "./cast";

const BINS = [
  [-72, "#4e7d4a"],
  [-20, "#2f6f8f"],
  [32, "#d89a3a"],
] as const;

/** Community clean-up: full figures in front, paper people far away. */
export const AngwayCrowd: React.FC = () => {
  // Back to front, so nearer people overlap farther ones.
  const cast = useMemo(() => [...middle, ...front, newcomer], []);
  return (
    <PaperShot
      variant={thienNguyen}
      camera={(f) => lens(0, 3.3 - f * 0.002, -1.0, thienNguyen.eye)}
      cast={cast}
      lines={[
        { from: 8, text: "Còn thiếu một người." },
        { from: ARRIVAL.settled, text: "Đủ tay rồi." },
      ]}
      backdrop={(p, frame) => (
        <>
          <g transform={p.plane(-7)}>
            <circle cx={-150} cy={-420} r={40} fill="#ffe3a3" />
            <Paper
              id="hills"
              d="M-700 -150L-420 -300L-220 -200L20 -340L260 -210L480 -290L700 -180V60H-700Z"
              fill={thienNguyen.far}
            />
          </g>
          <g transform={p.plane(-4.6)}>
            <path d="M-600 -60Q0 -90 600 -60V500H-600Z" fill="#a9c47a" />
            <FarCrowd
              seed="far"
              frame={frame}
              count={16}
              from={-360}
              to={360}
              colors={["#6f8f84", "#7d8fa0", "#92806f"]}
            />
          </g>
          <g transform={p.plane(0)}>
            <Paper
              id="ground"
              d={cut(
                [
                  [-400, -6],
                  [400, -6],
                  [400, 220],
                  [-400, 220],
                ],
                "ground",
              )}
              fill={thienNguyen.ground}
            />
          </g>
        </>
      )}
      foreground={(p, frame) => (
        <>
          <g transform={p.plane(SPOT[1])}>
            <EmptySpot
              x={SPOT[0] * 100}
              opacity={interpolate(
                frame,
                [8, 18, ARRIVAL.settled - 20, ARRIVAL.settled],
                [0, 1, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )}
            />
          </g>
          {/* Sorting table in front of the volunteers */}
          <g transform={`${p.plane(0.62)} translate(0 15)`}>
            <Paper id="leg-a" d="M-86 -62h8v64h-8z" fill="#6b4632" />
            <Paper id="leg-b" d="M78 -62h8v64h-8z" fill="#6b4632" />
            <Paper
              id="top"
              d="M-100 -76L100 -79L97 -62L-97 -60Z"
              fill={thienNguyen.wood}
            />
            {BINS.map(([x, fill]) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <Paper
                  id={`bin${x}`}
                  d="M0 -102h40l-5 27h-30z"
                  fill={fill}
                  lift={3}
                />
                <path d="M-2 -105h44v6h-44z" fill={thienNguyen.card} />
              </g>
            ))}
          </g>
        </>
      )}
    />
  );
};
