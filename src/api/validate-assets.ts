import { realpath, stat } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import type { AssetManifest } from "../storyboard/schema";

const extensions = {
  image: new Set([".svg", ".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]),
  audio: new Set([".wav", ".mp3", ".ogg", ".opus", ".m4a", ".aac", ".flac"]),
};

export async function validateAssets(
  publicDirectory: string,
  assets?: AssetManifest,
) {
  if (!assets || Object.keys(assets).length === 0) return;
  const publicRoot = await realpath(publicDirectory);

  for (const [id, asset] of Object.entries(assets)) {
    try {
      if (!extensions[asset.kind].has(extname(asset.path).toLowerCase()))
        throw new Error();
      const actualPath = await realpath(resolve(publicRoot, asset.path));
      const withinPublic = relative(publicRoot, actualPath);
      if (
        withinPublic === ".." ||
        withinPublic.startsWith(`..${sep}`) ||
        isAbsolute(withinPublic)
      ) {
        throw new Error();
      }
      if (!(await stat(actualPath)).isFile()) throw new Error();
    } catch {
      return {
        path: `storyboard.assets.${id}.path`,
        message:
          "Asset must be an existing media file of the declared kind inside public/",
      };
    }
  }
}
