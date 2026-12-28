// Has Codex make the pictures of one job: node scripts/codex-images.mjs <job>
// Reads creative/<job>/art-plan.json, makes what is new or changed, and writes
// public/<job>/art/<id>-<n>.png, creative/<job>/art.json and creative/<job>/art.ts.
// To redo a picture, change its prompt in art-plan.json and run this again.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checkJob } from "./job-render.mjs";
import { styleOf } from "./styles.mjs";

/** Pictures in a plan, and Codex calls for one video with every second try. Fixed limits. */
export const PICTURES = 12;
export const CALLS = 15;
const PARALLEL = 3;
const MINUTES = 6;
const read = (file) =>
  JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const save = (file, value) =>
  writeFileSync(file, JSON.stringify(value, null, 2));

export const codexScript = () =>
  [
    process.env.CODEX_JS,
    join(
      homedir(),
      "AppData/Roaming/npm/node_modules/@openai/codex/bin/codex.js",
    ),
  ].find((p) => p && existsSync(p));

/** Returns what stops Codex from working, or nothing. */
export const codexProblem = () => {
  const script = codexScript();
  if (!script) return "Chưa cài Codex CLI (npm i -g @openai/codex)";
  const r = spawnSync(process.execPath, [script, "login", "status"], {
    encoding: "utf8",
    windowsHide: true,
  });
  if (r.status !== 0)
    return "Codex chưa đăng nhập: chạy `codex login` bằng user Windows mà SSH dùng";
};

export const checkPlan = (plan, limit) => {
  const problems = [];
  const seen = new Map();
  if (!plan.images?.length) return ["The plan has no images"];
  if (plan.images.length > limit)
    problems.push(`${plan.images.length} images; at most ${limit} are allowed`);
  for (const i of plan.images) {
    const say = (text) => problems.push(`${i.id}: ${text}`);
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(i.id ?? ""))
      say("id must be snake_case");
    if (seen.has(i.id)) say("id is used twice");
    if (!["plate", "doll", "prop"].includes(i.kind)) say("unknown kind");
    if (!i.prompt?.trim()) say("prompt is empty");
    // Earlier images only, so there is always an order to make them in.
    for (const r of i.refs ?? [])
      if (!seen.has(r)) say(`ref ${r} is not an earlier image`);
    if ((i.refs ?? []).length > 3) say("at most 3 refs");
    seen.set(i.id, i);
  }
  return problems;
};

/** The pictures that are drawn again when these change: they and all that refer to them. */
export const redrawn = (plan, ids) => {
  const all = new Set(ids);
  for (const i of plan.images)
    if ((i.refs ?? []).some((r) => all.has(r))) all.add(i.id);
  return all;
};

/** How many Codex calls the video has left. */
export const callsLeft = (job) => {
  const counter = `out/${checkJob(job)}-work/codex-images.json`;
  return CALLS - (existsSync(counter) ? read(counter).calls : 0);
};

const CUTOUT =
  "Constraints: genuinely transparent background (alpha), no scenery, no ground, no cast shadow, no text, no watermark. Leave clear margin above and at both sides.";
const promptFor = (image, look, refs) => {
  const start =
    "Use the built-in image_gen tool exactly once, then stop. Do not run shell commands. Reply only DONE.\n";
  const roles = [
    ...refs.map((r, i) =>
      image.kind === r.kind || r.kind === "doll"
        ? `Image ${i + 1} (${r.id}) fixes identity: keep the same face, hair, proportions, clothes and colours as shown there; only what the request names may differ.`
        : `Image ${i + 1} (${r.id}) shows how that ${r.kind} looks; match it.`,
    ),
    `Image ${refs.length + 1} is the reference for material and light only. Do not copy its person, clothes, place or objects.`,
  ];
  const framing = {
    plate:
      "Asset type: background plate for a 9:16 video; dolls are added later.\nComposition: portrait 9:16, eye level, the area where dolls will stand left open.\nConstraints: no people, no dolls, no text, no watermark.",
    doll: `Asset type: cut-out doll layer for a stop-motion video.\nComposition: portrait, the whole doll as described, complete at the top and sides. Hands simple and clear, with a thumb and separate fingers, really holding what they hold.\n${CUTOUT}`,
    prop: `Asset type: cut-out object layer for a stop-motion video.\nComposition: the complete object.\n${CUTOUT}`,
  }[image.kind];
  return `${start}Style: handmade needle-felted wool miniature, photographed for stop-motion. Visible loose fibres, soft rounded forms, small bead eyes, stitched features, shallow depth of field.
Look of the whole video: ${look}
Request: ${image.prompt}
${framing}
Input images: ${roles.join(" ")}`;
};

