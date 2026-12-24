import React from "react";

export const DARK = "#140d24";
export const RIM = "#ffd98a";

/**
 * A solid shadow with a lit rim: the shape is drawn twice, first lit, then dark
 * and pushed away from the lamp. `dx` is -4 when the lamp is to the right of
 * the figure, 4 when it is to the left, 0 when it is behind.
 */
export const Shadow: React.FC<{ dx: number; children: React.ReactNode }> = ({
  dx,
  children,
}) => (
  <g>
    <g fill={RIM} stroke={RIM}>
      {children}
    </g>
    <g fill={DARK} stroke={DARK} transform={`translate(${dx} 3)`}>
      {children}
    </g>
  </g>
);
