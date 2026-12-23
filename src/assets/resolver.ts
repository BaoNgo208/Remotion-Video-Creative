import { staticFile } from "remotion";
import type { AssetManifest } from "../storyboard/schema";

export type AssetResolver = (assetId: string) => string;

export const createAssetResolver =
  (manifest: AssetManifest = {}): AssetResolver =>
  (assetId) => {
    if (!Object.hasOwn(manifest, assetId))
      throw new Error(`Unknown asset: ${assetId}`);
    return staticFile(manifest[assetId].path);
  };