const codex = (prompt, images) =>
  new Promise((done, fail) => {
    // An empty folder: Codex should see the prompt and the pictures, not the project.
    const cwd = mkdtempSync(join(tmpdir(), "codex-image-"));
    const child = spawn(
      process.execPath,
      [
        codexScript(),
        ...[
          "exec",
          "--skip-git-repo-check",
          "--ephemeral",
          "--ignore-user-config",
        ],
        ...["--json", "-s", "read-only", "-c", 'approval_policy="never"'],
        ...["-c", 'model_reasoning_effort="low"', "-C", cwd],
        ...images.flatMap((i) => ["-i", resolve(i)]),
        "-",
      ],
      { cwd, windowsHide: true, stdio: ["pipe", "pipe", "pipe"] },
    );
    let out = "";
    let err = "";
    const timer = setTimeout(() => {
      spawnSync("taskkill", ["/pid", String(child.pid), "/t", "/f"]);
    }, MINUTES * 60000);
    child.stdout.setEncoding("utf8").on("data", (t) => (out += t));
    child.stderr.setEncoding("utf8").on("data", (t) => (err += t));
    child.on("error", fail).on("close", () => {
      clearTimeout(timer);
      rmSync(cwd, { recursive: true, force: true });
      const events = out.split("\n").flatMap((l) => {
        try {
          return [JSON.parse(l)];
        } catch {
          return [];
        }
      });
      const thread = events.find((e) => e.thread_id)?.thread_id;
      const home = process.env.CODEX_HOME ?? join(homedir(), ".codex");
      const folder = join(home, "generated_images", String(thread));
      const files =
        thread && existsSync(folder)
          ? readdirSync(folder).filter((f) => f.endsWith(".png"))
          : [];
      if (files.length) return done(join(folder, files.at(-1)));
      const why = events
        .filter(
          (e) =>
            /error|failed/.test(e.type) || e.item?.type === "agent_message",
        )
        .map((e) => e.message ?? e.error?.message ?? e.item?.text)
        .filter(Boolean)
        .join(" | ");
      fail(
        new Error(
          `Codex made no image: ${(why || err || "timed out").slice(-600)}`,
        ),
      );
    });
    child.stdin.on("error", () => {});
    child.stdin.end(prompt);
  });

