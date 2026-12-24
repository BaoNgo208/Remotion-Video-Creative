import React from "react";
import { random } from "remotion";

/**
 * Distant people as cut-paper shapes: cheap, so use as many as the shot needs.
 * Draw inside a scenery plane (centimetres, Y down from the floor line).
 */
export const FarCrowd: React.FC<{
  seed: string;
  frame: number;
  count: number;
  from: number;
  to: number;
  /** Two or three muted colours close to the backdrop. */
  colors: readonly string[];
}> = ({ seed, frame, count, from, to, colors }) => (
  <g>
    {Array.from({ length: count }, (_, i) => {
      const r = (key: string) => random(`${seed}-${i}-${key}`);
      const x = from + ((i + 0.2 + r("x") * 0.6) / count) * (to - from);
      const height = 148 + r("h") * 28;
      const wide = 17 + r("w") * 7;
      const bob = Math.sin(frame / (14 + r("s") * 10) + r("p") * 6) * 1.2;
      const fill = colors[Math.floor(r("c") * colors.length)];
      const neck = -height + 30;
      return (
        <g
          key={i}
          transform={`translate(${x} 0)`}
          style={{ filter: "drop-shadow(3px 3px 2px rgba(20,12,30,0.3))" }}
        >
          <path
            d={`M${-wide * 0.6} 0V-70H${wide * 0.6}V0H4V-55H-4V0Z`}
            fill={fill}
          />
          <path
            d={`M${-wide * 0.75} -66L${-wide} ${neck + 14}Q${-wide} ${neck} 0 ${neck}Q${wide} ${neck} ${wide} ${neck + 14}L${wide * 0.75} -66Z`}
            fill={fill}
            transform={`translate(0 ${bob})`}
          />
          <ellipse
            cx={bob * 0.8}
            cy={-height + 16 + bob}
            rx={11}
            ry={13}
            fill={fill}
          />
          {r("hat") > 0.75 && (
            <path
              d={`M${-22 + bob} ${-height + 9}L${bob} ${-height - 8}L${22 + bob} ${-height + 9}Z`}
              fill={fill}
            />
          )}
        </g>
      );
    })}
  </g>
);
