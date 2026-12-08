#!/usr/bin/env python3
"""
Generates an original, gentle birthday waltz loop for the website.

Everything is synthesised from scratch with numpy (music-box lead, warm pad,
soft bass), run through a synthetic hall reverb, then encoded to MP3 with
lameenc. No samples, no external assets, no licensing worries.

Output: public/audio/birthday-theme.mp3  (seamless ~56s loop)
Run:    npm run make-music
"""
import math
import os
import wave

import numpy as np

SR = 44100
BPM = 78
KEY_ROOT = 0  # transpose helper (semitones)

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "audio")
WAV_PATH = os.path.join(OUT_DIR, "birthday-theme.wav")
MP3_PATH = os.path.join(OUT_DIR, "birthday-theme.mp3")

NOTE_OFFSETS = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6,
                "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}


def freq(name: str) -> float:
    """'F5' -> 698.46 Hz"""
    pitch, octave = name[:-1], int(name[-1])
    semis = NOTE_OFFSETS[pitch] + KEY_ROOT
    midi = 12 * (octave + 1) + semis
    return 440.0 * 2 ** ((midi - 69) / 12)


def beat_seconds(beats: float) -> float:
    return beats * 60.0 / BPM


# ---------------------------------------------------------------- instruments
def music_box(f: float, dur: float, vel: float = 1.0) -> np.ndarray:
    """Glassy bell / music-box tone with inharmonic shimmer and fast decay."""
    n = int(SR * dur)
    t = np.arange(n) / SR
    partials = [(1.0, 1.0, 0.9), (2.0, 0.42, 1.5), (3.01, 0.2, 2.1),
                (4.98, 0.09, 2.9), (6.2, 0.05, 3.6)]
    sig = np.zeros(n)
    for mult, amp, decay in partials:
        sig += amp * np.exp(-decay * 2.1 * t) * np.sin(2 * np.pi * f * mult * t)
    # a tiny detuned twin gives the bell its shimmer
    sig += 0.22 * np.exp(-2.4 * t) * np.sin(2 * np.pi * f * 1.003 * t)
    attack = np.minimum(1.0, t / 0.004)
    release = np.exp(-1.6 * t)
    sig *= attack * release * vel * 0.5
    return sig


def pad(notes, dur: float, vel: float = 1.0) -> np.ndarray:
    """Soft, slowly breathing string pad."""
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = np.zeros(n)
    for i, name in enumerate(notes):
        f = freq(name)
        vib = 1 + 0.0016 * np.sin(2 * np.pi * (4.4 + 0.3 * i) * t + i)
        for h, a in ((1, 1.0), (2, 0.42), (3, 0.18), (4, 0.08)):
            sig += a * 0.16 * np.sin(2 * np.pi * f * h * t * vib + i)
    attack = np.minimum(1.0, t / 0.9) ** 1.4
    release = np.minimum(1.0, (dur - t) / 1.1).clip(0, 1) ** 1.2
    return sig * attack * release * vel


def bass(f: float, dur: float, vel: float = 1.0) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * f * t) + 0.22 * np.sin(2 * np.pi * 2 * f * t)
           + 0.06 * np.sin(2 * np.pi * 3 * f * t))
    env = np.minimum(1.0, t / 0.05) * np.exp(-1.1 * t)
    env *= np.minimum(1.0, (dur - t) / 0.25).clip(0, 1)
    return sig * env * vel * 0.42


class Track:
    def __init__(self, length_s: float):
        self.n = int(SR * length_s) + SR * 3
        self.left = np.zeros(self.n)
        self.right = np.zeros(self.n)

    def add(self, sig: np.ndarray, at_s: float, pan: float = 0.0, gain: float = 1.0):
        start = int(at_s * SR)
        end = min(self.n, start + len(sig))
        if start >= self.n:
            return
        seg = sig[: end - start] * gain
        # equal-power pan
        ang = (pan + 1) * math.pi / 4
        self.left[start:end] += seg * math.cos(ang) * 1.4142
        self.right[start:end] += seg * math.sin(ang) * 1.4142


# ------------------------------------------------------------------ the score
# 3/4 waltz, 8-bar phrases.  Progression in F major.
CHORDS = [
    # (root for bass, pad voicing, arpeggio tones)
    ("F2", ["F3", "A3", "C4", "E4"], ["F4", "A4", "C5", "A4"]),
    ("C2", ["C3", "E3", "G3", "D4"], ["E4", "G4", "C5", "G4"]),
    ("D2", ["D3", "F3", "A3", "C4"], ["D4", "F4", "A4", "F4"]),
    ("A#1", ["A#2", "D3", "F3", "A3"], ["D4", "F4", "A#4", "F4"]),
    ("F2", ["F3", "A3", "C4", "E4"], ["C5", "A4", "F4", "A4"]),
    ("G2", ["G3", "A#3", "D4", "F4"], ["D5", "A#4", "G4", "A#4"]),
    ("C2", ["C3", "E3", "G3", "A#3"], ["E5", "C5", "G4", "E4"]),
    ("F2", ["F3", "A3", "C4", "F4"], ["F5", "C5", "A4", "C5"]),
]

