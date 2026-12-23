"""Generate the original score and engraving texture for creative-124.

Run from any directory using the existing Python and NumPy.
The two supplied narration files are read-only inputs.
"""
import json
from pathlib import Path
import struct
import wave
import zlib

import numpy as np


ASSETS = Path(__file__).resolve().parents[2] / "public" / "creative-124"
RATE = 48000
BEAT = 60 / 72
BAR = BEAT * 4
TAU = np.pi * 2


def read_narration():
    with wave.open(str(ASSETS / "narration.wav"), "rb") as wav:
        assert (wav.getnchannels(), wav.getsampwidth()) == (1, 2)
        pcm = np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2")
        return pcm.astype(np.float64) / 32768, wav.getframerate()


def write_music():
    metadata = json.loads((ASSETS / "narration.json").read_text(encoding="utf-8"))
    seconds = metadata["duration_frames"] / metadata["fps"]
    count = round(seconds * RATE)
    time = np.arange(count) / RATE
    bed = np.zeros((count, 2), dtype=np.float64)
    rng = np.random.default_rng(124)

    def add(start, shape, gain, pan):
        offset = round(start * RATE)
        remaining = min(len(shape), count - offset)
        if remaining > 0:
            spread = (pan + 1) * np.pi / 4
            bed[offset:offset + remaining] += shape[:remaining, None] * gain * np.array(
                [np.cos(spread), np.sin(spread)]
            )

    def note(start, midi, duration, gain, pan, lead=False):
        t = np.arange(round(RATE * duration)) / RATE
        frequency = 440 * 2 ** ((midi - 69) / 12)
        if lead:
            bend = -2.6 * np.exp(-t * 11) + 0.18 * np.sin(TAU * 4.7 * t) * (1 - np.exp(-t * 3))
            phase = TAU * np.cumsum(frequency * 2 ** (bend / 12)) / RATE
            timbre = (
                np.sin(phase)
                + .31 * np.sin(phase * 2 + .22)
                + .13 * np.sin(phase * 3)
                + .055 * np.sin(phase * 5) * np.exp(-5 * t)
            )
            body = (1 - np.exp(-t * 34)) * np.exp(-t * 1.65)
        else:
            phase = TAU * frequency * t
            timbre = (
                np.sin(phase) + .32 * np.sin(2 * phase) * np.exp(-3 * t)
                + .15 * np.sin(3 * phase + .35) * np.exp(-5 * t)
            )
            body = (1 - np.exp(-t * 130)) * np.exp(-t * 3.1)
        tail = np.sin(np.pi / 2 * np.clip((duration - t) / .23, 0, 1)) ** 2
        shape = timbre * body * tail
        add(start, shape, gain, pan)
        add(start + .23, shape, gain * .12, -pan*.7)
        add(start + .47, shape, gain * .048, -pan)

    def drum(start, intensity, high=False):
        t = np.arange(round(.63 * RATE)) / RATE
        phase = TAU * ((95 if high else 63) * t + 4.2 * (1 - np.exp(-t * 22)))
        strike = (1 - np.exp(-t * 240)) * np.exp(-t * (16 if high else 9.5))
        skin = np.sin(phase) + .31 * np.sin(phase * 1.57) * np.exp(-t * 17)
        click = rng.uniform(-1, 1, len(t)) * np.exp(-t * 135)
        add(start, (skin + .18 * click) * strike, intensity, .12 if high else 0)

    # A rising D–F–G–A cell returns in a higher register before settling on D.
    # The lead's pitch glides evoke the đàn bầu. Plucked answers and skin drums
    # gather momentum under trade and ideas, then thin out over the atlas.
    melody = [
        [(0,62,1.2), (1.45,65,.8), (2.45,67,1.2)],
        [(0,69,1.6), (2.15,67,.8), (3.1,65,.8)],
        [(0,62,1.3), (2,60,.75), (3,62,.85)],
        [(0,57,1.4), (1.8,60,.75), (2.8,62,1.2)],
        [(0,62,.85), (1,65,.8), (2,67,.85), (3,69,.9)],
        [(0,72,1.2), (1.6,69,.8), (2.6,67,1.2)],
        [(0,65,.8), (.95,67,.72), (1.8,69,.74), (2.65,72,1.2)],
        [(0,74,.9), (1,72,.74), (1.85,69,.72), (2.8,67,1.1)],
        [(0,65,.8), (.9,67,.7), (1.8,69,.9), (2.85,72,1.12)],
        [(0,74,1.15), (1.25,76,.65), (2,74,.85), (3,72,.9)],
        [(0,69,1.2), (1.55,72,.7), (2.45,74,1.4)],
        [(0,76,1.1), (1.6,74,1.12), (3,69,1.05)],
        [(0,67,.8), (.92,65,.7), (1.78,62,2.1)],
        [(0,62,.65)],
    ]
    harmonies = [
        (50,57,65), (48,55,64), (46,53,62), (45,52,60),
        (50,57,65), (48,55,67), (46,53,62), (48,55,64),
        (50,57,65), (53,60,69), (55,62,70), (48,55,67),
        (50,57,65), (50,57,62),
    ]
    for bar, (phrase, chord) in enumerate(zip(melody, harmonies)):
        start = bar * BAR
        dense = 4 <= bar <= 10
        strength = .96 + .16 * dense
        for beat, midi, beats in phrase:
            note(start + beat * BEAT, midi, beats * BEAT + .24, .26 * strength, -.19, lead=True)
        for index, beat in enumerate((0, .75, 1.5, 2.5, 3.25) if dense else (0, 1.5, 2.75)):
            note(start + beat * BEAT, chord[index % 3], 1.64, .178 if index == 0 else .113, .29)
        note(start, chord[0] - 12, 1.9, .076, 0)
        if bar < 13:
            drum(start, .117 if dense else .075)
            drum(start + 2 * BEAT, .099 if dense else .056)
        if dense:
            drum(start + 1.5 * BEAT, .059, high=True)
            drum(start + 3.5 * BEAT, .067, high=True)

    speech, speech_rate = read_narration()
    step = speech_rate // 30
    powers = np.mean(np.pad(speech**2, (0, (-len(speech)) % step)).reshape(-1, step), axis=1)
    envelope = np.sqrt(np.convolve(powers, np.hanning(13) / np.hanning(13).sum(), mode="same"))
    duck = 1 - .26 * np.clip((envelope - .018) / .14, 0, 1)
    bed *= np.interp(time, (np.arange(len(duck)) + .5) / 30, duck)[:, None]
    fade_in = np.sin(np.pi / 2 * np.minimum(time/.54, 1)) ** 2
    fade_out = np.sin(np.pi / 2 * np.clip((seconds-time)/1.55, 0, 1)) ** 2
    bed *= (fade_in * fade_out)[:, None]
    bed *= .68 / np.max(np.abs(bed))
    pcm = np.round(bed * 32767).astype("<i2")
    with wave.open(str(ASSETS / "dong-to.wav"), "wb") as wav:
        wav.setparams((2, 2, RATE, count, "NONE", "not compressed"))
        wav.writeframes(pcm.tobytes())

    gain = .14
    voice = np.interp(time, np.arange(len(speech))/speech_rate, speech, right=0)
    mixed = voice[:, None] + bed * gain
    active = np.interp(time, (np.arange(len(envelope))+.5)/30, envelope) > .03

    def db(samples):
        return round(20 * np.log10(np.sqrt(np.mean(samples**2))), 1)

    assert np.max(np.abs(mixed)) < 1
    print(f"Voice: {len(speech)/speech_rate:.3f} s, {speech_rate} Hz mono")
    print(f"Music: {count/RATE:.3f} s, {RATE} Hz stereo")
    print(f"Speech / bed during voiced sections: {db(voice[active])} / {db((bed*gain)[active])} dBFS RMS")
    print(f"Mix peak: {20*np.log10(np.max(np.abs(mixed))):.1f} dBFS")


def write_grain():
    rng = np.random.default_rng(79124)
    grain = np.clip(rng.normal(127, 35, (1280, 720)), 0, 255).astype(np.uint8)
    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    header = struct.pack(">IIBBBBB", grain.shape[1], grain.shape[0], 8, 0, 0, 0, 0)
    pixels = b"".join(b"\0" + row.tobytes() for row in grain)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
    png += chunk(b"IDAT", zlib.compress(pixels)) + chunk(b"IEND", b"")
    (ASSETS / "film-grain.png").write_bytes(png)


if __name__ == "__main__":
    write_music()
    write_grain()
