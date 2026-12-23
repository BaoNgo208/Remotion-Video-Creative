import type { AssetResolver } from "../assets/resolver";
import type { Scene, SceneType, Storyboard } from "../storyboard/schema";
import type { Theme } from "../visuals/themes";

export type SceneByType = { [K in SceneType]: Extract<Scene, { type: K }> };
export type SceneProps<K extends SceneType> = {
  scene: SceneByType[K];
  theme: Theme;
  locale: Storyboard["locale"];
  resolveAsset: AssetResolver;
};
