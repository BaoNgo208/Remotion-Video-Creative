"""Generate the original 45-second wind, stone and dawn score."""
from array import array
from math import exp, pi, sin, tanh
from pathlib import Path
from random import Random
import wave

rate = 24_000
duration = 45
destination = Path(__file__).resolve().parents[2] / "public" / "creative-115" / "dawn-score.wav"
destination.parent.mkdir(parents=True, exist_ok=True)
noise = Random(115)
samples = array("h")
wind = 0.0
stone_cues = (7.5, 9.1, 15.1, 22.7)
notes = [(s, f) for s, f in (
    (23, 146.83), (25.1, 174.61), (27.5, 220), (29.65, 293.66),
    (32, 261.63), (34, 220), (36, 196), (39, 146.83),
)]
for i in range(rate * duration):
    t = i / rate
    wind += (noise.uniform(-1, 1) - wind) * 0.055
    ambient = 0.11 * wind * (0.7 + 0.3 * sin(2 * pi * 0.21 * t))
    ambient += 0.041 * sin(2 * pi * 48.99 * t) + 0.025 * sin(2 * pi * 73.42 * t)
    warm = max(0, min(1, (t - 23) / 7))
    ambient += warm * (0.021 * sin(2 * pi * 110 * t) + 0.012 * sin(2 * pi * 146.83 * t))
    strikes = 0.0
    for cue in stone_cues:
        age = t - cue
        if 0 <= age <= 0.9:
            strikes += (1 - exp(-age * 240)) * exp(-age * 11) * (
                0.16 * sin(2 * pi * 80 * age) + 0.1 * wind
            )
    melody = 0.0
    for cue, frequency in notes:
        age = t - cue
        if 0 <= age <= 4.5:
            envelope = (1 - exp(-age * 18)) * exp(-age * 1.25)
            melody += envelope * (
                0.049 * sin(2 * pi * frequency * age) + 0.017 * sin(4 * pi * frequency * age)
            )
    fade = min(1, t / 1.4, (duration - t) / 2.1)
    samples.append(round(32767 * fade * tanh(ambient + strikes + melody)))

with wave.open(str(destination), "wb") as audio:
    audio.setparams((1, 2, rate, 0, "NONE", "not compressed"))
    audio.writeframes(samples.tobytes())
