/**
 * A slender hand seen from the back. Wrist at (0, 0), fingers pointing up:
 * close together, tapering, each with a slight bend of its own.
 */
import React, { createContext, useContext } from "react";
import { brush, curve, SUMI, type P } from "./ink";

const Skin = createContext("#f2e3c8");

/** Tapered finger; its base is left open so it grows out of the palm. */
const Finger: React.FC<{
  p: [P, P, P];
  /** The same finger with the hand held out. */
  out: [P, P, P];
  open: number;
  w: number;
  tip: number;
}> = ({ p, out, open, w, tip }) => {
  const skin = useContext(Skin);
  const [a, b, c] = p.map(
    (q, i): P => [
      q[0] + (out[i][0] - q[0]) * open,
      q[1] + (out[i][1] - q[1]) * open,
    ],
  );
  const side = (q: P, r: P, width: number, s: 1 | -1): P => {
    const l = Math.hypot(r[0] - q[0], r[1] - q[1]);
    return [
      q[0] - ((r[1] - q[1]) / l) * width * s,
      q[1] + ((r[0] - q[0]) / l) * width * s,
    ];
  };
  const l = Math.hypot(c[0] - b[0], c[1] - b[1]);
  const end: P = [
    c[0] + ((c[0] - b[0]) / l) * tip * 0.9,
    c[1] + ((c[1] - b[1]) / l) * tip * 0.9,
  ];
  const far: P = [c[0] + c[0] - b[0], c[1] + c[1] - b[1]];
  const outline: P[] = [
    side(a, b, w / 2, 1),
    side(b, c, w * 0.46, 1),
    side(c, far, tip / 2, 1),
    end,
    side(c, far, tip / 2, -1),
    side(b, c, w * 0.46, -1),
    side(a, b, w / 2, -1),
  ];
  return (
    <g>
      <path d={curve(outline)} fill={skin} />
      <path
        d={curve(outline)}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

export const Hand: React.FC<{ open: number; flat?: string }> = ({
  open,
  flat,
}) => {
  const skin = flat ?? "#f2e3c8";
  return (
    <Skin.Provider value={skin}>
      <g color={flat ?? SUMI}>
        <Finger
          p={[
            [-9, -29],
            [-13, -42],
            [-13.5, -53],
          ]}
          out={[
            [-9, -29],
            [-14, -42],
            [-17.5, -52],
          ]}
          open={open}
          w={6.6}
          tip={3.8}
        />
        <Finger
          p={[
            [8, -30],
            [8.5, -48],
            [5.5, -62],
          ]}
          out={[
            [8, -30],
            [9, -49],
            [8, -65],
          ]}
          open={open}
          w={7.4}
          tip={4}
        />
        <Finger
          p={[
            [-4, -32],
            [-7, -49],
            [-8, -63],
          ]}
          out={[
            [-4, -32],
            [-7.8, -50],
            [-10.8, -63],
          ]}
          open={open}
          w={7}
          tip={4}
        />
        <Finger
          p={[
            [2, -33],
            [0.5, -52],
            [-2, -68],
          ]}
          out={[
            [2, -33],
            [0.6, -52.5],
            [-2.6, -68.5],
          ]}
          open={open}
          w={7.4}
          tip={4}
        />
        {/* Back of the hand, running down into the wrist */}
        <path
          d={curve(
            [
              [-8, 16],
              [-8, 0],
              [-11.5, -14],
              [-12.4, -29],
              [-4, -34],
              [5, -35],
              [11.6, -30],
              [13, -16],
              [9, 0],
              [8, 16],
            ],
            true,
          )}
          fill={skin}
        />
        <Finger
          p={[
            [9, -11],
            [15.5, -24],
            [14, -39],
          ]}
          out={[
            [9, -11],
            [15.5, -23],
            [15.5, -38],
          ]}
          open={open}
          w={7}
          tip={4.2}
        />
        <path
          d={curve(
            [
              [4, 0],
              [6, -12],
              [10, -19],
              [13, -12],
              [9, 2],
            ],
            true,
          )}
          fill={skin}
        />
        <path
          d={brush(
            [
              [-8, 14],
              [-8, 0],
              [-11.5, -14],
              [-12.4, -30],
            ],
            2,
          )}
          fill="currentColor"
        />
        <path
          d={brush(
            [
              [8.5, 14],
              [9, 0],
              [12.6, -11],
            ],
            2,
          )}
          fill="currentColor"
        />
        {/* Web of the thumb and two knuckle touches */}
        <path
          d={brush(
            [
              [5.6, -15],
              [8.6, -21],
              [11.6, -25],
            ],
            1.3,
          )}
          fill="currentColor"
        />
        <path
          d={brush(
            [
              [-6, -31],
              [-4, -28.5],
              [-3, -26],
            ],
            1,
          )}
          fill="currentColor"
        />
        <path
          d={brush(
            [
              [0.5, -32],
              [2, -29],
              [2.6, -26],
            ],
            1,
          )}
          fill="currentColor"
        />
      </g>
    </Skin.Provider>
  );
};
