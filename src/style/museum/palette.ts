const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Blend two #rrggbb colours; t = 0 keeps `a`. */
export const mix = (a: string, b: string, t: number) => {
  const [x, y] = [channels(a), channels(b)];
  return `#${x
    .map((v, i) =>
      Math.round(v + (y[i] - v) * t)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};

/** Shadows in this style lean to plum and lights to warm cream, never grey. */
export const PLUM = "#2a1530";
export const CREAM = "#ffe9b8";
export const shade = (hex: string, amount = 0.32) => mix(hex, PLUM, amount);
export const light = (hex: string, amount = 0.28) => mix(hex, CREAM, amount);
