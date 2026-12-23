// Estimates caption timing by fitting the script's phrases to the voice's pauses.
import { readFileSync } from "node:fs";

const readWav = (file) => {
  const b = readFileSync(file);
  let at = 12;
  let rate = 24000;
  while (at + 8 <= b.length) {
    const id = b.toString("ascii", at, at + 4);
    const size = b.readUInt32LE(at + 4);
    if (id === "fmt ") rate = b.readUInt32LE(at + 12);
    if (id === "data") {
      const end = Math.min(b.length, at + 8 + size);
      return { rate, data: b.subarray(at + 8, end) };
    }
    at += 8 + size + (size % 2);
  }
  throw new Error("Narration WAV has no data");
};

const weigh = (s) => s.replace(/[^\p{L}\p{N}]/gu, "").length + 2;

/** Splits a clause into caption lines of about `max` characters. */
const linesOf = (clause, max = 44) => {
  const count = Math.ceil(clause.length / max);
  const goal = clause.length / count;
  const out = [];
  let line = "";
  for (const word of clause.split(/\s+/)) {
    if (
      line &&
      out.length < count - 1 &&
      line.length + word.length / 2 > goal
    ) {
      out.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  return [...out, line];
};

export const timeNarration = (wav, text, fps = 30) => {
  const { rate, data } = readWav(wav);
  const hop = Math.round(rate / 50);
  const levels = [];
  for (let i = 0; i + hop * 2 <= data.length; i += hop * 2) {
    let sum = 0;
    for (let j = 0; j < hop; j++) sum += data.readInt16LE(i + j * 2) ** 2;
    levels.push(Math.sqrt(sum / hop));
  }
  const loud = [...levels].sort((a, b) => a - b)[
    Math.floor(levels.length * 0.9)
  ];
  const voiced = levels.map((l) => l > loud * 0.06);
  const spoken = [0];
  voiced.forEach((v, i) => spoken.push(spoken[i] + (v ? 1 : 0)));
  const total = voiced.length;

  // Places where one clause may end and the next begin: pauses, or anywhere on
  // a coarse grid at a price, since the voice may run through a comma.
  const spots = [];
  for (let i = 0; i < total; ) {
    let j = i;
    while (j < total && !voiced[j]) j++;
    if (j - i >= 4 && i > 0 && j < total) spots.push({ from: i, to: j });
    i = Math.max(j, i) + 1;
  }
  const pauses = [...spots];
  for (let i = 10; i < total; i += 10)
    if (voiced[i]) spots.push({ from: i, to: i });
  spots.sort((a, b) => a.from - b.from);
  const lead = Math.max(0, voiced.indexOf(true));
  const nodes = [
    { from: lead, to: lead },
    ...spots,
    { from: total, to: total },
  ];
  const quiet = [0];
  for (let i = 0, k = 0; i < total; i++) {
    while (k < pauses.length && pauses[k].from < i) k++;
    const p = pauses[k];
    quiet.push(
      quiet[i] + (p && p.from === i ? Math.max(0, p.to - p.from - 8) : 0),
    );
  }

  const clauses = text
    .normalize("NFC")
    .split(/(?<=[.!?…;:,])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const pace = spoken[total] / clauses.reduce((n, c) => n + weigh(c), 0);
  let cost = nodes.map((_, i) => (i ? Infinity : 0));
  const back = [];
  for (const [c, clause] of clauses.entries()) {
    const expected = weigh(clause) * pace;
    const ends = /[.!?…]$/.test(clause);
    const next = nodes.map(() => Infinity);
    const from = nodes.map(() => -1);
    for (let j = 1; j < nodes.length; j++) {
      const last = j === nodes.length - 1;
      if (last !== (c === clauses.length - 1)) continue;
      const pause = nodes[j].to - nodes[j].from;
      const edge = last
        ? 0
        : (pause ? 0 : ends ? 9 : 2.5) -
          Math.min(pause, 30) * (ends ? 0.16 : 0.06);
      for (let i = j - 1; i >= 0; i--) {
        if (cost[i] === Infinity) continue;
        const length = spoken[nodes[j].from] - spoken[nodes[i].to];
        if (length > expected * 2.2 + 25) break;
        if (length < expected * 0.4) continue;
        const inside = quiet[nodes[j].from] - quiet[nodes[i].to];
        const sum =
          cost[i] +
          edge +
          (length - expected) ** 2 / (expected * 5) +
          inside * 0.14;
        if (sum < next[j]) {
          next[j] = sum;
          from[j] = i;
        }
      }
    }
    cost = next;
    back.push(from);
  }
  // Fall back to even pacing if the audio cannot match the text at all.
  const cuts = [];
  if (cost[nodes.length - 1] < Infinity) {
    let j = nodes.length - 1;
    for (let c = clauses.length - 1; c >= 0; c--) {
      const i = back[c][j];
      cuts[c] = [nodes[i].to, nodes[j].from];
      j = i;
    }
  } else {
    let sum = 0;
    const place = (n) =>
      Math.max(
        0,
        spoken.findIndex((s) => s >= n * pace - 0.5),
      );
    clauses.forEach((clause, c) => {
      const start = place(sum);
      sum += weigh(clause);
      cuts[c] = [start, place(sum)];
    });
  }

  const lines = [];
  clauses.forEach((clause, c) => {
    const [a, b] = cuts[c];
    const parts = linesOf(clause);
    const all = parts.reduce((n, p) => n + weigh(p), 0);
    let sum = 0;
    for (const part of parts) {
      const at = (share) => {
        const goal = spoken[a] + (spoken[b] - spoken[a]) * share;
        return share >= 1
          ? b
          : Math.max(
              a,
              spoken.findIndex((s) => s >= goal),
            );
      };
      const start = at(sum / all);
      sum += weigh(part);
      lines.push({ text: part, start, end: at(sum / all) });
    }
  });
  // Join short comma phrases so captions do not flicker.
  const joined = [];
  for (const line of lines) {
    const last = joined[joined.length - 1];
    if (
      last &&
      /,$/.test(last.text) &&
      last.text.length + line.text.length < 40
    ) {
      last.text += ` ${line.text}`;
      last.end = line.end;
    } else joined.push(line);
  }
  return joined.map((l, i) => ({
    text: l.text,
    from: Math.round((l.start / 50) * fps),
    to: Math.round(
      (Math.min(l.end + 10, joined[i + 1]?.start ?? total) / 50) * fps,
    ),
  }));
};
