// Numeric review of pen-and-wash movement.
// node scripts/check-wash.mjs <module exporting Actors> [seconds]
import { rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { build } from "esbuild";

const from = (path) => JSON.stringify(resolve(path).replaceAll("\\", "/"));
const { outputFiles } = await build({
  stdin: {
    contents: `export { act, UPPER } from ${from("src/style/angway/pen-wash/rig.ts")};
      export * as authored from ${from(process.argv[2])};`,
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
const file = new URL(`./.check-wash.${process.pid}.tmp.mjs`, import.meta.url);
writeFileSync(file, outputFiles[0].text);
let m;
try {
  m = await import(file.href);
} finally {
  rmSync(file);
}

const isActor = (v) => v?.person?.at && v?.script?.left && v?.script?.right;
const actors = Object.entries(m.authored).flatMap(([name, v]) =>
  isActor(v)
    ? [[name, v]]
    : v && typeof v === "object"
      ? Object.entries(v).filter(([, a]) => isActor(a))
      : [],
);
if (!actors.length) throw new Error(`No Actor exported by ${process.argv[2]}`);

const ends = ({ script }) =>
  [script, script.left, script.right].flatMap((o) =>
    Object.values(o)
      .filter(Array.isArray)
      .flat()
      .map((k) => (Array.isArray(k) ? k[0] : k)),
  );
let failed = false;
for (const [name, actor] of actors) {
  console.log(name);
  const seconds =
    Number(process.argv[3]) ||
    Math.max(4, ...ends(actor).filter(Number.isFinite));
  const n = Math.round(seconds * 30);
  const rigs = Array.from({ length: n + 1 }, (_, f) => m.act(actor, f / 30));
  const report = (label, limit, unit, value) => {
    let [worst, at] = [-Infinity, 0];
    for (let f = 0; f <= n; f++) {
      const v = value(rigs[f], rigs[f - 1], rigs[f - 2]);
      if (v > worst) [worst, at] = [v, f];
    }
    const ok = worst <= limit;
    failed ||= !ok;
    console.log(
      `  ${ok ? "ok  " : "FAIL"} ${label.padEnd(34)} ${worst.toFixed(1)}${unit} (limit ${limit}${unit}) @${at}`,
    );
  };
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  for (const side of ["left", "right"]) {
    const arm = (r) => r.arms[side];
    const [upper, fore] = arm(rigs[0]).bones;
    report(`${side}: hand out of reach`, 2, " px", (r) => arm(r).short);
    report(`${side}: bone length change`, 0.5, " px", (r) =>
      Math.max(
        Math.abs(arm(r).bones[0] - upper),
        Math.abs(arm(r).bones[1] - fore),
      ),
    );
    report(`${side}: elbow fold`, 140, "°", (r) => arm(r).fold);
    report(`${side}: wrist bend`, 47.5, "°", (r) => Math.abs(arm(r).bend));
    for (const [joint, speed, jerk] of [
      ["contact", 34, 14],
      ["elbow", 26, 12],
      ["wrist", 34, 14],
    ]) {
      report(`${side}: ${joint} per frame`, speed, " px", (r, a) =>
        a ? gap(arm(r)[joint], arm(a)[joint]) : 0,
      );
      report(`${side}: ${joint} jolt`, jerk, " px", (r, a, b) =>
        b
          ? Math.hypot(
              ...[0, 1].map(
                (i) =>
                  arm(r)[joint][i] - 2 * arm(a)[joint][i] + arm(b)[joint][i],
              ),
            )
          : 0,
      );
    }
  }
  const { size } = rigs[0];
  report("shoulders: height difference", 14, " px", (r) =>
    Math.abs(r.arms.left.shoulder[1] - r.arms.right.shoulder[1]),
  );
  for (const side of ["left", "right"])
    report(`${side}: sleeve shortened by view`, 40, " %", (r) => {
      const { shoulder, elbow } = r.arms[side];
      return 100 * (1 - gap(shoulder, elbow) / (m.UPPER * size));
    });
  for (const [side, [x0, y0, x1, y1]] of Object.entries(actor.holds ?? {}))
    report(`${side}: held thing hidden`, 40, " %", (r) => {
      const { shoulder, elbow, wrist, hand, contact, fingers, thumb } =
        r.arms[side];
      const cover = [
        ...fingers.flat(),
        ...thumb,
        [wrist, 11 * size, hand([17, 0]), 15 * size],
        [elbow, 15 * size, wrist, 11 * size],
        [shoulder, 24 * size, elbow, 22 * size],
      ];
      let hidden = 0;
      for (let i = 0; i < 144; i++) {
        const p = [
          contact[0] + x0 + ((x1 - x0) * ((i % 12) + 0.5)) / 12,
          contact[1] + y0 + ((y1 - y0) * (Math.floor(i / 12) + 0.5)) / 12,
        ];
        hidden += cover.some(([a, ra, b, rb]) => {
          const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
          const along =
            ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) /
            (dx * dx + dy * dy || 1);
          const k = Math.min(1, Math.max(0, along));
          return gap(p, [a[0] + dx * k, a[1] + dy * k]) < ra + (rb - ra) * k;
        });
      }
      return (100 * hidden) / 144;
    });
  report("head: neck stretch", 12, " px", (r) =>
    Math.abs(gap(r.neck, r.body([0, 0])) - 59 * r.person.head),
  );
  report("head: turn per frame", 3, "°", (r, a) =>
    a ? Math.abs(r.tilt - a.tilt) : 0,
  );
}
console.log(failed ? "MOTION FAILED" : "MOTION OK");
process.exitCode = failed ? 1 : 0;
