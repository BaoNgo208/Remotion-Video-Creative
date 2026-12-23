// Original score for the Pompeii edit. The synthesizer uses no samples.
export function makeScore(seconds) {
  const rate = 10000;
  const samples = Math.ceil(seconds * rate);
  const mix = new Float32Array(samples);
  const motif = [62, 65, 69, 67, 64];
  const voicings = [
    [38, 50, 57, 62, 65], [34, 46, 53, 57, 62],
    [41, 48, 53, 57, 64], [36, 48, 55, 58, 62],
    [39, 51, 58, 62, 65], [33, 45, 52, 58, 61],
  ];
  const passages = [
    {start:0, end:25.60, tempo:72, chords:[0,1,2,3], piano:.38, strings:.10, pulse:0, octave:0, spacing:1},
    {start:25.60, end:43.36, tempo:82, chords:[0,4,1,5], piano:.31, strings:.22, pulse:.13, octave:0, spacing:1},
    {start:43.36, end:63.81, tempo:100, chords:[0,4,5,0], piano:.20, strings:.27, pulse:.28, octave:-12, spacing:1},
    {start:63.81, end:88.55, tempo:91, chords:[4,0,5,5], piano:.16, strings:.31, pulse:.20, octave:-12, spacing:2},
    {start:88.55, end:119.84, tempo:59, chords:[0,1,4,2], piano:.29, strings:.17, pulse:0, octave:12, spacing:2},
    {start:119.84, end:141.54, tempo:73, chords:[2,3,0,1], piano:.27, strings:.20, pulse:.072, octave:0, spacing:1},
    {start:141.54, end:164.95, tempo:60, chords:[0,4,1,5], piano:.23, strings:.23, pulse:0, octave:0, spacing:2},
    {start:164.95, end:189.79, tempo:68, chords:[0,1,2,3,0], piano:.34, strings:.29, pulse:.088, octave:0, spacing:1},
    {start:189.79, end:seconds, tempo:61, chords:[1,2,0,0], piano:.25, strings:.23, pulse:0, octave:0, spacing:1},
  ];
  const tau = Math.PI * 2;
  const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);
  const soft = x => {
    const a = Math.min(1, Math.max(0, x));
    return a * a * (3 - 2 * a);
  };

  function voice(time, duration, midi, gain, instrument) {
    const start = Math.round(time * rate);
    const length = Math.min(Math.ceil(duration * rate), samples - start);
    const frequency = hz(midi);
    const step = tau * frequency / rate;
    for (let i = 0; i < length; i++) {
      const age = i / rate;
      const phase = i * step;
      let wave;
      let envelope;
      if (instrument === "piano") {
        wave = Math.sin(phase) + .34 * Math.sin(phase * 2.003) +
          .14 * Math.sin(phase * 3.007) + .09 * Math.exp(-6 * age) * Math.sin(phase * 6.48);
        const decay = midi < 59 ? 1.48 : 2.08;
        envelope = soft(age / .012) * Math.exp(-age * decay) * soft((duration - age) / .29);
      } else if (instrument === "strings") {
        const vibrato = .115 * Math.sin(tau * (4.1 + midi * .013) * age);
        wave = .53 * Math.sin(phase + vibrato) + .29 * Math.sin(phase * 1.003 + vibrato) +
          .16 * Math.sin(phase * 2.006) + .10 * Math.sin(phase * 2.997);
        envelope = soft(age / Math.min(.94, duration * .32)) * soft((duration - age) / .84);
      } else {
        wave = .80 * Math.sin(phase * (1 + .16 * Math.exp(-age * 9))) + .21 * Math.sin(phase * 2.002);
        envelope = soft(age / .018) * Math.exp(-age * 6.7) * soft((duration - age) / .16);
      }
      mix[start + i] += wave * envelope * gain;
    }
  }

  for (const part of passages) {
    const beat = 60 / part.tempo;
    for (let bar = 0, start = part.start; start < part.end; bar++, start += beat * 4) {
      const chord = voicings[part.chords[bar % part.chords.length]];
      const nextStart = Math.min(start + 4 * beat, part.end);
      const duration = nextStart - start;
      const pressure = .84 + .16 * Math.sin(.53 * bar + .4);
      voice(start + .018, Math.min(2.9, duration + .8), chord[1], part.piano * .62, "piano");
      if (duration > .2) {
        chord.slice(2).forEach((pitch, i) => {
          voice(start + i * .05, duration + .48, pitch, part.strings * (.78 - i * .09) * pressure, "strings");
        });
      }

      if (part.pulse > 0) {
        for (const offset of [0, 1.5, 2.5, 3.5]) {
          const at = start + offset * beat;
          if (at < nextStart - .12) voice(at, .71, chord[0], part.pulse * (offset === 0 ? 1 : .61), "pulse");
        }
      }
      if (bar % part.spacing === 0) {
        const theme = bar % 4 === 3 ? [motif[4], motif[3], motif[1], motif[0]] : motif;
        theme.forEach((pitch, i) => {
          const offset = [0.19, .96, 1.70, 2.54, 3.24][i];
          const at = start + offset * beat + (i % 2) * .014;
          if (at >= nextStart - .07) return;
          const note = part.octave + pitch + (bar % 4 === 2 && i === 3 ? -2 : 0);
          const gain = part.piano * [1, .71, .82, .65, .52][i] * pressure;
          voice(at, 2.25, note, gain, "piano");
          voice(at + .119, 1.9, note, gain * .115, "piano");
        });
      } else if (duration > beat * 1.5) {
        voice(start + beat * 1.16, 2.28, chord[4], part.piano * .75, "piano");
      }
    }
  }

  let power = 0;
  let peak = 0;
  const data = new Uint8Array(44 + samples);
  const wav = new DataView(data.buffer);
  const ascii = (offset, tag) => {
    for (let i = 0; i < tag.length; i++) data[offset + i] = tag.charCodeAt(i);
  };
  ascii(0, "RIFF");
  wav.setUint32(4, data.length - 8, true);
  ascii(8, "WAVE");
  ascii(12, "fmt ");
  wav.setUint32(16, 16, true);
  wav.setUint16(20, 1, true);
  wav.setUint16(22, 1, true);
  wav.setUint32(24, rate, true);
  wav.setUint32(28, rate, true);
  wav.setUint16(32, 1, true);
  wav.setUint16(34, 8, true);
  ascii(36, "data");
  wav.setUint32(40, samples, true);

  for (let i = 0; i < samples; i++) {
    const time = i / rate;
    const signal = Math.tanh(mix[i] * 1.38) * .87 * soft(time / 1.9) * soft((seconds - time) / 4.2);
    peak = Math.max(peak, Math.abs(signal));
    power += signal * signal;
    data[i + 44] = Math.round(128 + 127 * signal);
  }
  return {data, peak, rms:Math.sqrt(power / samples), duration:samples / rate};
}

if (typeof process !== "undefined" && process.argv[1]?.endsWith("music.mjs")) {
  const {readFileSync, writeFileSync} = await import("node:fs");
  const folder = new URL("../../public/creative-130/", import.meta.url);
  const narration = JSON.parse(readFileSync(new URL("narration.json", folder), "utf8"));
  const score = makeScore(narration.duration_frames / narration.fps);
  writeFileSync(new URL("beneath-the-ash.wav", folder), new Uint8Array(score.data), {flag:"wx"});
  console.log({duration:score.duration, peak:score.peak, rms:score.rms});
}
