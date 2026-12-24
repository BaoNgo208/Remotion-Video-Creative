import { random } from "remotion";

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

/** Halftone: staggered dots whose radius comes from `size(x, y)`. */
export const halftone = (
  [x0, y0, w, h]: readonly [number, number, number, number],
  step: number,
  size: (x: number, y: number) => number,
) => {
  let d = "";
  for (let row = 0; row * step * 0.5 <= h; row++) {
    for (let col = 0; col * step <= w; col++) {
      const x = x0 + col * step + (row % 2 ? step / 2 : 0);
      const y = y0 + row * step * 0.5;
      const r = size(x, y);
      if (r > 0.3) {
        d += `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`;
      }
    }
  }
  return d;
};

/** Eggshell inlay: small irregular tiles with thin gaps between them. */
export const shell = (
  [x0, y0, w, h]: readonly [number, number, number, number],
  step: number,
  seed: string,
) => {
  const node = (i: number, j: number): P => [
    x0 + (i + (random(`${seed}x${i}-${j}`) - 0.5) * 0.75) * step,
    y0 + (j + (random(`${seed}y${i}-${j}`) - 0.5) * 0.75) * step,
  ];
  let d = "";
  for (let i = 0; i < w / step; i++) {
    for (let j = 0; j < h / step; j++) {
      const q = [
        node(i, j),
        node(i + 1, j),
        node(i + 1, j + 1),
        node(i, j + 1),
      ];
      const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
      const cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const s = q.map(
        ([x, y]) => `${f(cx + (x - cx) * 0.88)} ${f(cy + (y - cy) * 0.88)}`,
      );
      d +=
        random(`${seed}s${i}-${j}`) > 0.5
          ? `M${s[0]}L${s[1]}L${s[2]}ZM${s[0]}L${s[2]}L${s[3]}Z`
          : `M${s.join("L")}Z`;
    }
  }
  return d;
};