const probe = (args) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", ...args, "-f", "null", "-"], {
    encoding: "utf8",
    windowsHide: true,
  });
  if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr.slice(-400)}`);
  return r.stderr;
};
const average = (log) => Number(/YAVG=([\d.]+)/.exec(log)?.[1]);
const STATS = "signalstats,metadata=print";

/** Size and visible area; throws when the picture cannot be used. */
const measure = (file, image) => {
  const png = readFileSync(file);
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  const all = { x: 0, y: 0, w: width, h: height };
  if (image.kind === "plate") {
    if (height < width * 1.4) throw new Error("plate is not portrait");
    return { width, height, box: all };
  }
  if (png[25] !== 6) throw new Error("background is not transparent");
  const log = probe([
    "-i",
    file,
    "-vf",
    `alphaextract,bbox=min_val=60,${STATS}`,
  ]);
  const m = /x1:(\d+) x2:\d+ y1:(\d+) y2:\d+ w:(\d+) h:(\d+)/.exec(log);
  if (!m || average(log) > 235)
    throw new Error("background is not transparent");
  const [x, y, w, h] = m.slice(1).map(Number);
  return { width, height, box: { x, y, w, h } };
};

export const makeImages = async (job, say = console.log) => {
  if (process.env.NO_CODEX)
    throw new Error("Codex is off in this step; use the pictures that exist");
  const dir = `creative/${checkJob(job)}`;
  const plan = read(`${dir}/art-plan.json`);
  const settings = read(`${dir}/job.json`);
  const problems = checkPlan(plan, PICTURES);
  if (problems.length)
    throw new Error(`art-plan.json:\n${problems.join("\n")}`);
  const folder = `public/${job}/art`;
  const work = `out/${job}-work`;
  mkdirSync(folder, { recursive: true });
  mkdirSync(work, { recursive: true });
  const old = existsSync(`${dir}/art.json`) ? read(`${dir}/art.json`) : {};
  const counter = `${work}/codex-images.json`;
  const used = existsSync(counter) ? read(counter) : { calls: 0 };
  const style = styleOf(settings.style, settings.pillar).reference;
  const ready = {};
  const missing = [];
  const waiting = [...plan.images];
  const gone = new Set();
  const running = new Set();
  let quota = "";

  const make = async (image) => {
    const refs = (image.refs ?? [])
      .filter((id) => ready[id])
      .map((id) => ({ ...plan.images.find((i) => i.id === id), ...ready[id] }));
    const prompt = promptFor(image, plan.look, refs);
    const hash = createHash("sha1")
      .update(JSON.stringify([prompt, refs.map((r) => r.file)]))
      .digest("hex");
    const before = old[image.id];
    if (before?.hash === hash && existsSync(`public/${before.file}`))
      return (ready[image.id] = before);
    const paths = [...refs.map((r) => `public/${r.file}`), style];
    for (let attempt = 1; ; attempt++) {
      if (quota) throw new Error(quota);
      if (used.calls >= CALLS)
        throw new Error(`all ${CALLS} Codex calls of this video are used`);
      used.calls++;
      save(counter, used);
      const started = Date.now();
      try {
        const made = await codex(prompt, paths);
        const size = measure(made, image);
        let n = 1;
        while (existsSync(`${folder}/${image.id}-${n}.png`)) n++;
        // Never overwritten: an earlier version of the job may still use the old one.
        copyFileSync(made, `${folder}/${image.id}-${n}.png`);
        ready[image.id] = {
          kind: image.kind,
          file: `${job}/art/${image.id}-${n}.png`,
          ...size,
          hash,
        };
        // Written at once: a job that is stopped has spent these calls for good.
        save(`${dir}/art.json`, { ...old, ...ready });
        say(`CODEX ${image.id}: ${Math.round((Date.now() - started) / 1000)}s`);
        return;
      } catch (error) {
        say(`WARNING ${image.id}, try ${attempt}: ${error.message}`);
        if (/limit|quota|login|auth/i.test(error.message)) {
          // Codex refused, so nothing was drawn.
          quota = error.message;
          used.calls--;
          save(counter, used);
          throw error;
        }
        // Pictures that have not been tried yet go before a second try.
        if (attempt === 2 || CALLS - used.calls <= waiting.length) throw error;
      }
    }
  };

  const isDoll = (id) => plan.images.find((i) => i.id === id).kind === "doll";
  while (waiting.length || running.size) {
    for (const image of [...waiting]) {
      const refs = image.refs ?? [];
      // Without its first picture a person would look like someone else.
      const lost = refs.find((r) => gone.has(r) && isDoll(r));
      const settled = refs.every((r) => ready[r] || gone.has(r));
      if (!lost && (running.size >= PARALLEL || !settled)) continue;
      waiting.splice(waiting.indexOf(image), 1);
      const task = (
        lost ? Promise.reject(new Error(`needs ${lost}`)) : make(image)
      )
        .catch((error) => {
          const before = old[image.id];
          if (before && existsSync(`public/${before.file}`)) {
            ready[image.id] = before;
            say(`WARNING ${image.id} keeps its earlier picture`);
            return;
          }
          gone.add(image.id);
          missing.push({ ...image, why: error.message });
          say(`WARNING ${image.id} left out: ${error.message}`);
        })
        .finally(() => running.delete(task));
      running.add(task);
    }
    if (running.size) await Promise.race(running);
  }
  const art = Object.fromEntries(
    plan.images.filter((i) => ready[i.id]).map((i) => [i.id, ready[i.id]]),
  );
  save(`${dir}/art.json`, art);
  // The video can do without a pose or an object, not without its people.
  const needed = missing.filter(
    (i) => i.kind === "doll" && !(i.refs ?? []).some(isDoll),
  );
  const places = plan.images.filter((i) => i.kind === "plate");
  if (!places.some((i) => ready[i.id]))
    needed.push(...missing.filter((i) => i.kind === "plate"));
  if (quota || needed.length)
    throw new Error(
      `Images missing:\n${(quota ? missing : needed).map((i) => `${i.id}: ${i.why}`).join("\n")}`,
    );
  const shown = ({ file, width, height, box }) => ({
    src: file,
    width,
    height,
    box,
  });
  const lines = plan.images
    .filter((i) => art[i.id])
    .map((i) => `  ${i.id}: ${JSON.stringify(shown(art[i.id]))},`);
  writeFileSync(
    `${dir}/art.ts`,
    `// Written by scripts/codex-images.mjs; do not edit.\nimport type { Art } from "../../src/style/wool";\n\nexport const ART = {\n${lines.join("\n")}\n} satisfies Record<string, Art>;\n`,
  );
  return { art, calls: used.calls };
};

