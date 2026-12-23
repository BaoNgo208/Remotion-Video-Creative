import { dress } from "../../src/style/museum";
import type { HatKind } from "./props";

type Person = {
  look: ReturnType<typeof dress>;
  hat?: { kind: HatKind; color: string; band: string };
};

/* Paris, 1911 */
export const peruggia: Person = {
  look: dress({
    build: "male",
    garment: "coat",
    main: "#eadfc9",
    accent: "#a88d6c",
    trousers: "#5a5068",
    shoe: "#4a2c2a",
    skin: "#d79f74",
    hair: "#2f2027",
  }),
};
export const painter: Person = {
  look: dress({
    build: "male",
    garment: "coat",
    main: "#8a5a38",
    accent: "#e0b878",
    trousers: "#4a3947",
    skin: "#e0ab82",
    hair: "#5a392d",
    beard: true,
    scarf: { base: "#d19a3f", stripe: "#f0d08a" },
  }),
  hat: { kind: "beret", color: "#6e3b34", band: "#4a2830" },
};
export const guard: Person = {
  look: dress({
    build: "male",
    garment: "jacket",
    main: "#34497d",
    accent: "#f0e4c8",
    tie: "#1f2a4c",
    trousers: "#2d3860",
    shoe: "#33222b",
    skin: "#dda27a",
    hair: "#6b5250",
    age: 0.45,
  }),
  hat: { kind: "guard", color: "#34497d", band: "#d9a145" },
};
export const lady: Person = {
  look: dress({
    build: "female",
    garment: "coat",
    main: "#962f47",
    accent: "#ecc06c",
    trousers: "#6a2239",
    shoe: "#4a2030",
    skin: "#ecbd95",
    hair: "#4a2b2c",
  }),
  hat: { kind: "brim", color: "#7c2840", band: "#e2bd80" },
};
export const guest: Person = {
  look: dress({
    build: "male",
    garment: "jacket",
    main: "#8f858c",
    accent: "#f0e4c8",
    tie: "#a5483c",
    trousers: "#645a68",
    skin: "#e2b08a",
    hair: "#7a4f34",
    glasses: true,
  }),
};
export const official: Person = {
  look: dress({
    build: "male",
    garment: "jacket",
    main: "#43303f",
    accent: "#f0e4c8",
    tie: "#8c2f45",
    trousers: "#3a2a3a",
    skin: "#e0ae88",
    hair: "#a89a96",
    age: 0.6,
  }),
};
export const seller: Person = {
  look: dress({
    build: "male",
    garment: "apron",
    main: "#5b7f74",
    accent: "#e3cfa4",
    trousers: "#4b3d4d",
    skin: "#d99f78",
    hair: "#8d7a72",
    beard: true,
    age: 0.5,
  }),
};
export const worker: Person = {
  look: dress({
    build: "male",
    garment: "shirt",
    main: "#c08a46",
    accent: "#f0d8a0",
    trousers: "#4d4c66",
    skin: "#cf9268",
    hair: "#3d2a2c",
  }),
  hat: { kind: "flat", color: "#7d6250", band: "#5d463f" },
};
export const dealer: Person = {
  look: dress({
    build: "male",
    garment: "jacket",
    main: "#4d6b57",
    accent: "#f0e4c8",
    tie: "#c98a3c",
    trousers: "#4b4250",
    skin: "#dda57c",
    hair: "#b3a69d",
    beard: true,
    glasses: true,
    age: 0.7,
  }),
};

/* The alley today: the same four silhouettes in everyday clothes */
export const neighbour: Person = {
  look: dress({
    build: "female",
    garment: "sweater",
    main: "#a5344c",
    accent: "#d9707a",
    trousers: "#4a3b56",
    skin: "#e3b087",
    hair: "#33222b",
  }),
};
export const uncle: Person = {
  look: dress({
    build: "male",
    garment: "sweater",
    main: "#8f6040",
    accent: "#c99a64",
    trousers: "#5a4a50",
    skin: "#cf9870",
    hair: "#b3a8a4",
    age: 0.8,
  }),
};
export const youngMan: Person = {
  look: dress({
    build: "male",
    garment: "shirt",
    main: "#3f68a4",
    accent: "#e8dcc0",
    trousers: "#43405c",
    skin: "#d8a178",
    hair: "#2f2027",
  }),
};
export const owner: Person = {
  look: dress({
    build: "female",
    garment: "apron",
    main: "#6f8a58",
    accent: "#ead9b5",
    trousers: "#4a3a4d",
    skin: "#d9a17a",
    hair: "#a59a98",
    age: 0.8,
  }),
};
export const sister: Person = {
  look: dress({
    build: "female",
    garment: "shirt",
    main: "#9a8f98",
    accent: "#f0e4c8",
    trousers: "#5f4a5c",
    skin: "#e6b58e",
    hair: "#5a3a34",
    glasses: true,
  }),
};
