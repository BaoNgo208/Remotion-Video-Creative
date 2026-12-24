/** Splines and calligraphic lines for woodblock-style drawing. */
export type P = readonly [number, number];

export const SUMI = "#1f1a1c";
export const RED = "#b5422e";
export const OCHRE = "#c9984a";
export const CREAM = "#efe0bd";
export const SKIN = "#f2e3c8";
export const SHADOW = "#3a2a26";

const f = (v: number) => v.toFixed(1);

/** Smooth path through every point. */
export const curve = (points: readonly P[], closed = false) => {
  const c = points.length;
  const at = (i: number) =>
    closed ? points[(i + c) % c] : points[Math.max(0, Math.min(c - 1, i))];
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < (closed ? c : c - 1); i++) {
    const [a, b, e, g] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(b[0] + (e[0] - a[0]) / 6)} ${f(b[1] + (e[1] - a[1]) / 6)} ${f(e[0] - (g[0] - b[0]) / 6)} ${f(e[1] - (g[1] - b[1]) / 6)} ${f(e[0])} ${f(e[1])}`;
  }
  return closed ? `${d}Z` : d;
};

const sample = (points: readonly P[], steps: number): P[] => {
  const out: P[] = [];
  const last = points.length - 1;
  const at = (i: number) => points[Math.max(0, Math.min(last, i))];
  for (let i = 0; i < last; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const mix = (j: 0 | 1) =>
        0.5 *
        (2 * b[j] +
          (c[j] - a[j]) * t +
          (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t +
          (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t * t * t);
      out.push([mix(0), mix(1)]);
    }
  }
  out.push(points[last]);
  return out;
};

/**
 * A brush line: enters fine, swells, leaves fine. `heavy` (0 to 1) is where
 * the brush presses hardest.
 */
export const brush = (points: readonly P[], width: number, heavy = 0.45) => {
  const line = sample(points, 10);
  const left: string[] = [];
  const right: string[] = [];
  line.forEach((q, i) => {
    const a = line[Math.max(0, i - 1)];
    const b = line[Math.min(line.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const t = i / (line.length - 1);
    const u = t < heavy ? t / heavy : (1 - t) / (1 - heavy);
    const w = (width / 2) * (0.16 + 0.84 * Math.sin((u * Math.PI) / 2) ** 0.8);
    const x = (-(b[1] - a[1]) / l) * w;
    const y = ((b[0] - a[0]) / l) * w;
    left.push(`${f(q[0] + x)} ${f(q[1] + y)}`);
    right.unshift(`${f(q[0] - x)} ${f(q[1] - y)}`);
  });
  return `M${left.join("L")}L${right.join("L")}Z`;
};