/** Contact sheets on grey, 8 pictures each, for whoever judges them. */
export const artSheets = (job, ids, tag = "art") => {
  const art = read(`creative/${checkJob(job)}/art.json`);
  const sheets = [];
  for (let s = 0; s < ids.length; s += 8) {
    const part = ids.slice(s, s + 8);
    const output = `out/${job}-work/${tag}-sheet-${s / 8 + 1}.jpg`;
    const cells = part.map(
      (_, i) =>
        `color=0x8a9296:s=380x560:d=1[b${i}];[${i}]scale=370:550:force_original_aspect_ratio=decrease[p${i}];[b${i}][p${i}]overlay=(W-w)/2:(H-h)/2:shortest=1[c${i}]`,
    );
    const place = part
      .map((_, i) => `${(i % 4) * 380}_${Math.floor(i / 4) * 560}`)
      .join("|");
    const join_ =
      part.length > 1
        ? `;${part.map((_, i) => `[c${i}]`).join("")}xstack=inputs=${part.length}:layout=${place}:fill=black[o]`
        : ";[c0]null[o]";
    const r = spawnSync(
      "ffmpeg",
      [
        "-v",
        "error",
        "-y",
        ...part.flatMap((id) => ["-i", `public/${art[id].file}`]),
        "-filter_complex",
        cells.join(";") + join_,
        "-map",
        "[o]",
        "-frames:v",
        "1",
        "-q:v",
        "3",
        output,
      ],
      { encoding: "utf8", windowsHide: true },
    );
    if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr}`);
    sheets.push({ output, ids: part });
  }
  return sheets;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { art, calls } = await makeImages(process.argv[2]);
    console.log(
      `IMAGES OK: ${Object.keys(art).length} ready, ${calls} made by Codex in this job`,
    );
    for (const s of artSheets(process.argv[2], Object.keys(art)))
      console.log(`SHEET ${s.output}: ${s.ids.join(", ")}`);
  } catch (error) {
    console.log(`IMAGES FAILED: ${error.message}`);
    process.exitCode = 1;
  }
}
