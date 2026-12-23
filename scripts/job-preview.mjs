// See a job's frames: node scripts/job-preview.mjs <job> [frames]
//   no frames     12 frames across the video
//   10 95 240     exactly these frames, larger
//   100-160/6     every 6th frame of a range, to judge movement
import { checkJob, openJob, sheet, stills } from "./job-render.mjs";

const [job, ...wanted] = process.argv.slice(2);
checkJob(job);
const started = Date.now();
const opened = await openJob(job);
try {
  const last = opened.composition.durationInFrames - 1;
  const frames = wanted.flatMap((w) => {
    const m = /^(\d+)(?:-(\d+)(?:\/(\d+))?)?$/.exec(w);
    if (!m) throw new Error(`Not a frame or range: ${w}`);
    const [from, to, step] = [
      +m[1],
      +(m[2] ?? m[1]),
      Math.max(1, +(m[3] ?? 5)),
    ];
    const out = [];
    for (let f = from; f <= to; f += step) out.push(f);
    return out;
  });
  if (frames.length === 0)
    for (let i = 0; i < 12; i++)
      frames.push(Math.round(((i + 0.5) / 12) * last));
  const list = [...new Set(frames.map((f) => Math.min(last, f)))];
  if (list.length > 24) throw new Error("At most 24 frames in one preview");
  const dir = `creative/${job}/preview`;
  const few = list.length <= 4;
  const files = await stills(opened, list, dir, few ? 0.8 : 0.5);
  const columns = few ? list.length : Math.min(6, list.length);
  const output = `${dir}/sheet-${list[0]}-${list[list.length - 1]}-${list.length}.jpg`;
  sheet(files, output, columns, few ? 480 : 280);
  const { width, height, fps, durationInFrames } = opened.composition;
  console.log(
    `COMPOSITION ${width}x${height} ${fps}fps ${durationInFrames} frames`,
  );
  console.log(`SHEET ${output}`);
  console.log(`Left to right, top to bottom: ${list.join(", ")}`);
  console.log(`${((Date.now() - started) / 1000).toFixed(0)}s`);
} finally {
  opened.close();
}
