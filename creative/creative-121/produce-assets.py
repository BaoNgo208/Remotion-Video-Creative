"""Produce the original felt-piano score, ducking curve and paper texture."""
from pathlib import Path
import json
import wave

import numpy as np
import struct
import zlib

JOB = Path(__file__).resolve().parent
ASSETS = JOB.parents[1] / "public" / JOB.name
RATE = 24000


def note(score, start, midi, strength, duration):
    start = round(start * RATE)
    count = min(round(duration * RATE), len(score) - start)
    t = np.arange(count) / RATE
    omega = 2 * np.pi * 440 * 2 ** ((midi - 69) / 12)
    strike = sum(
        gain * np.exp(-t / decay) * np.sin(omega * ratio * t)
        for ratio, gain, decay in [
            (1, .88, 1.1), (1.003, .11, .72), (2.002, .22, .43),
            (3.012, .08, .24), (4.03, .035, .11),
        ]
    )
    attack = 1 - np.exp(-t / .009)
    release = np.clip((duration - t) / .42, 0, 1)
    score[start:start + count] += strength * attack * release * strike


def db(samples):
    return 20 * np.log10(np.sqrt(np.mean(samples ** 2)))


def main():
    meta = json.loads((ASSETS / "narration.json").read_text(encoding="utf-8"))
    with wave.open(str(ASSETS / "narration.wav"), "rb") as wav:
        assert (wav.getframerate(), wav.getnchannels(), wav.getsampwidth()) == (RATE, 1, 2)
        voice = np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2") / 32768
    assert len(voice) / RATE == meta["duration_seconds"]
    assert np.ceil(len(voice) / RATE * meta["fps"]) == meta["duration_frames"]

    # E–G–A returns in inversion at the wall, then descends over C major.
    bars = [
        (0.00, (45,52,60), ((.36,64),(1.06,67),(1.78,69),(2.70,64))),
        (3.25, (41,48,57), ((.39,64),(1.14,67),(2.18,69))),
        (6.45, (48,55,62), ((.43,72),(1.33,69),(2.25,67))),
        (9.65, (43,50,59), ((.48,64),(1.66,62),(2.60,67))),
        (13.10,(45,52,60), ((.37,69),(1.24,67),(2.39,64))),
        (16.35,(41,48,57), ((.52,65),(1.77,64),(2.85,60))),
        (19.45,(43,50,59), ((.35,62),(1.53,67),(2.48,69))),
        (22.65,(40,47,55), ((.55,67),(1.72,64),(2.63,62))),
        (25.90,(41,48,57), ((.48,64),(1.45,67),(2.21,69))),
        (29.00,(43,50,62), ((.48,72),(1.46,69),(2.64,67))),
        (32.35,(45,52,60), ((.48,76),(1.21,79),(2.26,81))),
        (35.50,(41,48,57), ((.44,76),(1.44,72),(2.58,69))),
        (38.00,(48,55,64), ((.43,67),(1.20,64))),
    ]
    score = np.zeros(len(voice))
    for start, chord, melody in bars:
        for index, pitch in enumerate(chord):
            note(score, start + index * .27, pitch, (.32,.25,.19)[index], 3.8)
        for index, (offset, pitch) in enumerate(melody):
            note(score, start + offset, pitch, .40 - .035 * (index % 3), 2.85)

    stereo = np.stack((score.copy(), score.copy()), axis=1)
    for channel, seconds, gain in [(0,.031,.13), (1,.046,.16), (0,.113,.08), (1,.149,.09)]:
        delay = round(seconds * RATE)
        stereo[delay:, channel] += score[:-delay] * gain
    stereo *= .89 / np.max(np.abs(stereo))
    with wave.open(str(ASSETS / "piano-after-the-city.wav"), "wb") as wav:
        wav.setparams((2, 2, RATE, len(stereo), "NONE", "not compressed"))
        wav.writeframes(np.round(stereo * 32767).astype("<i2").tobytes())

    block = RATE // meta["fps"]
    padded = np.pad(voice, (0, meta["duration_frames"] * block - len(voice)))
    level = np.sqrt(np.mean(padded.reshape(-1, block) ** 2, axis=1))
    detector = np.convolve(np.minimum(level / .085, 1), np.ones(11) / 11, mode="same")
    t = np.arange(len(level)) / meta["fps"]
    fade = np.minimum(t / .7, 1) * np.minimum((len(voice) / RATE - t) / 1.45, 1)
    gain = np.round(np.clip(fade, 0, 1) * (.29 - .11 * detector), 4)
    (JOB / "music-gain.json").write_text(json.dumps(gain.tolist()), encoding="utf-8")
    music = stereo * np.repeat(gain, block)[:len(voice), None]
    mix = voice[:, None] + music
    speech = np.repeat(level > .025, block)[:len(voice)]
    print(f"Voice {db(voice):.1f} dBFS RMS, music {db(music):.1f} dBFS RMS")
    print(f"Mixed peak {20 * np.log10(np.max(np.abs(mix))):.1f} dBFS")
    print(f"Speech frames: voice {db(voice[speech]):.1f} / music {db(music[speech]):.1f} dBFS RMS")

    rng = np.random.default_rng(121)
    grain = rng.normal(125, 40, (192, 192)).clip(0, 255).astype("uint8")
    def chunk(kind, payload):
        return struct.pack('>I', len(payload)) + kind + payload + struct.pack('>I', zlib.crc32(kind + payload))

    rows = b''.join(bytes(1) + row.tobytes() for row in grain)
    header = struct.pack('>IIBBBBB', 192, 192, 8, 0, 0, 0, 0)
    (ASSETS / 'paper-grain.png').write_bytes(bytes.fromhex('89504e470d0a1a0a') + chunk(b'IHDR', header) + chunk(b'IDAT', zlib.compress(rows)) + chunk(b'IEND', b''))


if __name__ == "__main__":
    main()
