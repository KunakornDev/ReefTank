"""The colours of an ocellaris clownfish, painted by place: sRGB, 0..1."""
import numpy as np

from shape import (CHEEK, EYE, GILL, MOUTH_CORNER, bell, curve, fbm, mouth_height, noise, scale_size, scaled, scales,
                   smooth, to_polyline)

rgb = lambda text: np.array([int(text[i:i + 2], 16) for i in (0, 2, 4)]) / 255

ORANGE, BACK, BELLY = rgb("da4c0a"), rgb("ab3305"), rgb("e8741c")
FACE, SNOUT, LIP = rgb("e2690f"), rgb("e8842a"), rgb("e6903c")
INK, WHITE, SHADE, GLOW = rgb("120c0a"), rgb("e9f1f1"), rgb("c3d5dc"), rgb("d4fbfb")
AMBER, FLAME, CLEAR = rgb("f79a26"), rgb("e8650f"), rgb("d9d6c8")
MOUTH = rgb("4a1a10")

# Each bar: height, front edge, rear edge.
HEAD_BAR = np.array([
    [-0.200, 0.080, 0.165], [-0.165, 0.112, 0.196], [-0.135, 0.146, 0.226], [-0.100, 0.176, 0.258], [-0.050, 0.200, 0.284],
    [0.000, 0.208, 0.291], [0.050, 0.200, 0.284], [0.100, 0.183, 0.266], [0.150, 0.163, 0.243], [0.200, 0.148, 0.224], [0.260, 0.140, 0.214]])
MIDDLE_BAR = np.array([
    [-0.330, 0.590, 0.618], [-0.215, 0.572, 0.622], [-0.150, 0.553, 0.627], [-0.100, 0.522, 0.630], [-0.055, 0.487, 0.632], [-0.015, 0.464, 0.632],
    [0.025, 0.462, 0.634], [0.065, 0.482, 0.637], [0.120, 0.520, 0.644], [0.180, 0.550, 0.654], [0.240, 0.566, 0.660], [0.300, 0.590, 0.652], [0.350, 0.604, 0.646]])
TAIL_BAR = np.array([
    [-0.220, 0.865, 9], [-0.110, 0.884, 9], [-0.060, 0.897, 9], [0.000, 0.904, 9], [0.060, 0.897, 9], [0.110, 0.884, 9], [0.220, 0.865, 9]])


def tail_disc(s, y):
    """Distance into the orange of the tail fin, which begins in a curve on the tail stump."""
    return (s - 0.984 - 2.3 * y * y) / np.sqrt(1 + (4.6 * y) ** 2)


def paint_tail_disc(color, s, y, orange, name):
    d = tail_disc(s, y) + (name - 0.5) * 0.0012 + (noise(s * 230, y * 230, 6.0) - 0.5) * 0.0018
    color = mix(color, orange, smooth(0.0060, 0.0085, d))
    return mix(color, INK, smooth(-0.0010, 0.0010, d) * smooth(0.0095, 0.0060, d))


def bar_distance(s, y, bar, side):
    """Distance from the nearer edge of a bar, positive on the white; and which edge that is."""
    # No two flanks are alike.
    wander = (fbm(y * 9 + 5 * side, bar[0, 1] * 50, side * 3.0, 3) - 0.5) * 0.020
    front = curve(bar[:, [0, 1]], y) + wander
    back = curve(bar[:, [0, 2]], y) + (fbm(y * 9 + 5 * side + 9, bar[0, 2] * 50, side * 3.0, 3) - 0.5) * 0.020
    e = 2e-3
    lean = lambda column: (curve(bar[:, [0, column]], y + e) - curve(bar[:, [0, column]], y - e)) / (2 * e)
    a = (s - front) / np.sqrt(1 + lean(1) ** 2)
    b = (back - s) / np.sqrt(1 + lean(2) ** 2)
    return np.minimum(a, b), b < a


def mix(a, b, t):
    return a + (b - a) * np.asarray(t)[..., None]


