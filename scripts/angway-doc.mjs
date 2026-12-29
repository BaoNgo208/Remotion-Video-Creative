// Reads the Word file that steers the Đời sống channel and prints it as text for the AI:
//   node scripts/angway-doc.mjs generate-ideas|generate-script
// n8n 01 calls this on every run, so an edit saved in Word counts from the next run on.
// The person edits the Word file; this script never writes to it. Each new version is
// copied to backup/doi-song/. How it works: docs/N8N_PIPELINE.md.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { inflateRawSync } from "node:zlib";

const DIR = process.env.ANGWAY_DIR ?? "D:/AI/AngwayAI";
const NAME = "ANGWAY_Doi_song_Gia_tri_va_huong_kich_ban.docx";

/** Sections are found by a part of their heading, so numbers and counts may change. */
const REQUIRED = ["kênh này để làm gì", "giá trị của đời sống", "hướng kịch bản"];
/** Sections for one task only. Every other section, new ones included, goes to both. */
const ONLY = [
  ["ý tưởng", "generate-ideas"],
  ["kịch bản mẫu", "generate-script"],
  ["kiểm tra", "generate-script"],
];
/** Parts that are for people. */
const SKIP = ["căn cứ"];

/** One file out of a ZIP archive, or undefined. */
const unzip = (zip, name) => {
  const end = zip.lastIndexOf(Buffer.from("PK\x05\x06", "latin1"));
  if (end < 0) throw new Error("File Word bị hỏng hoặc chưa lưu xong");
  let at = zip.readUInt32LE(end + 16);
  for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
    const [size, a, b, c] = [zip.readUInt32LE(at + 20), 28, 30, 32].map((n, k) =>
      k ? zip.readUInt16LE(at + n) : n,
    );
    if (zip.toString("utf8", at + 46, at + 46 + a) === name) {
      const local = zip.readUInt32LE(at + 42);
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + size);
      return (zip.readUInt16LE(at + 10) === 0 ? data : inflateRawSync(data)).toString("utf8");
    }
    at += 46 + a + b + c;
  }
};

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&");

/** Style id to heading level; the ids differ between Word, WPS and Google Docs. */
const headings = (styles) =>
  new Map(
    [...styles.matchAll(/<w:style\b[^>]*w:styleId="([^"]+)"[^>]*>([\s\S]*?)<\/w:style>/g)]
      .map(([, id, body]) => [id, body.match(/<w:name w:val="heading (\d)"/i)?.[1]])
      .filter(([, level]) => level)
      .map(([id, level]) => [id, Number(level)]),
  );

/** Paragraphs and tables of the document: { level, text }; level 0 is not a heading. */
const blocks = (xml, levels) => {
  const out = [];
  let text = "";
  let inText = false;
  let level = 0;
  let list = false;
  let row, rows;
  let cell = [];
  for (const [, close, tag, attributes, empty, raw] of xml.matchAll(
    /<(\/?)(w:\w+)((?:\s[^>]*?)?)(\/?)>|([^<]+)/g,
  )) {
    if (raw !== undefined) {
      if (inText) text += decode(raw);
    } else if (tag === "w:t") inText = !close && !empty;
    else if (tag === "w:tab" && !close) text += " ";
    else if (tag === "w:br" && !close) text += " ";
    else if (tag === "w:pStyle") level = levels.get(attributes.match(/w:val="([^"]+)"/)?.[1]) ?? 0;
    else if (tag === "w:numPr" && !close) list = true;
    else if (tag === "w:p" && !close) {
      [text, level, list] = ["", 0, false];
    } else if (tag === "w:p") {
      const line = text.replace(/\s+/g, " ").trim();
      if (rows) cell.push(line);
      else if (line) out.push({ level, text: list && !level ? `- ${line}` : line });
    } else if (tag === "w:tbl" && !close) rows = [];
    else if (tag === "w:tr" && !close) row = [];
    else if (tag === "w:tc" && !close) cell = [];
    else if (tag === "w:tc") row.push(cell.filter(Boolean).join(" ").replaceAll("|", "/"));
    else if (tag === "w:tr") rows.push(`| ${row.join(" | ")} |`);
    else if (tag === "w:tbl") {
      const columns = rows[0]?.split(" | ").length ?? 0;
      rows.splice(1, 0, `|${"---|".repeat(columns)}`);
      out.push({ level: 0, text: rows.join("\n") });
      rows = undefined;
    }
  }
  return out;
};

