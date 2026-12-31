"""What a camera adds: glow around the lamps, darker corners, a little grain."""

import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter


def finish(a, b, seed=1):
    x = np.asarray(Image.open(a).convert("RGB")).astype(float) / 255
    l = x**2.2
    hi = np.clip(l - 0.72, 0, None) * 2.2
    g = sum(w * gaussian_filter(hi, (s, s, 0)) for w, s in ((0.35, 6), (0.35, 22), (0.25, 70)))
    l = l + g * 0.55
    h, w, _ = l.shape
    yy, xx = np.mgrid[-1 : 1 : h * 1j, -1 : 1 : w * 1j]
    l *= (1 - 0.10 * np.clip(xx**2 + yy**2 - 0.5, 0, None))[..., None]
    y = np.clip(l, 0, 1) ** (1 / 2.2)
    n = (
        np.random.default_rng(seed).normal(size=(h, w, 1)) * 0.75
        + np.random.default_rng(seed + 1).normal(size=(h, w, 3)) * 0.35
    )
    n = gaussian_filter(n, (0.55, 0.55, 0))
    y += n * 0.010 * (1 - 0.5 * y)
    Image.fromarray((np.clip(y, 0, 1) * 255 + 0.5).astype("uint8")).save(b)


if __name__ == "__main__":
    finish(sys.argv[1], sys.argv[2])
