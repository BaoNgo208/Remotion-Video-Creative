import { PILLARS, type Pillar } from "../core";

/** What a pillar sets in this style: where colour already is at the start. */
export type Variant = Pillar & {
  /** Mask path of the colour when a shot gives none. */
  reached: string;
};

/** Colour gathers around the people. */
export const doiSong: Variant = {
  ...PILLARS.doiSong,
  reached:
    "M70 430C60 300 170 170 330 180C500 150 690 220 700 420C720 600 760 900 690 1010C560 1080 180 1070 60 1010C-10 900 20 600 70 430Z",
};

/** Colour is on the step being tried, right; the other way stays ink, left. */
export const dinhHuong: Variant = {
  ...PILLARS.dinhHuong,
  reached:
    "M252 470C200 330 190 60 420 40C600 40 740 150 730 420C750 640 760 900 690 1020C560 1080 250 1080 90 1020C10 940 60 760 200 730C250 680 270 580 252 470Z",
};

/** Colour is with the people already helping; the newcomer, right, is ink. */
export const thienNguyen: Variant = {
  ...PILLARS.thienNguyen,
  reached:
    "M-60 420C-40 250 120 120 300 130C420 110 470 220 470 400C466 560 456 700 448 780C452 880 470 960 450 1030C400 1070 -20 1090 -60 1020Z",
};
