"""Rebuild this job's score and caption cues from the supplied WAV."""
import json
from pathlib import Path
import re
import unicodedata
import wave

import numpy as np
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parents[1] / "public" / "creative-129"
META = json.loads((ASSETS / "narration.json").read_text(encoding="utf-8"))
STARTS = [0, 5.41, 11.09, 14.35, 18.94, 27, 32.63, 41.06, 44.31, 48.98,
          56.74, 66.72, 71.04, 78.15, 85.26, 88.23, 94.58, 101.19, 105.18,
          109.99, 118.06]


def captions(rate, speech):
    script = unicodedata.normalize("NFC", META["narration"])
    sentences = re.split(r"(?<=\.)\s+", script)
    assert len(sentences) == len(STARTS)
    font = TTFont("C:/Windows/Fonts/arialbd.ttf"); cmap = font.getBestCmap(); widths = font["hmtx"].metrics; units = font["head"].unitsPerEm
    rms = np.sqrt(np.mean(speech.reshape(-1, rate // 100)**2, axis=1))
    changes = np.flatnonzero(np.diff(np.r_[False, rms < .005, False]))
    pauses = [(a / 100, b / 100) for a, b in changes.reshape(-1, 2) if b - a >= 10]
    cues = []
    for start, end, sentence in zip(STARTS, [*STARTS[1:], META["duration_seconds"]], sentences):
        lines = [""]
        for word in sentence.split():
            extended = f"{lines[-1]} {word}".strip()
            if sum(widths[cmap[ord(c)]][0] for c in extended) * 34 / units > 456:
                lines.append(word)
            else:
                lines[-1] = extended
        pages = [lines[0]] if len(lines) % 2 else []
        lines = lines[len(pages):]
        pages.extend("\n".join(lines[i:i+2]) for i in range(0, len(lines), 2))
        weights = [sum(len(word)**.65 for word in page.split()) for page in pages]
        speech_end = next((a for a, b in pauses if abs(b - end) <= .06 and end - a <= .76), end)
        boundaries = [start]
        for i in range(1, len(pages)):
            estimate = start + (speech_end - start) * sum(weights[:i]) / sum(weights)
            near = [b for a, b in pauses if abs(estimate - b) <= .29 and a > boundaries[-1] + .65]
            boundaries.append(min(near, key=lambda value: abs(estimate - value), default=estimate))
        boundaries.append(end)
        for page, begin, finish in zip(pages, boundaries, boundaries[1:]):
            cues.append({"text": page, "startMs": round(begin * 1000), "endMs": round(finish * 1000),
                         "timestampMs": None, "confidence": None})
    assert " ".join(" ".join(cue["text"].split()) for cue in cues) == script
    assert all(cue["endMs"] > cue["startMs"] for cue in cues)
    (HERE / "captions.json").write_text(json.dumps(cues, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(cues)} verbatim caption pages")


def soundtrack(rate, speech):
    score = np.zeros((len(speech), 2), dtype=np.float64)

    def note(start, length, midi, gain, pan, voice):
        first = int(start * rate)
        count = min(int(length * rate), len(score) - first)
        time = np.arange(count) / rate
        phase = 2 * np.pi * (440 * 2**((midi - 69) / 12)) * time
        attack, decay, partials = {
            "pluck": (.013, 4.9, [(1, 1), (2, .36), (3, .20), (5, .07)]),
            "felt": (.025, 1.65, [(1, 1), (2.004, .30), (3.012, .10), (4.03, .06)]),
            "bow": (.45, .43, [(1, 1), (2, .24), (3, .12)]),
        }[voice]
        tone = sum(level * np.sin(phase * multiple) * np.exp(-time * (multiple - 1) * 1.4)
                   for multiple, level in partials)
        envelope = np.minimum(time / attack, 1) * np.exp(-time * decay)
        envelope *= np.minimum((count / rate - time) / min(length / 2, .24), 1)
        score[first:first + count] += (tone * envelope * gain)[:, None] * [1 - pan, pan]

    # The descending three-note phrase moves from a 6/8 dance to broken figures and a felt-piano reprise.
    opening = [[50, 57, 65, 69], [55, 62, 67, 70], [48, 55, 64, 67], [45, 57, 61, 64]]
    for bar in range(10):
        root, fifth, third, top = opening[bar % 4]
        start = .12 + bar * 1.48
        for beat, pitch in enumerate([root, fifth, third, top, third, fifth]):
            note(start + beat * .246, .66, pitch, .21 if beat in (0, 3) else .123, .39, "pluck")
        for offset, pitch in zip((.68, .97, 1.22), (top + 12, top + 10, third + 12)):
            note(start + offset, .68, pitch, .11 if bar % 2 == 0 else .065, .66, "pluck")

    roots = [38, 34, 43, 37, 38, 41, 34, 33]
    for bar in range(20):
        start = 14.32 + bar * 2.05
        root = roots[bar % len(roots)]
        note(start, 2.55, root, .22, .47, "bow")
        note(start + .22, 2.35, root + (6 if bar % 3 else 7), .11, .62, "bow")
        for offset, interval in zip((.12, .47, 1.26), (24, 20, 18)):
            note(start + offset, 1.28, root + interval, .135 + .002 * bar, .38, "felt")
        if bar >= 7:
            note(start + .86, .6, root + 12, .15, .58, "pluck")

    for start, bass, pitch in [(56.3, 50, 65), (60.4, 46, 62), (64.2, 43, 60),
                               (68.5, 45, 61), (73.1, 38, 57), (76.1, 45, 60)]:
        note(start, 3.6, bass, .22, .43, "felt")
        note(start + .28, 2.9, pitch, .25, .62, "felt")
        note(start + 1.21, 2.7, pitch - 3, .16, .54, "felt")

    recovered = [[50, 57, 64, 69], [46, 53, 62, 65], [48, 55, 62, 67], [45, 52, 60, 64]]
    for bar in range(12):
        start = 77.92 + bar * 3.78
        chord = recovered[bar % 4]
        note(start, 3.8, chord[0], .22, .39, "felt")
        note(start + .3, 3.5, chord[1], .16, .58, "felt")
        for offset, pitch in zip((.76, 1.46, 2.52), (chord[3] + 12, chord[3] + 10, chord[2] + 12)):
            note(start + offset, 2.65, pitch, .15, .62, "felt")
        note(start + 1.7, 2.2, chord[2], .11, .38, "bow")
    for pitch, pan in [(38, .40), (57, .56), (64, .62), (74, .56)]:
        note(123.24, 1.64, pitch, .085, pan, "felt")

    for delay, gain in ((.071, .17), (.143, .1), (.217, .06)):
        offset = int(delay * rate)
        score[offset:] += score[:-offset, ::-1] * gain
    time = np.arange(len(speech)) / rate
    window = rate // 20
    rms = np.sqrt(np.mean(np.pad(speech, (0, (-len(speech)) % window)).reshape(-1, window)**2, axis=1))
    activity = np.convolve(np.minimum(rms / .11, 1), np.hanning(13) / 6, mode="same")
    duck = 1 - .31 * np.interp(time, (np.arange(len(activity)) + .5) / 20, activity)
    shape = np.interp(time, [0, .5, 49, 55, 56.2, 57, 75, 80, 122, 124.88],
                      [0, 1, 1, .63, .22, .68, .86, 1, 1, 0])
    score *= (duck * shape)[:, None]
    score *= .84 / np.max(np.abs(score))
    output = np.round(score * 32767).astype("<i2")
    with wave.open(str(ASSETS / "under-the-ash.wav"), "wb") as wav:
        wav.setparams((2, 2, rate, 0, "NONE", "not compressed"))
        wav.writeframes(output.tobytes())

    def db(signal):
        return round(20 * np.log10(np.sqrt(np.mean(signal**2))), 1)

    for start, end in [(0, 14), (14, 56), (56, 78), (78, 124.88)]:
        part = slice(int(start * rate), int(end * rate))
        print(f"{start:g}-{end:g}s speech {db(speech[part])} dBFS / score at 0.165 {db(score[part] * .165)} dBFS")
    mix = speech[:, None] + score * .165
    print(f"Mixed peak {20*np.log10(np.max(np.abs(mix))):.2f} dBFS")


if __name__ == "__main__":
    with wave.open(str(ASSETS / "narration.wav")) as source:
        assert source.getnchannels() == 1 and source.getsampwidth() == 2
        rate = source.getframerate()
        signal = np.frombuffer(source.readframes(source.getnframes()), "<i2") / 32768
    assert abs(len(signal) / rate - META["duration_seconds"]) < .001
    captions(rate, signal)
    soundtrack(rate, signal)
