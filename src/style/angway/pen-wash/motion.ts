export type P = readonly [number, number];
/** Seconds first, then the values at that moment. */
export type Keys = readonly (readonly [number, ...number[]])[];

export const clamp = (v: number, lo = 0, hi = 1) =>
  Math.max(lo, Math.min(hi, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const mix = (a: P, b: P, k: number): P => [
  lerp(a[0], b[0], k),
  lerp(a[1], b[1], k),
];
/** Smooth 0 to 1 between two times. */
export const ramp = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from));
  return k * k * (3 - 2 * k);
};

/**
 * Smooth curve through all keys that never overshoots them. Movement flows
 * through keys on the way and rests only where a value turns or repeats.
 */
export const track = (t: number, keys: Keys): number[] => {
  const first = keys[0];
  const last = keys[keys.length - 1];
  if (t <= first[0]) return first.slice(1);
  if (t >= last[0]) return last.slice(1);
  let i = 0;
  while (t > keys[i + 1][0]) i++;
  const slope = (n: number, c: number) =>
    n < 0 || n > keys.length - 2
      ? 0
      : (keys[n + 1][c] - keys[n][c]) / (keys[n + 1][0] - keys[n][0]);
  const span = (n: number) => keys[n + 1][0] - keys[n][0];
  const tangent = (n: number, c: number) => {
    const a = slope(n - 1, c);
    const b = slope(n, c);
    if (a * b <= 0) return 0;
    const w1 = 2 * span(n) + span(n - 1);
    const w2 = span(n) + 2 * span(n - 1);
    return (w1 + w2) / (w1 / a + w2 / b);
  };
  const h = span(i);
  const k = (t - keys[i][0]) / h;
  return first.slice(1).map((_, n) => {
    const c = n + 1;
    return (
      (2 * k ** 3 - 3 * k ** 2 + 1) * keys[i][c] +
      (k ** 3 - 2 * k ** 2 + k) * h * tangent(i, c) +
      (3 * k ** 2 - 2 * k ** 3) * keys[i + 1][c] +
      (k ** 3 - k ** 2) * h * tangent(i + 1, c)
    );
  });
};
