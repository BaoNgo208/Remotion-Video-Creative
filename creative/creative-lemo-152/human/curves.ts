/**
 * Deterministic curve toolkit used by the character rig.
 * Everything here is a pure function of its inputs.
 */

export const clamp = (v: number, lo = 0, hi = 1) =>
  Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const DEG = Math.PI / 180;

/** Minimum-jerk ramp: the velocity profile of voluntary human reaches. */
export const minJerk = (t: number) => {
  const u = clamp(t);
  return u * u * u * (10 - 15 * u + 6 * u * u);
};

export const ramp = (frame: number, from: number, to: number) =>
  minJerk((frame - from) / (to - from));

/** Cubic Hermite segment on u in [0, 1]. */
export const hermite = (
  p0: number,
  m0: number,
  p1: number,
  m1: number,
  u: number,
) => {
  const u2 = u * u;
  const u3 = u2 * u;
  return (
    (2 * u3 - 3 * u2 + 1) * p0 +
    (u3 - 2 * u2 + u) * m0 +
    (-2 * u3 + 3 * u2) * p1 +
    (u3 - u2) * m1
  );
};

export type Key = readonly [frame: number, ...values: number[]];
export type Curve = (frame: number) => number[];

/**
 * C2 natural cubic spline through irregular keys: continuous acceleration, so
 * mass never changes velocity instantly. Holds its end values outside.
 */
export const splineC2 = (keys: readonly Key[]): Curve => {
  const n = keys.length;
  const dims = keys[0].length - 1;
  const t = keys.map((k) => k[0]);
  const second: number[][] = [];
  for (let d = 1; d <= dims; d++) {
    const y = keys.map((k) => k[d]);
    const m = new Array<number>(n).fill(0);
    const c = new Array<number>(n).fill(0);
    const r = new Array<number>(n).fill(0);
    // Clamped (zero-velocity) end at the last key, natural at the first.
    for (let i = 1; i < n; i++) {
      const last = i === n - 1;
      const h0 = t[i] - t[i - 1];
      const h1 = last ? 0 : t[i + 1] - t[i];
      const b = 2 * (h0 + h1);
      const slope0 = (y[i] - y[i - 1]) / h0;
      const rhs = 6 * ((last ? 0 : (y[i + 1] - y[i]) / h1) - slope0);
      const w = b - h0 * c[i - 1];
      c[i] = h1 / w;
      r[i] = (rhs - h0 * r[i - 1]) / w;
    }
    for (let i = n - 1; i >= 0; i--) {
      m[i] = r[i] - c[i] * (i < n - 1 ? m[i + 1] : 0);
    }
    second.push(m);
  }
  return (frame) => {
    if (frame <= t[0]) return keys[0].slice(1) as number[];
    if (frame >= t[n - 1]) return keys[n - 1].slice(1) as number[];
    let i = 0;
    while (frame > t[i + 1]) i++;
    const h = t[i + 1] - t[i];
    const a = (t[i + 1] - frame) / h;
    const b = (frame - t[i]) / h;
    return second.map(
      (m, d) =>
        a * keys[i][d + 1] +
        b * keys[i + 1][d + 1] +
        (((a * a * a - a) * m[i] + (b * b * b - b) * m[i + 1]) * h * h) / 6,
    );
  };
};

/**
 * Monotone (Fritsch–Carlson) Hermite curve: smooth keyframes that never
 * overshoot, for acting channels that hold between moves.
 */
export const keyed = (keys: readonly Key[]): Curve => {
  const n = keys.length;
  const dims = keys[0].length - 1;
  const t = keys.map((k) => k[0]);
  const slopes: number[][] = [];
  for (let d = 1; d <= dims; d++) {
    const s: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      s.push((keys[i + 1][d] - keys[i][d]) / (t[i + 1] - t[i]));
    }
    slopes.push(
      keys.map((_, i) => {
        if (i === 0 || i === n - 1) return 0;
        if (s[i - 1] * s[i] <= 0) return 0;
        const h0 = t[i] - t[i - 1];
        const h1 = t[i + 1] - t[i];
        const w1 = 2 * h1 + h0;
        const w2 = h1 + 2 * h0;
        return (w1 + w2) / (w1 / s[i - 1] + w2 / s[i]);
      }),
    );
  }
  return (frame) => {
    if (frame <= t[0]) return keys[0].slice(1) as number[];
    if (frame >= t[n - 1]) return keys[n - 1].slice(1) as number[];
    let i = 0;
    while (frame > t[i + 1]) i++;
    const h = t[i + 1] - t[i];
    const u = (frame - t[i]) / h;
    return slopes.map((m, d) =>
      hermite(keys[i][d + 1], m[i] * h, keys[i + 1][d + 1], m[i + 1] * h, u),
    );
  };
};

/** Gaussian smoothing of a baked channel. */
export const smoothChannel = (values: number[], sigma: number) => {
  const radius = Math.ceil(sigma * 3);
  return values.map((_, i) => {
    let sum = 0;
    let weight = 0;
    for (let k = -radius; k <= radius; k++) {
      const w = Math.exp((-k * k) / (2 * sigma * sigma));
      sum += w * values[clamp(i + k, 0, values.length - 1)];
      weight += w;
    }
    return sum / weight;
  });
};

/** Smooth band-limited drift for breathing-scale life, without randomness. */
export const drift = (frame: number, seed: number) =>
  (Math.sin(frame * 0.031 + seed * 1.7) +
    0.6 * Math.sin(frame * 0.0527 + seed * 4.1) +
    0.35 * Math.sin(frame * 0.0873 + seed * 2.3)) /
  1.95;