/** Splits a list of blocks at headings of one level. */
const split = (list, level) => {
  const parts = [{ title: "", body: [] }];
  for (const b of list)
    if (b.level === level) parts.push({ title: b.text, body: [] });
    else parts.at(-1).body.push(b);
  return parts;
};

/** The text the AI gets for one task. */
export const channelText = (docx, task) => {
  const xml = unzip(docx, "word/document.xml");
  if (!xml) throw new Error("File này không phải tài liệu Word");
  const all = split(blocks(xml, headings(unzip(docx, "word/styles.xml") ?? "")), 1).slice(1);
  const has = (title, part) => title.toLowerCase().normalize("NFC").includes(part);
  const missing = REQUIRED.filter(
    (r) => !all.some((s) => has(s.title, r) && s.body.some((b) => !b.level)),
  );
  if (missing.length)
    throw new Error(
      `File Word thiếu mục hoặc mục trống: ${missing.join(", ")}. Tên mục lớn phải dùng kiểu Heading 1`,
    );
  const text = [];
  for (const { title, body } of all) {
    if (SKIP.some((s) => has(title, s))) continue;
    // The first match wins; "Bốn hướng kịch bản" matches none and goes to both tasks.
    const only = ONLY.find(([part]) => has(title, part))?.[1];
    if (only && only !== task) continue;
    const samples = has(title, "kịch bản mẫu");
    const parts = split(body, 2)
      .filter((p) => !SKIP.some((s) => has(p.title, s)))
      // Only samples the person has approved may set the example.
      .filter((p) => !samples || p.body.some((b) => /trạng thái:?\s*đã duyệt/i.test(b.text.normalize("NFC"))))
      .map((p) =>
        [p.title && `#### ${p.title}`, ...p.body.map((b) => (b.level ? `**${b.text}**` : b.text))]
          .filter(Boolean)
          .join("\n\n")
          .replace(/^(- .*)\n\n(?=- )/gm, "$1\n"),
      )
      .filter(Boolean);
    if (parts.length) text.push(`### ${title}\n\n${parts.join("\n\n")}`);
  }
  return text.join("\n\n");
};

/** Reads the file, waiting a moment when it is being saved. */
const load = async (file) => {
  if (!existsSync(file)) throw new Error(`Không thấy file Word: ${file}`);
  for (let left = 5; ; left--)
    try {
      const data = readFileSync(file);
      unzip(data, "word/document.xml");
      return data;
    } catch (error) {
      if (!left) throw new Error(`Chưa đọc được file Word, thử lưu và đóng lại: ${error.message}`);
      await new Promise((r) => setTimeout(r, 500));
    }
};

/** Keeps a copy of every version that was used. */
const backup = (data) => {
  const dir = join(DIR, "backup/doi-song");
  mkdirSync(dir, { recursive: true });
  const last = readdirSync(dir).filter((f) => f.endsWith(".docx")).sort().at(-1);
  if (last && readFileSync(join(dir, last)).equals(data)) return;
  const now = new Date();
  const local = new Date(now - now.getTimezoneOffset() * 60000).toISOString();
  writeFileSync(join(dir, `${local.slice(0, 19).replace("T", "_").replaceAll(":", "")}.docx`), data);
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href)
  try {
    const task = process.argv[2];
    if (!["generate-ideas", "generate-script"].includes(task))
      throw new Error("Cần generate-ideas hoặc generate-script");
    const data = await load(join(DIR, NAME));
    const text = channelText(data, task);
    backup(data);
    console.log(`RESULT:${Buffer.from(JSON.stringify({ task, text })).toString("base64")}`);
  } catch (error) {
    console.log(`PHASE_ERROR: ${error.message}`);
    process.exitCode = 1;
  }