# Melody: (bar, beat, note, beats).  Written as a lilting birthday tune.
MELODY = [
    (0, 0, "A4", 1), (0, 1, "C5", 1), (0, 2, "F5", 2),
    (1, 0, "E5", 1), (1, 1, "C5", 1), (1, 2, "G4", 2),
    (2, 0, "F4", 1), (2, 1, "A4", 1), (2, 2, "D5", 2),
    (3, 0, "C5", 1), (3, 1, "A#4", 1), (3, 2, "F4", 2),
    (4, 0, "A4", 1), (4, 1, "C5", 1), (4, 2, "E5", 2),
    (5, 0, "D5", 1), (5, 1, "A#4", 1), (5, 2, "G4", 2),
    (6, 0, "E5", 1), (6, 1, "C5", 1), (6, 2, "A#4", 2),
    (7, 0, "A4", 3),
]


def build_phrase(start_beat: float, track: Track, octave_shift: int = 0,
                 gain: float = 1.0, sparkle: bool = True):
    bar_beats = 3
    for bar, (root, voicing, arp) in enumerate(CHORDS):
        t0 = beat_seconds(start_beat + bar * bar_beats)
        t1 = beat_seconds(start_beat + (bar + 1) * bar_beats)
        span = t1 - t0
        # warm pad across the bar
        track.add(pad(voicing, span * 1.05), t0, pan=-0.12, gain=0.55 * gain)
        # waltz bass on beat one
        track.add(bass(freq(root), span * 1.2), t0, pan=0.0, gain=0.85 * gain)
        # gentle arpeggio on beats two and three
        for beat, tone in ((1, arp[0]), (2, arp[1])):
            track.add(music_box(freq(tone) * (2 ** octave_shift),
                                beat_seconds(2.2), vel=0.34 * gain),
                      beat_seconds(start_beat + bar * bar_beats + beat),
                      pan=0.35 if beat == 1 else -0.3, gain=1.0)
        if sparkle and bar % 2 == 1:
            track.add(music_box(freq(arp[3]) * 2 * (2 ** octave_shift),
                               beat_seconds(1.6), vel=0.16 * gain),
                      beat_seconds(start_beat + bar * bar_beats + 2.5), pan=0.6)

    for bar, beat, note, dur in MELODY:
        t = beat_seconds(start_beat + bar * bar_beats + beat)
        f = freq(note) * (2 ** octave_shift)
        track.add(music_box(f, beat_seconds(dur + 1.4), vel=0.62 * gain), t, pan=0.08)
        # soft octave doubling an instant later, like a second music box
        track.add(music_box(f * 2, beat_seconds(1.4), vel=0.13 * gain), t + 0.012, pan=-0.45)


def reverb(sig: np.ndarray, decay: float = 2.7, wet: float = 0.34, seed: int = 7) -> np.ndarray:
    """Cheap synthetic hall impulse response via FFT convolution."""
    rng = np.random.default_rng(seed)
    n_ir = int(SR * 3.4)
    t = np.arange(n_ir) / SR
    ir = rng.standard_normal(n_ir) * np.exp(-t / (decay / 3.2))
    ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
    ir /= np.sqrt(np.sum(ir ** 2))
    n = len(sig) + n_ir - 1
    size = 1 << (n - 1).bit_length()
    conv = np.fft.irfft(np.fft.rfft(sig, size) * np.fft.rfft(ir, size), size)[: len(sig)]
    return (1 - wet) * sig + wet * conv * 1.7


def soft_limit(x: np.ndarray, ceiling: float = 0.94) -> np.ndarray:
    peak = np.max(np.abs(x)) or 1.0
    x = x / peak * 1.15
    return np.tanh(x) * ceiling


def main():
    total_beats = 24 * 2  # two 8-bar phrases -> 24 s of music before tails
    track = Track(beat_seconds(total_beats) + 6.0)
    build_phrase(0, track, gain=1.0)
    build_phrase(total_beats, track, gain=0.94, sparkle=False)
    # closing resolution: a single high, quiet bell to end the loop softly
    track.add(music_box(freq("F5"), 4.5, vel=0.4), beat_seconds(total_beats), pan=0.1)
    track.add(music_box(freq("C6"), 4.0, vel=0.22), beat_seconds(total_beats) + 0.35, pan=-0.2)

    left = reverb(track.left, seed=3)
    right = reverb(track.right, seed=11)
    length = int(SR * (beat_seconds(total_beats) + 4.6))
    left, right = left[:length], right[:length]

    # gentle fade in / out so the loop breathes
    fade_in = int(SR * 1.2)
    fade_out = int(SR * 3.2)
    env = np.ones(length)
    env[:fade_in] = np.linspace(0, 1, fade_in) ** 1.5
    env[-fade_out:] = np.linspace(1, 0, fade_out) ** 1.8
    left = soft_limit(left * env)
    right = soft_limit(right * env)

    os.makedirs(OUT_DIR, exist_ok=True)
    pcm = np.stack([left, right], axis=1)
    pcm16 = (pcm * 32767).astype("<i2")

    with wave.open(WAV_PATH, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm16.tobytes())

    try:
        import lameenc

        enc = lameenc.Encoder()
        enc.set_bit_rate(144)
        enc.set_in_sample_rate(SR)
        enc.set_channels(2)
        enc.set_quality(2)
        data = enc.encode(pcm16.tobytes()) + enc.flush()
        with open(MP3_PATH, "wb") as fh:
            fh.write(data)
        os.remove(WAV_PATH)
        print(f"wrote {MP3_PATH} ({len(data)/1024:.0f} KB, {length/SR:.1f}s)")
    except ImportError:
        print(f"lameenc missing -> kept WAV at {WAV_PATH} ({length/SR:.1f}s)")


if __name__ == "__main__":
    main()
