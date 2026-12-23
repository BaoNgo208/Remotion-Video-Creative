// Renders creative/<job>/music.json to public/<job>/music.wav (original music).
// { "bpm": 84, "chords": ["Dm","Bb","F","C"], "lead": "marimba|piano|pluck",
//   "seed": 3, "intensity": [[0, 0.5], [600, 0.9]] }   intensity: [frame, 0..1]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { checkJob } from "./job-render.mjs";

const job = checkJob(process.argv[2]);
const meta = JSON.parse(readFileSync(`public/${job}/narration.json`, "utf8"));
const song = JSON.parse(readFileSync(`creative/${job}/music.json`, "utf8"));
const bpm = Math.min(150, Math.max(50, Number(song.bpm) || 84));
const lead = ["marimba", "piano", "pluck"].includes(song.lead)
  ? song.lead
  : "piano";
const NOTES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const chords = (song.chords ?? []).map((name) => {
  const m = /^([A-G])([#b]?)(m|maj7|m7|7|sus2|sus4)?$/.exec(name);
  if (!m) throw new Error(`Unknown chord ${name}`);
  const root = NOTES[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
  const shape = {
    undefined: [0, 4, 7, 12],
    m: [0, 3, 7, 12],
    maj7: [0, 4, 7, 11],
    m7: [0, 3, 7, 10],
    7: [0, 4, 7, 10],
    sus2: [0, 2, 7, 12],
    sus4: [0, 5, 7, 12],
  }[m[3]];
  return { root, shape };
});
if (chords.length < 2 || chords.length > 32)
  throw new Error("Give 2 to 32 chords");

const rate = 32000;
const seconds = meta.duration_seconds + 0.5;
const total = Math.ceil(seconds * rate);
const out = [new Float32Array(total), new Float32Array(total)];
let s = Math.abs(Math.floor(Number(song.seed) || 1)) + 11;
const random = () => (s = (s * 16807) % 2147483647) / 2147483647;
const keys = Array.isArray(song.intensity) ? song.intensity : [[0, 0.7]];
const intensity = (time) => {
  const f = time * 30;
  let before = keys[0];
  for (const k of keys) {
    if (k[0] > f) {
      const t = Math.max(0, (f - before[0]) / Math.max(1, k[0] - before[0]));
      return before[1] + (k[1] - before[1]) * t;
    }
    before = k;
  }
  return before[1];
};
const VOICES = {
  marimba: {
    partials: [
      [1, 1],
      [3.93, 0.22],
      [9.2, 0.05],
    ],
    decay: 5.5,
    attack: 0.003,
  },
  piano: {
    partials: [
      [1, 1],
      [2.001, 0.42],
      [3.004, 0.2],
      [4.01, 0.09],
    ],
    decay: 2.6,
    attack: 0.004,
  },
  pluck: {
    partials: [
      [1, 1],
      [2, 0.5],
      [3, 0.33],
      [4, 0.2],
      [5, 0.12],
    ],
    decay: 4,
    attack: 0.002,
  },
  bass: {
    partials: [
      [1, 1],
      [2, 0.25],
    ],
    decay: 1.5,
    attack: 0.012,
  },
  pad: {
    partials: [
      [1, 1],
      [1.004, 0.9],
      [2, 0.18],
    ],
    decay: 0,
    attack: 0.9,
  },
};
const play = (voice, midi, start, length, gain, pan) => {
  const { partials, decay, attack } = VOICES[voice];
  const hz = 440 * 2 ** ((midi - 69) / 12);
  const from = Math.max(0, Math.floor(start * rate));
  const to = Math.min(total, Math.floor((start + length) * rate));
  for (let i = from; i < to; i++) {
    const t = i / rate - start;
    const envelope =
      Math.min(1, t / attack) *
      Math.exp(-decay * t) *
      Math.min(1, (length - t) / Math.min(0.6, length * 0.4));
    let v = 0;
    for (const [k, a] of partials)
      v +=
        a *
        Math.exp(-t * decay * (k - 1) * 0.35) *
        Math.sin(2 * Math.PI * hz * k * t);
    v *= envelope * gain;
    out[0][i] += v * (1 - pan);
    out[1][i] += v * pan;
  }
};
const beat = 60 / bpm;
for (let bar = 0; bar * beat * 4 < seconds; bar++) {
  const at = bar * beat * 4;
  const { root, shape } = chords[bar % chords.length];
  const level = Math.max(0, Math.min(1, intensity(at)));
  if (level < 0.03) continue;
  const base = 48 + root;
  shape
    .slice(0, 3)
    .forEach((n, i) =>
      play("pad", base + 12 + n, at, beat * 4.4, 0.05 * level, 0.3 + 0.2 * i),
    );
  play("bass", base - 12, at, beat * 2.2, 0.2 * level, 0.5);
  if (level > 0.55)
    play("bass", base - 5, at + beat * 2, beat * 1.8, 0.14 * level, 0.5);
  for (let step = 0; step < 8; step++) {
    if (random() > 0.3 + 0.55 * level && step !== 0) continue;
    const note =
      shape[Math.floor(random() * shape.length)] + (random() > 0.72 ? 12 : 0);
    const late = (step % 2) * beat * 0.05 + random() * 0.012;
    play(
      lead,
      base + 24 + note,
      at + step * beat * 0.5 + late,
      1.6,
      (0.08 + 0.05 * random()) * (0.5 + level / 2),
      0.35 + 0.3 * random(),
    );
  }
}
let peak = 0.001;
for (const c of out) for (const v of c) peak = Math.max(peak, Math.abs(v));
const wav = Buffer.alloc(44 + total * 4);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + total * 4, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(total * 4, 40);
for (let i = 0; i < total; i++) {
  const edge = Math.min(1, i / (rate * 0.4), (total - i) / (rate * 2.2));
  for (const c of [0, 1])
    wav.writeInt16LE(
      Math.round((out[c][i] / peak) * 0.6 * edge * 32767),
      44 + i * 4 + c * 2,
    );
}
mkdirSync(`public/${job}`, { recursive: true });
writeFileSync(`public/${job}/music.wav`, wav);
console.log(
  `MUSIC public/${job}/music.wav ${seconds.toFixed(1)}s; use <Audio volume={0.16}> under the narration`,
);
