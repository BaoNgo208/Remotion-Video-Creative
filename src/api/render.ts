import { mkdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import type { ApiConfig } from "./config";
import type { CreateTask } from "./contract";

export const taskVideoPath = (rootDirectory: string, taskId: string) =>
  join(rootDirectory, "out", "tasks", taskId, "video.mp4");

export function createRenderer(config: ApiConfig) {
  let cachedBundle: Promise<string> | undefined;
  const getBundle = () => {
    cachedBundle ??= bundle({
      entryPoint: join(config.rootDirectory, "src", "index.ts"),
      publicDir: join(config.rootDirectory, "public"),
      rspack: true,
    }).catch((error: unknown) => {
      cachedBundle = undefined;
      throw error;
    });
    return cachedBundle;
  };

  return async (
    taskId: string,
    input: CreateTask,
    onProgress: (percent: number) => void,
  ) => {
    const serveUrl = await getBundle();
    const inputProps = input.storyboard ? { storyboard: input.storyboard } : {};
    const composition = await selectComposition({
      serveUrl,
      id: input.compositionId,
      inputProps,
      logLevel: "error",
    });
    const directory = join(config.rootDirectory, "out", "tasks", taskId);
    await mkdir(directory, { recursive: true });
    const partial = join(directory, "video.partial.mp4");
    try {
      await renderMedia({
        composition,
        serveUrl,
        inputProps,
        outputLocation: partial,
        codec: "h264",
        concurrency: 1,
        scale: config.scale,
        imageFormat: "jpeg",
        logLevel: "error",
        isProduction: config.isProduction,
        licenseKey: config.licenseKey,
        onProgress: ({ progress }) => onProgress(progress * 100),
      });
      await rename(partial, taskVideoPath(config.rootDirectory, taskId));
    } catch (error) {
      await rm(partial, { force: true }).catch(console.error);
      throw error;
    }
  };
}
