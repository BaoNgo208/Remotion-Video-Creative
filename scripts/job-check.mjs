// Checks a creative job before rendering: node scripts/job-check.mjs <job>
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { checkJob, openJob, stills } from "./job-render.mjs";
import { STYLES, styleOf } from "./styles.mjs";

const sources = (dir) =>
  readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && /\.tsx?$/.test(e.name))
    .map((e) => join(e.parentPath ?? e.path, e.name));
const node = (args) =>
  spawnSync(process.execPath, args, { encoding: "utf8", windowsHide: true });

export const checkVideo = async (job) => {
  const dir = `creative/${checkJob(job)}`;
  const errors = [];
  const warnings = [];
  if (!existsSync(`${dir}/index.tsx`))
    return { errors: [`${dir}/index.tsx does not exist`], warnings };
  const code = sources(dir)
    .map((f) => readFileSync(f, "utf8"))
    .join("\n");
  const settings = `${dir}/job.json`;
  const { style: name, pillar } = existsSync(settings)
    ? JSON.parse(readFileSync(settings, "utf8").replace(/^\uFEFF/, ""))
    : {};
  const style = styleOf(name, pillar);
  for (const other of Object.keys(STYLES[name]?.pillars ?? {}))
    if (other !== pillar && new RegExp(`\\b${other}\\b`).test(code))
      errors.push(
        `This video belongs to pillar ${pillar}; do not use ${other}`,
      );
  if (!code.includes(style.shot))
    errors.push(
      `No shot uses ${style.shot} from ${style.folder}, so the video leaves the required style`,
    );
  if (!code.includes(style.captions))
    errors.push(`${style.captions} is not used`);
  if (style.art && !/from "\.\/art"/.test(code))
    errors.push("No picture from ./art is used");
  if (!/narration\.wav/.test(code)) errors.push("narration.wav is not played");
  if (/Math\.random|Date\.now|transition:|@keyframes/.test(code))
    errors.push(
      "Motion must come from the frame: remove Math.random, Date.now and CSS animation",
    );
  if (
    style.people &&
    !/bakePerformance|createPerformance|stand\(|\bact\(/.test(code)
  )
    warnings.push("No animated person in the whole video");

  writeFileSync(
    `${dir}/tsconfig.json`,
    JSON.stringify({
      extends: "../../tsconfig.json",
      compilerOptions: { noUnusedLocals: false },
      include: ["./**/*.ts", "./**/*.tsx"],
    }),
  );
  const types = node([
    "node_modules/typescript/bin/tsc",
    "-p",
    `${dir}/tsconfig.json`,
    "--pretty",
    "false",
  ]);
  if (types.status !== 0)
    errors.push(`TypeScript:\n${types.stdout.slice(0, 3500)}`);

  if (style.captions === "WashCaptions") {
    if (!existsSync(`${dir}/cast.ts`))
      errors.push(
        `Export every Actor from ${dir}/cast.ts so movement can be checked`,
      );
    else {
      const motion = node(["scripts/check-wash.mjs", `${dir}/cast.ts`]);
      if (motion.status !== 0)
        errors.push(
          `Movement:\n${
            motion.stdout
              .split(/\r?\n/)
              .filter((l) => /^\S|FAIL/.test(l))
              .join("\n") || motion.stderr.slice(-1200)
          }`,
        );
    }
  } else if (existsSync(`${dir}/performance.ts`)) {
    const motion = node(["scripts/check-motion.mjs", `${dir}/performance.ts`]);
    let who = "";
    const bad = [];
    for (const line of motion.stdout.split(/\r?\n/)) {
      if (/^\S/.test(line)) who = line.trim();
      else if (/FAIL/.test(line)) bad.push(`${who}: ${line.trim()}`);
    }
    const sliding = bad.filter((l) => /slide|bone-length|backwards/.test(l));
    if (sliding.length) errors.push(`Movement:\n${sliding.join("\n")}`);
    const minor = bad.filter((l) => !sliding.includes(l));
    if (minor.length) warnings.push(`Movement:\n${minor.join("\n")}`);
    if (motion.status !== 0 && !bad.length)
      errors.push(`check-motion: ${motion.stderr.slice(-1200)}`);
  } else if (/createPerformance|walkSteps/.test(code))
    errors.push(
      `Export every Performance from ${dir}/performance.ts so movement can be checked`,
    );

  if (errors.some((e) => e.startsWith("TypeScript")))
    return { errors, warnings };
  let opened;
  try {
    opened = await openJob(job);
    const { width, height, fps, durationInFrames: frames } = opened.composition;
    if (width !== 720 || height !== 1280 || fps !== 30)
      errors.push(
        `Composition is ${width}x${height} at ${fps} fps; it must be 720x1280 at 30`,
      );
    const voice = `public/${job}/narration.json`;
    if (existsSync(voice)) {
      const need = JSON.parse(readFileSync(voice, "utf8")).duration_frames;
      if (frames < need || frames > need + 60)
        errors.push(
          `Composition has ${frames} frames; the narration needs ${need} to ${need + 60}`,
        );
    }
    const some = Array.from({ length: 8 }, (_, i) =>
      Math.round(((i + 0.5) / 8) * (frames - 1)),
    );
    await stills(opened, some, `${dir}/preview/check`, 0.3);
  } catch (error) {
    errors.push(
      `Rendering a frame failed: ${String(error?.stack ?? error).slice(0, 2500)}`,
    );
  } finally {
    opened?.close();
  }
  return { errors, warnings };
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, warnings } = await checkVideo(process.argv[2]);
  for (const w of warnings) console.log(`WARNING ${w}`);
  for (const e of errors) console.log(`ERROR ${e}`);
  console.log(errors.length ? "CHECK FAILED" : "CHECK OK");
  process.exitCode = errors.length ? 1 : 0;
}
