// Asks Codex for one structured text answer, such as video ideas. Uses the ChatGPT
// sign-in on this machine and counts as one Codex call; it cannot make pictures.
import { spawn, spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { codexScript } from "./codex-images.mjs";

export const codexText = async ({ prompt, schema, model, effort, minutes }) => {
  if (process.env.NO_CODEX) throw new Error("Codex is off in this step");
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,80}$/.test(model ?? ""))
    throw new Error("Invalid Codex model");
  if (!["low", "medium", "high", "xhigh"].includes(effort))
    throw new Error("Invalid Codex effort");
  // An empty folder: Codex should see the prompt, not the project.
  const cwd = mkdtempSync(join(tmpdir(), "codex-text-"));
  const answer = join(cwd, "answer.json");
  writeFileSync(join(cwd, "schema.json"), JSON.stringify(schema));
  const env = { ...process.env };
  for (const key of ["OPENAI_API_KEY", "CODEX_API_KEY", "OPENAI_BASE_URL"])
    delete env[key];
  try {
    const { code, log } = await new Promise((done, fail) => {
      const child = spawn(
        process.execPath,
        [
          codexScript(),
          ...["exec", "--skip-git-repo-check", "--ephemeral"],
          ...["--ignore-user-config", "-s", "read-only"],
          ...["-c", 'approval_policy="never"', "--model", model],
          ...["-c", `model_reasoning_effort="${effort}"`, "-C", cwd],
          ...["--output-schema", "schema.json", "-o", answer, "-"],
        ],
        { cwd, env, windowsHide: true, stdio: ["pipe", "ignore", "pipe"] },
      );
      let log = "";
      const timer = setTimeout(() => {
        log += "\nTimed out";
        spawnSync("taskkill", ["/pid", String(child.pid), "/t", "/f"]);
      }, minutes * 60000);
      child.stderr
        .setEncoding("utf8")
        .on("data", (t) => (log = (log + t).slice(-4000)));
      child.on("error", fail).on("close", (code) => {
        clearTimeout(timer);
        done({ code, log });
      });
      child.stdin.on("error", () => {});
      child.stdin.end(prompt);
    });
    if (code !== 0 || !existsSync(answer))
      throw new Error(`Codex failed (exit ${code}): ${log.trim().slice(-700)}`);
    return JSON.parse(readFileSync(answer, "utf8").replace(/^\uFEFF/, ""));
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
};
