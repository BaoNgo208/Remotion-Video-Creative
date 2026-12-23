import { clamp, minJerk } from "../../characters/human/curves";

export { clamp, drift, lerp, ramp } from "../../characters/human/curves";

export type Pt = readonly [x: number, y: number];

/** Colours of the style. Red marks the one thing to look at, nothing else. */
export const CUT = {
  ink: "#12383f",
  cream: "#fbeecb",
  red: "#e4572e",
  gold: "#f0b04a",
  water: "#7cc7d8",
  cold: "#2f86a3",
  leaf: "#5d9a5b",
} as const;

/** Repeatable random numbers from 0 to 1. */
export const seeded = (seed: number) => {
  let s = (Math.abs(Math.floor(seed)) * 7919 + 13) % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

/** Spots that do not touch each other: pores, grains, cells, bubbles, seeds. */
export const scatter = (o: {
  seed: number;
  count: number;
  /** x0, y0, x1, y1 */
  box: readonly [number, number, number, number];
  min: number;
  max: number;
  gap?: number;
  inside?: (x: number, y: number) => boolean;
}) => {
  const next = seeded(o.seed);
  const [x0, y0, x1, y1] = o.box;
  const out: { x: number; y: number; r: number; turn: number }[] = [];
  for (let n = 0; n < o.count * 16 && out.length < o.count; n++) {
    const x = x0 + (x1 - x0) * next();
    const y = y0 + (y1 - y0) * next();
    const r = o.min + (o.max - o.min) * next() ** 2.6;
    const turn = next() * 80 - 40;
    if (o.inside && !o.inside(x, y)) continue;
    const near = r + (o.gap ?? 2.5);
    if (out.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + near)) continue;
    out.push({ x, y, r, turn });
  }
  return out;
};

/** A loose, curling line that stays in its box. */
export const tangle = (
  seed: number,
  box: readonly [number, number, number, number],
  points = 64,
  step = 6,
): Pt[] => {
  const next = seeded(seed);
  const [x0, y0, x1, y1] = box;
  let x = x0 + (x1 - x0) * next();
  let y = y0 + (y1 - y0) * next();
  let a = next() * Math.PI * 2;
  const bend = (0.1 + 0.07 * next()) * (next() < 0.5 ? -1 : 1);
  return Array.from({ length: points }, (_, i): Pt => {
    a += bend * Math.sin(i * 0.17 + seed) + 0.05;
    x += Math.cos(a) * step;
    y += Math.sin(a) * step;
    if (x > x1 || x < x0) {
      x = clamp(x, x0, x1);
      a = Math.PI - a;
    }
    if (y > y1 || y < y0) {
      y = clamp(y, y0, y1);
      a = -a;
    }
    return [x, y];
  });
};

/** A gently waving line from one point to another. */
export const wave = (
  from: Pt,
  to: Pt,
  points = 64,
  size = 7,
  phase = 0,
): Pt[] => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy) || 1;
  return Array.from({ length: points }, (_, i): Pt => {
    const u = i / (points - 1);
    const off = Math.sin((u * length) / 17.5 + phase) * size;
    return [
      from[0] + dx * u - (dy / length) * off,
      from[1] + dy * u + (dx / length) * off,
    ];
  });
};

/** Morph between two lines with the same number of points. */
export const blend = (a: readonly Pt[], b: readonly Pt[], t: number): Pt[] => {
  const u = minJerk(t);
  return a.map(([x, y], i): Pt => {
    const [p, q] = b[Math.min(i, b.length - 1)];
    return [x + (p - x) * u, y + (q - y) * u];
  });
};

/** The point at share u (0 to 1) of a line's length. */
export const along = (line: readonly Pt[], u: number): Pt => {
  const parts = line
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - line[i][0], p[1] - line[i][1]));
  let left = clamp(u) * parts.reduce((a, b) => a + b, 0);
  for (let i = 0; i < parts.length; i++) {
    if (left <= parts[i] || i === parts.length - 1) {
      const t = parts[i] ? Math.min(1, left / parts[i]) : 0;
      const [a, b] = [line[i], line[i + 1]];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    left -= parts[i];
  }
  return line[0];
};
