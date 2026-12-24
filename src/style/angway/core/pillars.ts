/** The three content pillars. Every Angway style dresses these same three. */
export type PillarId = "doiSong" | "dinhHuong" | "thienNguyen";

export type Pillar = {
  label: string;
  /** What the viewer should feel. */
  feeling: string;
  /** Lens height in metres. */
  eye: number;
};

export const PILLARS: Record<PillarId, Pillar> = {
  doiSong: { label: "Đời sống", feeling: "Giống mình quá", eye: 1.34 },
  dinhHuong: { label: "Định hướng", feeling: "Mình thử được", eye: 1.45 },
  thienNguyen: {
    label: "Thiện nguyện",
    feeling: "Mình góp được một tay",
    eye: 1.5,
  },
};
