import type { Key } from "./curves";
import type { Proportions } from "./types";

export type TorsoTexture = (
  ctx: CanvasRenderingContext2D,
  /** Maps (degrees from front centre, height above the hip) to pixels. */
  at: (degrees: number, height: number) => [number, number],
  size: number,
) => void;

/** Face variation. Scales default to 1 and offsets (metres) to 0. */
export type FaceShape = {
  eyeSize?: number;
  /** How far the upper lid lifts: low values give narrow eyes. */
  eyeOpen?: number;
  /** Added to the distance of each eye from the centre. */
  eyeGap?: number;
  /** Raises the outer corners. */
  eyeTilt?: number;
  /** Fold line above the eye. */
  eyeCrease?: boolean;
  browArch?: number;
  browHeight?: number;
  browThickness?: number;
  /** Raises the outer ends. */
  browTilt?: number;
  noseWidth?: number;
  mouthWidth?: number;
  lipFullness?: number;
  mouthHeight?: number;
  blush?: number;
  freckles?: boolean;
  mole?: readonly [number, number];
  moustache?: string;
};

/** Appearance of one character, independent of its movement. */
export type Look = {
  skin: string;
  skinShade: string;
  ink: string;
  hair: { base: string; light: string; dark: string };
  coat: string;
  coatShade: string;
  trousers: string;
  trousersShade: string;
  shoe: string;
  sole: string;
  cuff?: string;
  /** Standing collar when there is no scarf; defaults to a white shirt. */
  collar?: string;
  scarf?: { base: string; stripe: string };
  /** [height above hip, half width, half depth, forward offset, exponent] */
  torso: readonly Key[];
  paintTorso: TorsoTexture;
  /** [t, across hinge, along bend] radii from shoulder to cuff. */
  sleeve: readonly Key[];
  /** [t, across hinge, along bend] radii from hip to hem. */
  leg: readonly Key[];
  /** Where the visible trouser starts below the hip, under the coat. */
  legTop: number;
  neck: number;
  handScale: number;
  head: {
    /** [height, front, back, half width] */
    contour: readonly Key[];
    nose: number;
    hairContour: readonly Key[];
    /** [height, right edge, left edge] opening of the hair, radians. */
    hairOpening: readonly Key[];
    hairInner: number;
    ears: boolean;
    glasses: boolean;
    beard?: { base: string; light: string };
    lips: string;
    iris: string;
    lashes: number;
    brow: string;
    age: number;
    face?: FaceShape;
  };
  catalogue: boolean;
};

export const FEMALE: Proportions = {
  hipHalf: 0.082,
  thigh: 0.42,
  shin: 0.41,
  ankle: 0.085,
  spine: [0.1, 0.14, 0.232],
  shoulderHalf: 0.158,
  shoulderUp: 0.14,
  upperArm: 0.277,
  foreArm: 0.238,
  neck: 0.085,
  heel: 0.056,
  ball: 0.112,
  toe: 0.182,
};

export const MALE: Proportions = {
  hipHalf: 0.088,
  thigh: 0.438,
  shin: 0.428,
  ankle: 0.088,
  spine: [0.108, 0.15, 0.25],
  shoulderHalf: 0.192,
  shoulderUp: 0.136,
  upperArm: 0.295,
  foreArm: 0.258,
  neck: 0.085,
  heel: 0.062,
  ball: 0.125,
  toe: 0.205,
};

