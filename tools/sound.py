#!/usr/bin/env python3
"""Make the sound of the water: assets/water.mp3.

    python3 tools/sound.py        (needs numpy and ffmpeg)

Nothing here is a recording. Every plink in running water is an air bubble that rings at a
pitch set by its size (Minnaert: f = 3 / r) and dies away faster the smaller it is, so the
water is thousands of those, with a little noise and the hum of a pump behind them. All of
it is written into a ring buffer, so the end runs into the beginning by construction.
"""
import subprocess

import numpy as np

SR = 44100
SECONDS = 48  # once round; src/sound.js must say the same
EXTRA = 1     # written past the end, so that a full round survives the padding of MP3
LOUDNESS = -24  # dBFS, RMS

class Ring:
    def __init__(self, seconds, seed):
        self.n = int(SR * seconds); self.T = seconds
        self.out = np.zeros((self.n, 2)); self.rng = np.random.default_rng(seed)

    def bubble(self, at, r, amp, pan=0.0, rise=0.0):
        f0 = 3.0 / r
        d = 0.13 / r + 0.0072 * r ** -1.5
        m = int(SR * min(7.0 / d, 0.4)); t = np.arange(m) / SR
        attack = 1 - np.exp(-t / (1.1 / f0))  # rounded: water that slides, not drips
        y = amp * attack * np.exp(-d * t) * np.sin(2 * np.pi * (f0 * t + 0.5 * f0 * rise * d * t * t))
        start = int(at * SR)
        for ch, side in ((0, -1), (1, 1)):
            gain = np.cos((1 + side * -pan) * np.pi / 4)
            lag = int(max(0, side * -pan) * 0.0004 * SR)
            self.out[(start + lag + np.arange(m)) % self.n, ch] += gain * y

    def slow(self, fastest, depth, seed_shift=0):
        """A wandering level around 1 that also closes on itself."""
        k = np.arange(1, int(fastest * self.T) + 1)
        a = self.rng.normal(size=k.size) / np.sqrt(k); p = self.rng.uniform(0, 2 * np.pi, k.size)
        t = np.linspace(0, 2 * np.pi, 4096, endpoint=False)
        w = (a[:, None] * np.cos(k[:, None] * t + p[:, None])).sum(0); w /= w.std()
        w = np.interp(np.arange(self.n) / self.n * 4096, np.arange(4097), np.append(w, w[0]))
        return np.exp(depth * w)

    def noise(self, shape, level, wander):
        """Noise with a drawn spectrum: shape(f) is the gain at each frequency."""
        f = np.fft.rfftfreq(self.n, 1 / SR)
        common = self.rng.normal(size=f.size) + 1j * self.rng.normal(size=f.size)
        for ch in (0, 1):
            own = self.rng.normal(size=f.size) + 1j * self.rng.normal(size=f.size)
            y = np.fft.irfft((0.6 * common + 0.8 * own) * shape(f), self.n)
            self.out[:, ch] += level * y / y.std() * wander

    def times(self, rate, wander):
        """Random moments, more of them where the flow is stronger."""
        c = np.cumsum(wander); c /= c[-1]
        count = self.rng.poisson(rate * self.T)
        return np.interp(self.rng.uniform(size=count), c, np.arange(self.n) / SR)

    def through(self, response):
        f = np.fft.rfftfreq(self.n, 1 / SR)
        for ch in (0, 1):
            self.out[:, ch] = np.fft.irfft(np.fft.rfft(self.out[:, ch]) * response(f), self.n)

    def room(self, wet, seconds):
        m = int(SR * seconds * 1.6); t = np.arange(m) / SR
        dry = self.out.copy()
        for ch in (0, 1):
            tail = self.rng.normal(size=m) * np.exp(-6.9 * t / seconds)
            tail[: int(0.004 * SR)] = 0
            pad = np.zeros(self.n); pad[:m] = tail / np.sqrt((tail ** 2).sum())
            f = np.fft.rfftfreq(self.n, 1 / SR)
            damp = 1 / np.sqrt(1 + (f / 1800) ** 2)
            self.out[:, ch] = dry[:, ch] + wet * np.fft.irfft(np.fft.rfft(dry[:, ch]) * np.fft.rfft(pad) * damp, self.n)

band = lambda lo, hi, a=2, b=2: (lambda f: 1 / np.sqrt(1 + (lo / np.maximum(f, 1)) ** (2 * a)) / np.sqrt(1 + (f / hi) ** (2 * b)))

def sizes(rng, n, lo, hi, power):
    u = rng.uniform(size=n); p = 1 - power
    return (lo ** p + u * (hi ** p - lo ** p)) ** (1 / p)

def stream(w, rate, lo, hi, power, amp, wander, width):
    at = w.times(rate, wander)
    for t, r in zip(at, sizes(w.rng, at.size, lo, hi, power)):
        a = amp * (r / 0.003) ** 1.1 * w.rng.uniform(0.15, 1) ** 1.5
        rise = w.rng.uniform(0, 0.12) if w.rng.uniform() < 0.6 else w.rng.uniform(0.1, 0.3)
        w.bubble(t, r, a, np.clip(w.rng.normal(0, width), -0.9, 0.9), rise)

def gurgles(w, rate, lo, hi, amp, width):
    """Bigger air: a few bubbles let go one after another, mostly shrinking."""
    for t in w.times(rate, np.ones(w.n)):
        r = w.rng.uniform(lo, hi); pan = np.clip(w.rng.normal(0, width), -0.7, 0.7)
        loud = amp * w.rng.uniform(0.35, 1)
        for i in range(1 + w.rng.poisson(2.4)):
            w.bubble(t % w.T, r, loud * w.rng.uniform(0.4, 1), pan, w.rng.uniform(0.04, 0.22))
            t += w.rng.gamma(4, 0.019); r = np.clip(r * w.rng.normal(0.95, 0.12), lo * 0.7, hi)

def hum(w, level, tones):
    t = np.arange(w.n) / SR
    for f, a in tones:
        f = round(f * w.T) / w.T  # a whole number of turns in one loop
        w.out += (level * a * np.sin(2 * np.pi * f * t + w.rng.uniform(0, 6)))[:, None]

def filter_tank(seconds):
    """The outflow of the filter running into the tank, with a soft pump behind it."""
    w = Ring(seconds, 11)
    flow = w.slow(0.5, 0.07)
    # So many small bubbles that they run together into one stream, and hardly any big ones.
    stream(w, 1100, 0.0009, 0.0036, 1.4, 0.064, flow, 0.42)
    stream(w, 60, 0.003, 0.0052, 1.5, 0.036, flow, 0.35)
    gurgles(w, 0.45, 0.0055, 0.009, 0.06, 0.25)
    w.noise(band(260, 1300, 1.6, 1.3), 0.02, flow)
    w.room(0.6, 0.45)
    w.through(lambda f: 1 / np.sqrt(1 + (f / 2300) ** 4))
    hum(w, 0.0016, [(100, 1), (200, 0.3)])
    return w.out

def main():
    y = filter_tank(SECONDS)
    y -= y.mean(0)
    y *= 10 ** (LOUDNESS / 20) / np.sqrt((y ** 2).mean())
    y = np.concatenate([y, y[: EXTRA * SR]])
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
         "-c:a", "libmp3lame", "-b:a", "80k", "-map_metadata", "-1", "assets/water.mp3"],
        input=y.astype("<f4").tobytes(), check=True)


if __name__ == "__main__":
    main()
