// Bundles one creative job with only its own public files, then renders it.
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  renameSync,
  rmSync,
  statSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderMedia,
  renderStill,
  selectComposition,
} from "@remotion/renderer";

export const checkJob = (job) => {
  if (!/^creative-[A-Za-z0-9_-]+$/.test(job ?? ""))
    throw new Error("Invalid job ID");
  return job;
};

/** GPU drawing first; software WebGL when the session has no GPU access. */
const withGl = async (use) => {
  const choices = process.env.JOB_GL
    ? [process.env.JOB_GL]
    : ["angle", "swangle"];
  for (const [i, gl] of choices.entries()) {
    try {
      return await use(gl);
    } catch (error) {
      const webgl = /webgl|context|target closed|gpu/i.test(String(error));
      if (i === choices.length - 1 || !webgl) throw error;
      console.log(`GL ${gl} failed, retrying in software`);
    }
  }
};

export const openJob = async (
  job,
  entry = `creative/${checkJob(job)}/index.tsx`,
) => {
  if (!existsSync(entry)) throw new Error(`Composition not found: ${entry}`);
  const work = mkdtempSync(join(tmpdir(), "remotion-job-"));
  const publicDir = join(work, "public");
  mkdirSync(publicDir);
  const media = job.replace(/-v2$/, "");
  if (existsSync(`public/${media}`))
    cpSync(`public/${media}`, join(publicDir, media), { recursive: true });
  const close = () => rmSync(work, { recursive: true, force: true });
  try {
    const serveUrl = await bundle({
      entryPoint: resolve(entry),
      publicDir,
      outDir: join(work, "bundle"),
      rspack: true,
      // Parallel bundles must not share the project's rspack cache.
      enableCaching: false,
    });
    const composition = await selectComposition({
      serveUrl,
      id: media,
      logLevel: "error",
    });
    return { serveUrl, composition, close };
  } catch (error) {
    close();
    throw error;
  }
};

/** Renders frames to JPEG files and returns their paths. */
export const stills = async (opened, frames, dir, scale = 0.5) => {
  mkdirSync(dir, { recursive: true });
  return withGl(async (gl) => {
    const chromiumOptions = { gl };
    const browser = await openBrowser("chrome", { chromiumOptions });
    const files = [];
    const queue = [...frames.entries()];
    const worker = async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const [i, frame] = next;
        files[i] = join(dir, `f${String(frame).padStart(5, "0")}.jpg`);
        await renderStill({
          ...opened,
          puppeteerInstance: browser,
          chromiumOptions,
          output: files[i],
          frame,
          scale,
          imageFormat: "jpeg",
          jpegQuality: 88,
          logLevel: "error",
        });
      }
    };
    try {
      await Promise.all([worker(), worker()]);
      return files;
    } finally {
      await browser.close({ silent: true });
    }
  });
};

export const sheet = (files, output, columns, width = 270) => {
  const args = ["-v", "error", "-y"];
  files.forEach((f) => args.push("-i", f));
  const rows = Math.ceil(files.length / columns);
  const scaled = files
    .map((_, i) => `[${i}]scale=${width}:-2[s${i}]`)
    .join(";");
  const height = `h0`;
  const layout = files
    .map((_, i) => {
      const x =
        i % columns
          ? Array(i % columns)
              .fill("w0")
              .join("+")
          : "0";
      const y = Math.floor(i / columns)
        ? Array(Math.floor(i / columns))
            .fill(height)
            .join("+")
        : "0";
      return `${x}_${y}`;
    })
    .join("|");
  const graph =
    files.length > 1
      ? `${scaled};${files.map((_, i) => `[s${i}]`).join("")}xstack=inputs=${files.length}:layout=${layout}:fill=black`
      : `[0]scale=${width}:-2`;
  execFileSync("ffmpeg", [
    ...args,
    "-filter_complex",
    graph,
    "-frames:v",
    "1",
    "-q:v",
    "3",
    output,
  ]);
  return { output, columns, rows };
};

export const renderJob = async (opened, output, concurrency) => {
  const partial = output.replace(/\.mp4$/, `.${process.pid}.partial.mp4`);
  let shown = -1;
  try {
    await withGl((gl) =>
      renderMedia({
        ...opened,
        codec: "h264",
        crf: 18,
        scale: 1.5,
        imageFormat: "jpeg",
        jpegQuality: 92,
        concurrency,
        chromiumOptions: { gl },
        outputLocation: partial,
        overwrite: true,
        logLevel: "error",
        onProgress: ({ progress }) => {
          const step = Math.floor(progress * 10);
          if (step > shown) {
            shown = step;
            console.log(`RENDER ${step * 10}%`);
          }
        },
      }),
    );
    if (statSync(partial).size === 0) throw new Error("Rendered MP4 is empty");
    renameSync(partial, output);
  } finally {
    rmSync(partial, { force: true });
  }
};