export const speck = (
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string,
  count: number,
  seed: number,
) => {
  // Seeded dry-brush grain so flat cel areas keep a painted surface.
  let s = seed;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  ctx.strokeStyle = color;
  for (let i = 0; i < count; i++) {
    const x = next() * size;
    const y = next() * size;
    ctx.globalAlpha = 0.05 + next() * 0.1;
    ctx.lineWidth = 1 + next() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (next() - 0.5) * 12, y + 14 + next() * 46);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export type Pt = readonly [number, number];

export const shape = (
  ctx: CanvasRenderingContext2D,
  at: (d: number, h: number) => [number, number],
  points: readonly Pt[],
  fill: string | null,
  stroke?: string,
  width = 4,
  close = true,
) => {
  ctx.beginPath();
  points.forEach((q, i) => {
    const [x, y] = at(q[0], q[1]);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  if (close) ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }
};

export const mirror = (points: readonly Pt[]): Pt[] =>
  points.map(([d, h]) => [-d, h]);

export const VISITOR: Look = {
  skin: "#e9b48f",
  skinShade: "#c98666",
  ink: "#33202a",
  hair: { base: "#3a2430", light: "#7a4a4c", dark: "#24151f" },
  coat: "#d99a45",
  coatShade: "#a8662f",
  trousers: "#33466a",
  trousersShade: "#22304e",
  shoe: "#6d3527",
  sole: "#2a1a1c",
  scarf: { base: "#b23a35", stripe: "#e8c9a0" },
  torso: [
    [-0.3, 0.176, 0.142, 0.0, 2.1],
    [-0.2, 0.174, 0.14, -0.002, 2.1],
    [-0.1, 0.17, 0.136, -0.006, 2.1],
    [-0.02, 0.163, 0.13, -0.008, 2.1],
    [0.06, 0.142, 0.112, -0.004, 2.1],
    [0.105, 0.124, 0.098, 0.0, 2.1],
    [0.15, 0.128, 0.101, 0.002, 2.1],
    [0.23, 0.146, 0.114, 0.008, 2.2],
    [0.3, 0.156, 0.114, 0.006, 2.3],
    [0.36, 0.163, 0.1, -0.004, 2.4],
    [0.395, 0.158, 0.09, -0.01, 2.4],
    [0.42, 0.134, 0.08, -0.014, 2.3],
    [0.44, 0.1, 0.07, -0.014, 2.1],
    [0.46, 0.066, 0.06, -0.01, 2],
    [0.478, 0.056, 0.056, -0.006, 2],
  ],
  paintTorso: (ctx, at, size) => {
    ctx.fillStyle = "#d99a45";
    ctx.fillRect(0, 0, size, size);
    speck(ctx, size, "#a8662f", 260, 77);
    speck(ctx, size, "#f1bd6d", 200, 191);
    const line = "#8a4f26";
    // Storm flap, back seam and vent
    shape(
      ctx,
      at,
      [
        [180, 0.44],
        [180, -0.3],
      ],
      null,
      line,
      4,
      false,
    );
    shape(
      ctx,
      at,
      [
        [-180, 0.44],
        [-180, -0.3],
      ],
      null,
      line,
      4,
      false,
    );
    shape(
      ctx,
      at,
      [
        [105, 0.31],
        [140, 0.285],
        [180, 0.275],
      ],
      null,
      line,
      4,
      false,
    );
    shape(
      ctx,
      at,
      [
        [-105, 0.31],
        [-140, 0.285],
        [-180, 0.275],
      ],
      null,
      line,
      4,
      false,
    );
    // Double-breasted overlap
    shape(
      ctx,
      at,
      [
        [-22, 0.36],
        [-24, 0.1],
        [-20, -0.3],
      ],
      null,
      line,
      5,
      false,
    );
    // Lapels
    const lapel: Pt[] = [
      [-4, 0.24],
      [30, 0.35],
      [44, 0.375],
      [36, 0.395],
      [52, 0.41],
      [30, 0.46],
      [6, 0.36],
    ];
    shape(ctx, at, lapel, "#e2a957", line, 4);
    shape(ctx, at, mirror(lapel), "#e2a957", line, 4);
    // Pockets
    for (const s of [1, -1]) {
      shape(
        ctx,
        at,
        [
          [s * 38, 0.0],
          [s * 66, 0.02],
          [s * 69, -0.012],
          [s * 41, -0.032],
        ],
        "#cf8f3d",
        line,
        4,
      );
    }
    // Buttons
    for (const d of [-14, 14]) {
      for (const h of [0.2, 0.035, -0.06]) {
        const [x, y] = at(d, h);
        ctx.fillStyle = "#6d3527";
        ctx.beginPath();
        ctx.ellipse(x, y, 11, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#b5714a";
        ctx.beginPath();
        ctx.ellipse(x - 2, y - 3, 4, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Belt
    const [, top] = at(0, 0.128);
    const [, bottom] = at(0, 0.084);
    ctx.fillStyle = "#c07f35";
    ctx.fillRect(0, top, size, bottom - top);
    ctx.fillStyle = line;
    ctx.fillRect(0, top - 2, size, 4);
    ctx.fillRect(0, bottom - 2, size, 4);
    shape(
      ctx,
      at,
      [
        [-11, 0.136],
        [11, 0.136],
        [11, 0.076],
        [-11, 0.076],
      ],
      null,
      "#6d3527",
      9,
    );
    shape(
      ctx,
      at,
      [
        [12, 0.122],
        [27, 0.09],
        [30, -0.05],
        [22, -0.06],
        [16, 0.08],
      ],
      "#c98a3b",
      line,
      4,
    );
    // Cloth tension from the belt
    for (const d of [-150, -120, -85, -52, 58, 88, 125, 155]) {
      shape(
        ctx,
        at,
        [
          [d, 0.075],
          [d + 3, 0.02],
          [d + 2, -0.05],
        ],
        null,
        "rgba(138,79,38,.55)",
        4,
        false,
      );
      shape(
        ctx,
        at,
        [
          [d + 8, 0.14],
          [d + 5, 0.185],
        ],
        null,
        "rgba(138,79,38,.5)",
        4,
        false,
      );
    }
    const [, hem] = at(0, -0.285);
    ctx.fillStyle = "rgba(138,79,38,.6)";
    ctx.fillRect(0, hem, size, 4);
  },
  sleeve: [
    [0, 0.05, 0.052],
    [0.25, 0.047, 0.05],
    [0.52, 0.042, 0.044],
    [0.75, 0.04, 0.041],
    [1, 0.039, 0.039],
  ],
  leg: [
    [0, 0.082, 0.088],
    [0.25, 0.076, 0.082],
    [0.5, 0.058, 0.062],
    [0.7, 0.052, 0.057],
    [1, 0.049, 0.054],
  ],
  legTop: 0.17,
  neck: 0.043,
  handScale: 0.98,
  head: {
    contour: [
      [-0.124, 0.034, 0.006, 0.008],
      [-0.121, 0.052, -0.008, 0.02],
      [-0.112, 0.068, -0.028, 0.034],
      [-0.099, 0.074, -0.043, 0.046],
      [-0.085, 0.073, -0.054, 0.0555],
      [-0.072, 0.076, -0.062, 0.062],
      [-0.06, 0.078, -0.068, 0.0665],
      [-0.045, 0.078, -0.076, 0.0705],
      [-0.02, 0.079, -0.088, 0.0745],
      [0.0, 0.079, -0.095, 0.0755],
      [0.018, 0.084, -0.1, 0.0755],
      [0.04, 0.086, -0.103, 0.075],
      [0.065, 0.08, -0.102, 0.071],
      [0.09, 0.062, -0.092, 0.06],
      [0.107, 0.04, -0.072, 0.043],
      [0.117, 0.014, -0.046, 0.025],
      [0.121, -0.01, -0.024, 0.006],
    ],
    nose: 0.021,
    hairContour: [
      [-0.122, 0.07, -0.088, 0.077],
      [-0.112, 0.08, -0.101, 0.088],
      [-0.085, 0.088, -0.113, 0.0945],
      [-0.04, 0.094, -0.121, 0.0955],
      [0.0, 0.098, -0.124, 0.0945],
      [0.035, 0.101, -0.124, 0.0925],
      [0.065, 0.097, -0.121, 0.089],
      [0.095, 0.083, -0.111, 0.08],
      [0.118, 0.059, -0.091, 0.064],
      [0.131, 0.03, -0.062, 0.041],
      [0.137, -0.006, -0.026, 0.008],
    ],
    hairOpening: [
      [-0.13, -1.0, 1.0],
      [-0.06, -1.08, 1.08],
      [0.0, -1.1, 1.06],
      [0.018, -1.08, 0.86],
      [0.034, -1.0, 0.45],
      [0.052, -0.86, 0.02],
      [0.068, -0.66, -0.25],
      [0.08, -0.45, -0.44],
    ],
    hairInner: 0.02,
    ears: false,
    glasses: false,
    lips: "#b4504a",
    iris: "#4a2a1c",
    lashes: 1,
    brow: "#3a2430",
    age: 0,
  },
  catalogue: false,
};

export const CURATOR: Look = {
  skin: "#dda682",
  skinShade: "#b87a5c",
  ink: "#1f2030",
  hair: { base: "#a9a6a8", light: "#dcd9d4", dark: "#77747c" },
  coat: "#2f5d62",
  coatShade: "#1f4148",
  trousers: "#575060",
  trousersShade: "#3b3644",
  shoe: "#33262a",
  sole: "#15131a",
  cuff: "#f1ead9",
  torso: [
    [-0.13, 0.186, 0.146, 0.0, 2.2],
    [-0.08, 0.183, 0.145, -0.002, 2.2],
    [-0.02, 0.177, 0.141, -0.002, 2.2],
    [0.06, 0.166, 0.134, 0.004, 2.2],
    [0.12, 0.161, 0.13, 0.008, 2.2],
    [0.2, 0.17, 0.13, 0.008, 2.3],
    [0.29, 0.187, 0.13, 0.004, 2.4],
    [0.37, 0.198, 0.118, -0.004, 2.5],
    [0.415, 0.2, 0.108, -0.012, 2.5],
    [0.445, 0.176, 0.094, -0.016, 2.3],
    [0.47, 0.122, 0.08, -0.016, 2.1],
    [0.49, 0.08, 0.07, -0.012, 2],
    [0.512, 0.066, 0.066, -0.006, 2],
  ],
  paintTorso: (ctx, at, size) => {
    ctx.fillStyle = "#2f5d62";
    ctx.fillRect(0, 0, size, size);
    speck(ctx, size, "#1f4148", 260, 31);
    speck(ctx, size, "#4d8280", 160, 57);
    const line = "#17323a";
    // Shirt and tie in the jacket opening
    shape(
      ctx,
      at,
      [
        [-34, 0.52],
        [34, 0.52],
        [32, 0.44],
        [2, 0.13],
        [-2, 0.13],
        [-32, 0.44],
      ],
      "#f1ead9",
      line,
      4,
    );
    shape(
      ctx,
      at,
      [
        [-9, 0.49],
        [9, 0.49],
        [6, 0.455],
        [11, 0.24],
        [2, 0.14],
        [-2, 0.14],
        [-11, 0.24],
        [-6, 0.455],
      ],
      "#a8423a",
      "#6b2529",
      3,
    );
    const lapel: Pt[] = [
      [1, 0.125],
      [38, 0.35],
      [54, 0.39],
      [44, 0.405],
      [60, 0.425],
      [44, 0.5],
      [30, 0.47],
      [27, 0.39],
    ];
    shape(ctx, at, lapel, "#386d70", line, 4);
    shape(ctx, at, mirror(lapel), "#386d70", line, 4);
    shape(
      ctx,
      at,
      [
        [2, 0.125],
        [4, 0.0],
        [16, -0.13],
      ],
      null,
      line,
      5,
      false,
    );
    for (const h of [0.095, 0.02]) {
      const [x, y] = at(-5, h);
      ctx.fillStyle = "#d3a45c";
      ctx.beginPath();
      ctx.ellipse(x, y, 9, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const s of [1, -1]) {
      shape(
        ctx,
        at,
        [
          [s * 36, 0.01],
          [s * 72, 0.018],
          [s * 72, -0.012],
          [s * 36, -0.02],
        ],
        "#2a555a",
        line,
        4,
      );
    }
    // Pocket square, back seam and vent, drag folds
    shape(
      ctx,
      at,
      [
        [52, 0.335],
        [58, 0.362],
        [64, 0.35],
        [69, 0.368],
        [72, 0.335],
      ],
      "#e8c67c",
      line,
      3,
    );
    shape(
      ctx,
      at,
      [
        [180, 0.47],
        [180, -0.13],
      ],
      null,
      line,
      4,
      false,
    );
    shape(
      ctx,
      at,
      [
        [-180, 0.47],
        [-180, -0.13],
      ],
      null,
      line,
      4,
      false,
    );
    for (const d of [-140, -108, 108, 142]) {
      shape(
        ctx,
        at,
        [
          [d, 0.3],
          [d + 4, 0.2],
          [d, 0.11],
        ],
        null,
        "rgba(23,50,58,.5)",
        4,
        false,
      );
    }
  },
  sleeve: [
    [0, 0.054, 0.058],
    [0.25, 0.055, 0.058],
    [0.52, 0.05, 0.052],
    [0.75, 0.046, 0.048],
    [1, 0.044, 0.044],
  ],
  leg: [
    [0, 0.09, 0.098],
    [0.25, 0.086, 0.092],
    [0.5, 0.07, 0.074],
    [0.7, 0.064, 0.069],
    [1, 0.06, 0.068],
  ],
  legTop: 0.05,
  neck: 0.054,
  handScale: 1.1,
  head: {
    contour: [
      [-0.136, 0.04, 0.012, 0.01],
      [-0.131, 0.064, -0.008, 0.028],
      [-0.12, 0.084, -0.026, 0.045],
      [-0.103, 0.089, -0.042, 0.058],
      [-0.086, 0.085, -0.055, 0.066],
      [-0.072, 0.084, -0.064, 0.07],
      [-0.058, 0.084, -0.07, 0.0735],
      [-0.042, 0.081, -0.077, 0.0755],
      [-0.02, 0.081, -0.088, 0.078],
      [0.0, 0.08, -0.096, 0.079],
      [0.02, 0.088, -0.101, 0.079],
      [0.045, 0.087, -0.104, 0.0785],
      [0.07, 0.079, -0.103, 0.075],
      [0.094, 0.06, -0.093, 0.064],
      [0.111, 0.038, -0.073, 0.047],
      [0.121, 0.012, -0.046, 0.027],
      [0.126, -0.012, -0.026, 0.006],
    ],
    nose: 0.027,
    hairContour: [
      [-0.076, 0.07, -0.07, 0.066],
      [-0.055, 0.08, -0.086, 0.077],
      [-0.03, 0.086, -0.099, 0.084],
      [0.0, 0.09, -0.108, 0.0875],
      [0.03, 0.094, -0.114, 0.0885],
      [0.06, 0.096, -0.116, 0.0865],
      [0.09, 0.088, -0.109, 0.079],
      [0.114, 0.066, -0.091, 0.064],
      [0.13, 0.036, -0.062, 0.043],
      [0.138, -0.004, -0.026, 0.008],
    ],
    hairOpening: [
      [-0.08, -2.35, 2.35],
      [-0.035, -2.1, 2.1],
      [-0.018, -1.98, 1.98],
      [-0.006, -1.32, 1.32],
      [0.02, -1.2, 1.2],
      [0.045, -1.12, 1.1],
      [0.066, -1.0, 0.92],
      [0.08, -0.78, 0.6],
      [0.092, -0.4, 0.05],
      [0.1, -0.2, -0.19],
    ],
    hairInner: 0.012,
    ears: true,
    glasses: true,
    beard: { base: "#a9a6a8", light: "#d6d2cc" },
    lips: "#a35d50",
    iris: "#33434a",
    lashes: 0.55,
    brow: "#8d898d",
    age: 1,
  },
  catalogue: true,
};