def paint_bars(color, s, y, side, name, only=(0, 1, 2)):
    """White bars, each finely edged in black that frays from scale to scale."""
    ink = np.zeros(np.shape(s))
    for index, (bar, line) in enumerate(((HEAD_BAR, 0.0062), (MIDDLE_BAR, 0.0068), (TAIL_BAR, 0.0068))):
        if index not in only:
            continue
        d, rear = bar_distance(s, y, bar, side)
        ragged = (name - 0.5) * 0.0011 + (noise(s * 260, y * 260, side) - 0.5) * 0.0026 + (noise(s * 90, y * 90, side) - 0.5) * 0.0006
        d = d + ragged * 0.35
        width = line * (0.45 + 1.15 * fbm(y * 11 + index * 7, side * 5.0, index, 2))
        if index == 0:  # broadest behind the gill cover
            width = width * (1 + 0.9 * rear * bell(y + 0.01, 0.045))
        outside = smooth(0.0010, -0.0010, d)
        # Behind the head it runs out along the scales in little points.
        points = (noise(s * 60, y * 330, side) - 0.45) * 0.0075 if index == 0 else 0
        reach = width + ragged * 1.2 + rear * points * bell(y + 0.01, 0.07)
        black = outside * smooth(reach + 0.0052, reach - 0.0016, -d)
        # The white is bluish, brightest along the black.
        white = mix(WHITE, SHADE, np.clip(0.25 + 0.55 * (fbm(s * 24, y * 24, side + index, 3) - 0.3), 0, 0.8))
        white = mix(white, GLOW, 0.6 * bell(d - 0.0018, 0.0022))
        color = mix(color, white, 1 - outside)
        color = mix(color, INK, black)
        # A breath of dusk beyond the line.
        color = mix(color, color * 0.62, outside * (1 - black) * bell(-d - reach, 0.007) * 0.55)
        ink = np.maximum(ink, black)
    return color, ink


def is_white(color):
    return smooth(0.55, 0.75, color.min(-1))


def paint_body(point, s, across):
    x, y = point[..., 0], point[..., 1]
    side = 1.5 + x * 9  # no two flanks are alike, but they meet on the belly
    height, edge, name = scales(s, across)
    skin = scaled(s, y)

    up = smooth(0.02, 0.21, y)
    down = smooth(-0.05, -0.20, y)
    color = mix(ORANGE, BACK, up * 0.75)
    color = mix(color, BELLY, down * 0.8)
    face = 1 - smooth(0.10, 0.24, s)
    color = mix(color, mix(FACE, BELLY, down * 0.5), face * (1 - 0.35 * up))
    color = mix(color, SNOUT, (1 - smooth(0.02, 0.105, s)) * 0.85)
    # Broad, soft unevenness; then the cells of pigment themselves.
    tone = fbm(s * 7, y * 7, side * 4 + x * 3, 4) - 0.5
    color = color * (1 + 0.20 * tone)[..., None]
    color = mix(color, SNOUT, np.clip((fbm(s * 13 + 4, y * 13, side * 4, 3) - 0.5) * 0.6, 0, 0.14))
    grain = fbm(s * 260, y * 260, x * 260, 2) - 0.5
    color = color * (1 + 0.10 * grain)[..., None]

    # Scales: a paler rim round a slightly deeper middle, no two quite the same.
    color = color * (1 + skin * (0.060 * (edge - 0.45) + 0.050 * (name - 0.5) + 0.05 * (height - 0.5)))[..., None]
    color = mix(color, AMBER, skin * edge * 0.05)

    # Round the eye the skin is redder, and dusky under the brow.
    d = np.hypot(s - EYE["s"], y - EYE["y"])
    color = mix(color, rgb("d9500f"), 0.45 * bell(d - EYE["radius"] * 1.15, 0.013))
    color = mix(color, rgb("5a200a"), 1 - smooth(EYE["radius"] * 0.93, EYE["radius"] * 1.04, d))
    # A few dark pores on the cheek.
    rng = np.random.default_rng(3)
    for ps, py in zip(rng.uniform(0.045, 0.20, 60), rng.uniform(-0.12, 0.14, 60)):
        near = (np.abs(s - ps) < 0.006) & (np.abs(y - py) < 0.006)
        if near.any():
            color[near] = mix(color[near], color[near] * 0.78, 0.4 * bell(np.hypot(s[near] - ps, y[near] - py), 0.0014))

    # Lips, and the dark between them.
    slit = np.hypot((y - mouth_height(np.minimum(s, MOUTH_CORNER))) * 0.8, np.maximum(s - MOUTH_CORNER, 0))
    color = mix(color, LIP, 0.55 * bell(slit - 0.007, 0.008) * (1 - smooth(MOUTH_CORNER - 0.01, MOUTH_CORNER + 0.01, s)))
    color = mix(color, MOUTH, bell(slit, np.where(y < mouth_height(np.minimum(s, MOUTH_CORNER)), 0.0040, 0.0024)) * (1 - smooth(MOUTH_CORNER, MOUTH_CORNER + 0.006, s)))

    orange = color
    color, ink = paint_bars(color, s, y, side, name)
    color = paint_tail_disc(color, s, y, orange, name)
    pale = is_white(color)
    # On the white the scales show only as faint grey seams, in upright rows.
    color = color * (1 + pale * skin * (0.022 * (edge - 0.5) + 0.026 * (name - 0.5)))[..., None]

    # Blood shows a little behind the gill cover and at the root of the breast fin.
    d, along, _ = to_polyline(s, y, GILL)
    color = mix(color, color * np.array([0.72, 0.55, 0.5]), 0.55 * bell(d - 0.003, 0.0045) * smooth(0.10, 0.38, along) * (1 - smooth(0.75, 0.95, along)))
    d, along, _ = to_polyline(s, y, CHEEK)
    color = mix(color, color * 0.8, 0.35 * bell(d, 0.004) * (1 - pale))
    return np.clip(color, 0, 1)


