export type P = readonly [number, number];

const f = (v: number) => v.toFixed(1);

/** Smooth closed or open path through every point. */
export const curve = (points: readonly P[], closed = true) => {
  const n = points.length;
  const at = (i: number) =>
    closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return closed ? `${d}Z` : d;
};

export const INK = "#2a211d";
export const UMBER = "#6d4a34";
export const SKIN = "#e3b88e";
export const ROSE = "#b86a52";
export const BROWN = "#7a4a33";
