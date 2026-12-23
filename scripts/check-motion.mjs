// Numeric review of baked character movement.
// node scripts/check-motion.mjs [module exporting Performance objects]
import { existsSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { build } from "esbuild";

const target = resolve(
  process.argv[2] ?? "src/creative/museum-visit/performance.ts",
);
// A job may carry its own copy of the engine next to the performance module.
const local = join(dirname(target), "human");
const engine = existsSync(join(local, "rig.ts"))
  ? local
  : resolve("src/characters/human");
const from = (path) => JSON.stringify(path.replaceAll("\\", "/"));

const { outputFiles } = await build({
  stdin: {
    contents: `export { bakePerformance } from ${from(join(engine, "rig"))};
      export { footAt, soleClearance } from ${from(join(engine, "locomotion"))};
      export * as authored from ${from(target)};`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  format: "esm",
  jsx: "automatic",
  platform: "node",
  external: ["react", "react-dom", "remotion"],
  banner: {
    js: 'import { createRequire } from "module"; const require = createRequire(import.meta.url);',
  },
});
const file = new URL(`./.check-motion.${process.pid}.tmp.mjs`, import.meta.url);
writeFileSync(file, outputFiles[0].text);
let m;
try {
  m = await import(file.href);
} finally {
  rmSync(file);
}

const deg = 180 / Math.PI;
let failed = false;
const report = (label, value, unit, limit, frame) => {
  const ok = value <= limit;
  failed ||= !ok;
  console.log(
    `  ${ok ? "ok  " : "FAIL"} ${label.padEnd(38)} ${value.toFixed(2)}${unit} (limit ${limit}${unit})${frame === undefined ? "" : ` @${frame}`}`,
  );
};
const yawOf = (q) => {
  const f = {
    x: 2 * (q.x * q.z + q.w * q.y),
    z: 1 - 2 * (q.x * q.x + q.y * q.y),
  };
  return Math.atan2(f.x, f.z) * deg;
};
const turn = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
const most = (values) =>
  values.reduce(
    (best, [v, f]) => (v > best[0] ? [v, f] : best),
    [-Infinity, 0],
  );
const flex = (a, b, c) =>
  180 - b.clone().sub(a).angleTo(c.clone().sub(b).negate()) * deg;

const performances = Object.entries(m.authored).filter(
  ([, value]) => value?.steps && value?.proportions,
);
if (performances.length === 0)
  throw new Error(`No Performance exported by ${target}`);
for (const [name, perf] of performances) {
  console.log(name);
  const p = perf.proportions;
  const poses = m.bakePerformance(perf);
  const frames = poses.map((_, i) => i);

  const slide = [];
  const sink = [];
  for (const side of ["L", "R"]) {
    const steps = perf.steps.filter((s) => s.foot === side);
    for (const f of frames) {
      const foot = m.footAt(steps, side, f, p);
      sink.push([-m.soleClearance(foot, p) * 1000, f]);
      if (!foot.planted) continue;
      const step = [...steps].reverse().find((s) => s.strike <= f);
      // The solved sole's contact point must stay on its authored footprint.
      const z = foot.pitch < 0 ? -p.heel : p.ball;
      const leg = poses[f].legs[side];
      const contact = leg.ankle
        .clone()
        .add(leg.ankle.clone().set(0, -p.ankle, z).applyQuaternion(leg.foot));
      const yaw = step.yaw / deg;
      slide.push([
        Math.hypot(
          contact.x - step.x - Math.sin(yaw) * z,
          contact.y,
          contact.z - step.z - Math.cos(yaw) * z,
        ) * 1000,
        f,
      ]);
    }
  }
  report("planted-foot slide", ...most(slide).toSpliced(1, 0, "mm", 0.5));
  report("sole below floor", ...most(sink).toSpliced(1, 0, "mm", 1));

  for (const side of ["L", "R"]) {
    const legs = poses.map((q) => q.legs[side]);
    const arms = poses.map((q) => q.arms[side]);
    const gap = legs.map((l, f) => [
      Math.max(
        Math.abs(l.hip.distanceTo(l.knee) - p.thigh),
        Math.abs(l.knee.distanceTo(l.ankle) - p.shin),
      ) * 1000,
      f,
    ]);
    const armGap = arms.map((a, f) => [
      Math.max(
        Math.abs(a.shoulder.distanceTo(a.elbow) - p.upperArm),
        Math.abs(a.elbow.distanceTo(a.wrist) - p.foreArm),
      ) * 1000,
      f,
    ]);
    report(
      `${side} leg bone-length error`,
      ...most(gap).toSpliced(1, 0, "mm", 1),
    );
    report(
      `${side} arm bone-length error`,
      ...most(armGap).toSpliced(1, 0, "mm", 0.01),
    );
    const knee = legs.map((l, f) => [flex(l.hip, l.knee, l.ankle), f]);
    const elbow = arms.map((a, f) => [flex(a.shoulder, a.elbow, a.wrist), f]);
    report(`${side} knee flexion`, ...most(knee).toSpliced(1, 0, "deg", 75));
    report(`${side} elbow flexion`, ...most(elbow).toSpliced(1, 0, "deg", 120));
    const hipTurn = poses.map((q, f) => [
      turn(yawOf(q.legs[side].foot), yawOf(q.pelvisQ)),
      f,
    ]);
    report(
      `${side} foot vs pelvis rotation`,
      ...most(hipTurn).toSpliced(1, 0, "deg", 55),
    );
    const kneeForward = legs.map((l, f) => {
      const mid = l.hip.clone().lerp(l.ankle, p.thigh / (p.thigh + p.shin));
      const toes = l.ankle.clone().set(0, 0, 1).applyQuaternion(l.foot);
      toes.y = 0;
      return [-l.knee.clone().sub(mid).dot(toes) * 1000, f];
    });
    report(
      `${side} knee bending backwards`,
      ...most(kneeForward).toSpliced(1, 0, "mm", 1),
    );
  }
  report(
    "head vs chest rotation",
    ...most(
      poses.map((q, f) => [turn(yawOf(q.headQ), yawOf(q.chestQ)), f]),
    ).toSpliced(1, 0, "deg", 70),
  );
  report(
    "chest vs pelvis rotation",
    ...most(
      poses.map((q, f) => [turn(yawOf(q.chestQ), yawOf(q.pelvisQ)), f]),
    ).toSpliced(1, 0, "deg", 35),
  );

  // Pops: second difference per frame of every joint, in millimetres.
  const joints = {
    pelvis: (q) => q.pelvis,
    head: (q) => q.headCenter,
    kneeL: (q) => q.legs.L.knee,
    kneeR: (q) => q.legs.R.knee,
    elbowL: (q) => q.arms.L.elbow,
    elbowR: (q) => q.arms.R.elbow,
    wristL: (q) => q.arms.L.wrist,
    wristR: (q) => q.arms.R.wrist,
  };
  for (const [joint, get] of Object.entries(joints)) {
    const jumps = frames.slice(1, -1).map((f) => [
      get(poses[f + 1])
        .clone()
        .add(get(poses[f - 1]))
        .addScaledVector(get(poses[f]), -2)
        .length() * 1000,
      f,
    ]);
    const limit = joint === "pelvis" || joint === "head" ? 8 : 30;
    report(
      `${joint} acceleration`,
      ...most(jumps).toSpliced(1, 0, "mm/f2", limit),
    );
  }
}
process.exitCode = failed ? 1 : 0;