def paint_fin(fin, a, r):
    """Colour and opacity of a fin, for shares `a` along its root and `r` along its rays."""
    s, y, _, _ = fin.place(a, r)
    crest, joints, index, off = fin.ridges(a, r)
    long = fin.length(a)
    # Distance to the free edge, and to the ends of the fan.
    span = {"dorsal": 0.62, "anal": 0.26, "tail": 0.42, "pelvic": 0.12, "pectoral": 0.24}[fin.name]
    ends = np.minimum(a, 1 - a) * span
    if fin.name in ("dorsal", "anal"):
        ends = np.where(a < 0.5, 9, ends)  # the leading ray is an edge of its own kind
    if fin.name == "pelvic":
        ends = np.full_like(ends, 9)
    edge = long * (1 - r)
    if fin.name == "tail":  # no hem where the fin grows out of the stump
        ends = ends + 0.12 * (1 - smooth(0.10, 0.34, r))
    k = 0.02
    edge = -k * np.log(np.exp(-edge / k) + np.exp(-ends * 1.6 / k))
    jitter = _hash1(index + 31 * len(fin.name))
    between = np.abs(off) * 2  # 0 on a ray, 1 halfway to the next

    clear, black = fin.clear, fin.black
    if fin.name == "dorsal":  # the spiny part has a narrow black hem and no clear one
        soft = smooth(0.44, 0.60, a)
        clear = clear * soft
        black = 0.017 + (black - 0.017) * soft
    if fin.name == "pelvic":
        black = black * (1.15 - 0.45 * a)

    # Orange, deep at the root, glowing amber where light comes through.
    color = mix(ORANGE, FLAME, smooth(0.0, 0.3, r))
    glow = {"dorsal": 0.55, "anal": 0.75, "tail": 0.70, "pelvic": 0.65, "pectoral": 1.0}[fin.name]
    color = mix(color, AMBER, smooth(0.12, 0.75, r) * glow)
    if fin.name == "dorsal":
        dusky = (1 - smooth(0.40, 0.55, a)) * smooth(0.25, 1.0, r)
        color = mix(color, rgb("7a3212"), dusky * (0.35 + 0.35 * between))
    shade = 1 + 0.20 * (crest - 0.42) * smooth(0.05, 0.3, r) - 0.10 * joints * crest * smooth(0.2, 0.5, r)
    shade = shade * (1 + 0.16 * (fbm(a * fin.rays * 1.7, r * 5, 3.0, 4) - 0.5) + 0.07 * (jitter - 0.5))
    shade = shade * (1 + 0.10 * (fbm(a * fin.rays * 14, r * 60, 3.0, 2) - 0.5))
    color = color * shade[..., None]
    # Scales climb a little way up the root.
    if fin.name in ("dorsal", "anal", "tail"):
        _, scale_edge, name = scales(s, y)
        root = 1 - smooth(0.12, 0.34, r)
        color = color * (1 + root * (0.11 * (scale_edge - 0.45) + 0.08 * (name - 0.5)))[..., None]

    # The bars run on into the fins.
    name = _hash1(np.floor(s / 0.0128) + 57 * np.floor(y / 0.0128))
    if fin.name == "dorsal":
        color, _ = paint_bars(color, s, y, 1.0, name, only=(1,))
    if fin.name == "tail":
        name = scales(s, y)[2]
        color = paint_tail_disc(mix(WHITE, SHADE, 0.35 + 0.3 * crest), s, y, color, name)

    # The black hem: its inner edge steps from ray to ray.
    # In long, loose waves as well, so that it never looks drawn with a pen.
    step = ((jitter - 0.5) * 0.0065 + between * 0.0045 + (noise(a * fin.rays * 9, r * 40, 1.0) - 0.5) * 0.0045
            + (fbm(a * 9, 3.0 + len(fin.name), 1.0, 2) - 0.5) * 0.020)
    inner = edge - (clear + black) + step
    hem = smooth(0.0012, -0.0012, inner)
    outer = edge - clear * (0.7 + 0.6 * fbm(a * 7, 8.0, 2.0, 2)) + (noise(a * fin.rays * 6 + 3, 2.0, 1.0) - 0.5) * 0.004
    inside = smooth(-0.0020, 0.0022, outer)
    white_part = is_white(color)
    color = mix(color, INK * (1 + 0.6 * crest[..., None]), hem * (1 - 0.0 * white_part))
    rim = mix(CLEAR * 0.75, CLEAR, noise(a * fin.rays * 13, r * 6, 4.0))
    color = mix(color, rim, 1 - inside)

    # Opacity: flesh and rays are solid, the web between them lets the water show.
    web = {"dorsal": 0.86, "anal": 0.90, "tail": 0.92, "pelvic": 0.94, "pectoral": 0.80}[fin.name]
    if fin.name == "dorsal":
        web = 0.66 + (web - 0.66) * smooth(0.40, 0.6, a)
    alpha = 1 - (1 - web) * smooth(0.10, 0.55, r) * (1 - 0.75 * crest)
    alpha = np.maximum(alpha, hem * inside * 0.965)
    alpha = np.maximum(alpha, white_part * 0.93)
    hairs = noise(a * fin.rays * 13, r * 6, 4.0)
    fringe = (0.24 + 0.20 * hairs + 0.06 * crest) * (0.55 + 0.45 * smooth(0, 0.6 * max(fin.clear, 0.01), edge))
    if clear is fin.clear and fin.clear < 0.01:
        fringe = fringe + 0.15
    alpha = np.where(inside < 1, alpha * inside + fringe * (1 - inside), alpha)
    # The very edge: rays reach out past the web, some are nicked.
    webbed = 0.0012 * between ** 1.5 + 0.003 * (jitter - 0.5) + 0.0035 * noise(a * fin.rays * 5, 0.0, 2.0)
    if fin.name == "dorsal":  # deeply cut between the spines
        webbed = webbed + (1 - smooth(0.40, 0.52, a)) * 0.017 * between ** 2
    alpha = alpha * smooth(0.0, 0.0030, edge - webbed - 0.001)
    return np.clip(color, 0, 1), np.clip(alpha, 0, 1)


def _hash1(n):
    return np.mod(np.sin(np.asarray(n) * 127.1 + 311.7) * 43758.5453, 1.0)
