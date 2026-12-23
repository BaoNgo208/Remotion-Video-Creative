"""Synthesize the original shore, pulse, wind and drone bed for creative-120."""
from array import array
import json
import math
from pathlib import Path
from random import Random
import sys
import wave

ASSETS = Path(__file__).resolve().parents[2] / "public" / "creative-120"
PULSES = (14.12, 14.98, 15.80, 16.61, 17.37, 18.09, 18.82, 19.54, 20.20, 20.86, 21.50, 22.15, 22.82)


def smooth(value):
    u = min(1.0, max(0.0, value))
    return u * u * (3 - 2 * u)


def window(t, start, attack, end, release):
    return smooth((t - start) / attack) * smooth((end - t) / release)


def rms(samples):
    return math.sqrt(sum(sample * sample for sample in samples) / len(samples)) / 32768


def synthesize():
    metadata = json.loads((ASSETS / "narration.json").read_text(encoding="utf-8-sig"))
    with wave.open(str(ASSETS / "narration.wav"), "rb") as voice:
        if voice.getnchannels() != 1 or voice.getsampwidth() != 2:
            raise ValueError("Expected mono PCM16 narration")
        rate = voice.getframerate()
        duration = voice.getnframes() / rate
        speech = array("h", voice.readframes(voice.getnframes()))
    if sys.byteorder != "little":
        speech.byteswap()
    if duration != metadata["duration_seconds"] or math.ceil(duration * metadata["fps"]) != metadata["duration_frames"]:
        raise ValueError("WAV duration does not match narration metadata")

    rng = Random(120)
    samples = array("h")
    low = mid = air = 0.0
    pan_noise = duck = 0.0
    current = previous = 0.0
    pulse_index = 0
    block = rate // 50

    for i in range(len(speech)):
        t = i / rate
        if i % block == 0:
            target = smooth(rms(speech[i:i + block]) / .11)
        duck += (target - duck) * .0014

        noise = rng.uniform(-1, 1)
        low += .004 * (noise - low)
        mid += .031 * (noise - mid)
        air += .28 * (noise - air)
        pan_noise += .061 * (rng.uniform(-1, 1) - pan_noise)

        swell = .53 + .47 * math.sin(math.tau * (.31 * t + .1)) ** 2
        sea = window(t, 0, .74, 9.04, 1.6) * swell * (2.8 * low + 1.5 * mid + .25 * air)
        recede = window(t, 5.70, .28, 8.45, .9) * (.74 * mid + .20 * air)
        heat = window(t, 9.02, 1, 14.20, .75) * (
            1.1 * mid + .095 * math.sin(math.tau * (171 * t + .19 * math.sin(t * 3)))
        )

        while pulse_index < len(PULSES) and t > PULSES[pulse_index] + .46:
            pulse_index += 1
        pulse = 0.0
        if pulse_index < len(PULSES):
            beat = t - PULSES[pulse_index]
            for offset, amplitude in ((0.0, .46), (.13, .25)):
                dt = beat - offset
                if 0 <= dt < .30:
                    pulse += amplitude * smooth(dt / .019) * math.exp(-dt * 21) * math.sin(
                        math.tau * (63 * dt - 31 * dt * dt)
                    )

        rush = window(t, 18.82, .4, 29.82, 2.5) * (
            mid * (1.55 + .65 * math.sin(t * 2.1)) + air * .19
        )
        whistle = window(t, 20.70, 1.1, 29.94, 1.8) * (
            .086 * math.sin(math.tau * (310 * t + 7.2 * math.sin(t * .67)))
            + .052 * math.sin(math.tau * (436 * t + 9.8 * math.sin(t * .51)))
        )
        hinge = 0.0
        for hit in (24.11, 25.77, 27.38):
            dt = t - hit
            if 0 <= dt < .50:
                hinge += .13 * smooth(dt / .018) * math.exp(-dt * 10) * math.sin(
                    math.tau * (490 * dt - 120 * dt * dt)
                )

        drone = window(t, 2.72, 2.8, duration, 1.25) * (
            .13 * math.sin(math.tau * 98 * t)
            + .075 * math.sin(math.tau * 147 * t + math.sin(t * .83))
            + .031 * math.sin(math.tau * 196.4 * t)
        )
        middle = sea + recede + heat + pulse + rush + whistle + hinge + drone
        side = pan_noise * (.45 * window(t, 0, .74, 9.04, 1.6) + .37 * window(t, 18.82, .4, 29.82, 2.5))
        gain = .82 - .40 * duck

        for channel, value in enumerate((middle + side, middle - side)):
            value = max(-.98, min(.98, value * gain))
            samples.append(round(value * 32767))
            mixed = speech[i] / 32768 + value * .15
            current = max(current, abs(mixed))
            previous = max(previous, abs(value) * .15)

    print(f"Voice RMS {rms(speech):.3f}, bed RMS at 0.15 {rms(samples)*.15:.3f}, bed peak {previous:.3f}, combined peak {current:.3f}")
    if sys.byteorder != "little":
        samples.byteswap()
    with wave.open(str(ASSETS / "soundscape.wav"), "wb") as bed:
        bed.setparams((2, 2, rate, 0, "NONE", "not compressed"))
        bed.writeframes(samples.tobytes())


if __name__ == "__main__":
    synthesize()
