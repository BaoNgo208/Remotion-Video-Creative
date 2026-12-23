import type { Scene, ThemeName } from "../storyboard/schema";

export type Palette = {
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  secondary: string;
  surface: string;
};

const themes = {
  "dark-educational": {
    background: "#101B26",
    foreground: "#F4F8F3",
    muted: "#AFC1C0",
    accent: "#A4F2CC",
    secondary: "#82B8E9",
    surface: "#1B2C3A",
    headingFont: "Arial, sans-serif",
    font: "Arial, sans-serif",
    pattern: "grid",
  },
  "historical-illustration": {
    background: "#292A25",
    foreground: "#FFF1D2",
    muted: "#E0CCA6",
    accent: "#F6BD76",
    secondary: "#C4CCA1",
    surface: "#394038",
    headingFont: "Georgia, serif",
    font: "Arial, sans-serif",
    pattern: "rings",
  },
  "minimal-editorial": {
    background: "#F4EEE4",
    foreground: "#26231F",
    muted: "#574F48",
    accent: "#994124",
    secondary: "#325653",
    surface: "#E7DBCB",
    headingFont: "Georgia, serif",
    font: "Arial, sans-serif",
    pattern: "rule",
  },
} satisfies Record<
  ThemeName,
  Palette & {
    headingFont: string;
    font: string;
    pattern: "grid" | "rings" | "rule";
  }
>;

export type Theme = (typeof themes)[ThemeName];

export const resolveTheme = (
  name: ThemeName,
  colors?: Scene["colors"],
): Theme => ({
  ...themes[name],
  ...colors,
});
