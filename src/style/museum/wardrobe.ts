import type { Key } from "../../characters/human";
import {
  CURATOR,
  FEMALE,
  MALE,
  type Look,
  mirror,
  type Pt,
  shape,
  speck,
  VISITOR,
} from "../../characters/human/look";
import { light, mix, PLUM, shade } from "./palette";

export type Outfit = {
  build: "female" | "male";
  garment: "shirt" | "sweater" | "jacket" | "coat" | "apron";
  /** Main garment colour. */
  main: string;
  /** Shirt under a jacket, apron, sweater band or buttons. */
  accent: string;
  trousers: string;
  shoe?: string;
  skin?: string;
  hair?: string;
  /** `bob` covers the ears; `short` shows them. Defaults by build. */
  haircut?: "bob" | "short";
  tie?: string;
  scarf?: { base: string; stripe: string };
  glasses?: boolean;
  beard?: boolean;
  /** 0 young adult .. 1 elderly. */
  age?: number;
};

const FEMALE_SHORT: readonly Key[] = [
  [-0.13, 0.172, 0.138, -0.004, 2.1],
  ...VISITOR.torso.filter(([h]) => h > -0.1),
];
const MALE_LONG: readonly Key[] = [
  [-0.3, 0.194, 0.156, 0, 2.2],
  [-0.2, 0.19, 0.151, 0, 2.2],
  ...CURATOR.torso,
];

/** Build a new character in the museum-visit drawing style. */
export const dress = (o: Outfit): Look => {
  const female = o.build === "female";
  const base = female ? VISITOR : CURATOR;
  const haircut = o.haircut ?? (female ? "bob" : "short");
  const long = o.garment === "coat";
  const top = female ? 0.46 : 0.49;
  const hem = long ? -0.3 : -0.13;
  const skin = o.skin ?? base.skin;
  const hair = o.hair ?? "#33222b";
  const age = o.age ?? 0;
  const shoe = o.shoe ?? "#4a2c2a";
  const line = shade(o.main, 0.62);
  const head = haircut === "bob" ? VISITOR.head : CURATOR.head;

  return {
    skin,
    skinShade: mix(skin, "#8a3f3a", 0.34),
    ink: "#2c1c29",
    hair: { base: hair, light: light(hair, 0.32), dark: shade(hair, 0.4) },
    coat: o.main,
    coatShade: shade(o.main),
    trousers: o.trousers,
    trousersShade: shade(o.trousers),
    shoe,
    sole: shade(shoe, 0.6),
    cuff: o.garment === "jacket" ? o.accent : undefined,
    collar: o.garment === "jacket" ? o.accent : light(o.main, 0.16),
    scarf: o.scarf,
    torso: long
      ? female
        ? VISITOR.torso
        : MALE_LONG
      : female
        ? FEMALE_SHORT
        : CURATOR.torso,
    paintTorso: (ctx, at, size) => {
      ctx.fillStyle = o.main;
      ctx.fillRect(0, 0, size, size);
      speck(ctx, size, shade(o.main), 260, 41);
      speck(ctx, size, light(o.main), 190, 97);
      const open = (points: readonly Pt[], width = 4, color = line) =>
        shape(ctx, at, points, null, color, width, false);
      const dots = (heights: readonly number[], degrees: number) => {
        for (const h of heights) {
          const [x, y] = at(degrees, h);
          ctx.fillStyle = o.garment === "apron" ? line : shade(o.accent, 0.1);
          ctx.beginPath();
          ctx.ellipse(x, y, 7, 8, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      // Side seams, back seam and a few drag folds in every garment
      for (const d of [-92, 92])
        open([
          [d, 0.28],
          [d, hem],
        ]);
      for (const d of [-150, -118, 118, 150])
        open(
          [
            [d, 0.27],
            [d + 5, 0.17],
            [d, 0.08],
          ],
          4,
          mix(o.main, PLUM, 0.42),
        );

      if (o.garment === "sweater") {
        const [, a] = at(0, 0.27);
        const [, b] = at(0, 0.215);
        ctx.fillStyle = o.accent;
        ctx.fillRect(0, a, size, b - a);
        ctx.fillStyle = line;
        ctx.fillRect(0, a - 2, size, 4);
        ctx.fillRect(0, b - 2, size, 4);
        const [, rib] = at(0, hem + 0.035);
        ctx.fillRect(0, rib, size, 4);
        for (let x = 6; x < size; x += 22) ctx.fillRect(x, rib, 3, 60);
        open([
          [-46, top - 0.02],
          [0, top - 0.06],
          [46, top - 0.02],
        ]);
      } else if (o.garment === "jacket") {
        const opening: Pt[] = [
          [-34, top + 0.03],
          [34, top + 0.03],
          [32, top - 0.05],
          [2, 0.13],
          [-2, 0.13],
          [-32, top - 0.05],
        ];
        shape(ctx, at, opening, o.accent, line, 4);
        if (o.tie)
          shape(
            ctx,
            at,
            [
              [-9, top],
              [9, top],
              [6, top - 0.035],
              [11, 0.24],
              [0, 0.14],
              [-11, 0.24],
              [-6, top - 0.035],
            ],
            o.tie,
            shade(o.tie, 0.5),
            3,
          );
        const lapel: Pt[] = [
          [1, 0.125],
          [38, top - 0.14],
          [54, top - 0.1],
          [44, top - 0.085],
          [60, top - 0.065],
          [44, top + 0.01],
          [28, top - 0.05],
        ];
        shape(ctx, at, lapel, light(o.main, 0.14), line, 4);
        shape(ctx, at, mirror(lapel), light(o.main, 0.14), line, 4);
        open(
          [
            [2, 0.125],
            [4, 0],
            [14, hem],
          ],
          5,
        );
        dots([0.09, 0.02], -5);
      } else {
        // Collar, placket and buttons of a shirt or coat
        const collar: Pt[] = [
          [2, top - 0.08],
          [30, top - 0.105],
          [48, top - 0.03],
          [30, top + 0.02],
        ];
        shape(ctx, at, collar, light(o.main, 0.2), line, 4);
        shape(ctx, at, mirror(collar), light(o.main, 0.2), line, 4);
        open(
          [
            [4, top - 0.09],
            [4, hem],
          ],
          4,
        );
        dots(
          long ? [0.28, 0.17, 0.06, -0.05, -0.16] : [0.28, 0.18, 0.08, -0.02],
          -3,
        );
        for (const s of long ? [1, -1] : [1]) {
          const y = long ? 0 : 0.28;
          shape(
            ctx,
            at,
            [
              [s * 34, y],
              [s * 62, y + 0.006],
              [s * 62, y - 0.055],
              [s * 34, y - 0.06],
            ],
            light(o.main, 0.08),
            line,
            4,
          );
        }
      }
      if (o.garment === "apron") {
        const bib: Pt[] = [
          [-30, 0.3],
          [30, 0.3],
          [38, 0.12],
          [84, 0.1],
          [84, hem - 0.02],
          [-84, hem - 0.02],
          [-84, 0.1],
          [-38, 0.12],
        ];
        shape(ctx, at, bib, o.accent, shade(o.accent, 0.55), 5);
        for (const s of [1, -1])
          open(
            [
              [s * 28, 0.3],
              [s * 32, top],
            ],
            13,
            shade(o.accent, 0.12),
          );
        shape(
          ctx,
          at,
          [
            [-26, 0.05],
            [26, 0.05],
            [24, -0.05],
            [-24, -0.05],
          ],
          light(o.accent, 0.2),
          shade(o.accent, 0.5),
          4,
        );
        const [, a] = at(0, 0.112);
        ctx.fillStyle = shade(o.accent, 0.12);
        ctx.fillRect(0, a, size, 12);
      }
    },
    sleeve: base.sleeve,
    leg: base.leg,
    legTop: long ? VISITOR.legTop : CURATOR.legTop,
    neck: base.neck,
    handScale: base.handScale,
    head: {
      ...head,
      glasses: o.glasses ?? false,
      beard: o.beard ? { base: hair, light: light(hair, 0.3) } : undefined,
      lips: mix(skin, "#a23b3b", 0.55),
      lashes: female ? 1 : 0.55,
      brow: shade(hair, 0.2),
      age,
    },
    catalogue: false,
  };
};

export const BODY = { female: FEMALE, male: MALE } as const;
