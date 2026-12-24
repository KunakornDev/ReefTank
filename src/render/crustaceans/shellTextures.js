/**
 * The painted surface of the snail shells: their colour and their fine relief,
 * drawn once per species onto canvases.
 *
 * Texture space follows the shell's own growth. `u` runs along the spiral and
 * repeats once per turn, so the pattern carries on from turn to turn as it
 * does on a real shell. `v` runs across the tube: 0 where it meets the axis on
 * the spire side, then over the outside, round the base and back to the axis
 * at 1. The last rows are left plain for the rim and the inside.
 */

import * as THREE from 'three';
import { TAU, lerp, smoothstep } from '../../util/math.js';
import { createSceneryRandom } from '../../util/random.js';

const WIDTH = 512;
const HEIGHT = 512;
/** From this `v` on the texture is bare porcelain. */
const PLAIN_FROM = 0.9;

const rgba = (hex, alpha) => {
  const r = (hex >> 16) & 255;
  const g = (hex >> 8) & 255;
  const b = hex & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/** Drawing tools that think in shell terms: spiral bands, flames, growth lines. */
function createPainter(seed) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext('2d');
  const random = createSceneryRandom(seed);

  /** Draws three times over, so that whatever crosses one side comes back in at the other. */
  const wrapped = (draw) => {
    for (const shift of [-WIDTH, 0, WIDTH]) {
      context.save();
      context.translate(shift, 0);
      draw();
      context.restore();
    }
  };

  return {
    canvas,
    random,

    /** One colour at the spire side blending to another at the base. */
    wash(fromColor, toColor) {
      const gradient = context.createLinearGradient(0, 0, 0, HEIGHT);
      gradient.addColorStop(0, rgba(fromColor, 1));
      gradient.addColorStop(1, rgba(toColor, 1));
      context.fillStyle = gradient;
      context.fillRect(0, 0, WIDTH, HEIGHT);
    },

    /** Soft clouds of colour between two heights. */
    clouds(count, { color, alpha, size, from = 0, to = PLAIN_FROM }) {
      for (let i = 0; i < count; i++) {
        const x = random.next() * WIDTH;
        const y = random.range(from, to) * HEIGHT;
        const radius = random.range(size * 0.5, size);
        wrapped(() => {
          const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
          gradient.addColorStop(0, rgba(color, alpha));
          gradient.addColorStop(1, rgba(color, 0));
          context.fillStyle = gradient;
          context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        });
      }
    },

    /** A band that follows the spiral, with edges that waver as pigment does. */
    spiralBand(from, to, { color, alpha, ragged = 0.004 }) {
      context.fillStyle = rgba(color, alpha);
      const slice = 4;
      const waver = () => (random.next() - 0.5) * 2 * ragged * HEIGHT;
      let top = waver();
      let bottom = waver();
      for (let x = 0; x < WIDTH; x += slice) {
        top = lerp(top, waver(), 0.5);
        bottom = lerp(bottom, waver(), 0.5);
        const y = from * HEIGHT + top;
        context.fillRect(x, y, slice, to * HEIGHT + bottom - y);
      }
    },

    /** A row of marks along the spiral: dashes when `length` is long, dots when short. */
    marks(v, count, { color, alpha, length, thickness, offset = 0, jitter = 0.25, gaps = 0 }) {
      context.fillStyle = rgba(color, alpha);
      for (let i = 0; i < count; i++) {
        if (random.next() < gaps) continue;
        const x = ((i + offset + (random.next() - 0.5) * jitter) / count) * WIDTH;
        const y = v * HEIGHT + (random.next() - 0.5) * thickness * 0.4;
        const width = length * random.range(0.7, 1.2);
        wrapped(() => {
          context.beginPath();
          context.ellipse(x, y, width / 2, thickness / 2, 0, 0, TAU);
          context.fill();
        });
      }
    },

    /** Streaks across the turn, from seam to seam, zigzagging like flames. */
    flames(count, { color, alpha, from, to, width, slant, zigzag, gaps = 0 }) {
      context.fillStyle = rgba(color, alpha);
      const steps = 9;
      for (let i = 0; i < count; i++) {
        if (random.next() < gaps) continue;
        const x0 = ((i + random.range(-0.2, 0.2)) / count) * WIDTH;
        const left = [];
        const right = [];
        for (let step = 0; step <= steps; step++) {
          const t = step / steps;
          const y = lerp(from, to, t) * HEIGHT;
          const sway = (step % 2 === 0 ? -1 : 1) * zigzag + random.range(-0.3, 0.3) * zigzag;
          const middle = x0 + slant * t + sway;
          const half =
            (width / 2) * random.range(0.6, 1.2) * Math.sin(lerp(0.25, 0.9, t) * Math.PI);
          left.push([middle - half, y]);
          right.push([middle + half, y]);
        }
        const edge = [...left, ...right.reverse()];
        wrapped(() => {
          context.beginPath();
          context.moveTo(...edge[0]);
          for (const point of edge) context.lineTo(...point);
          context.closePath();
          context.fill();
        });
      }
    },

    /** A zigzag line running round the turn at height `v`, `teeth` peaks to the turn. */
    zigzag(v, teeth, { color, alpha, height, weight }) {
      // Every peak has its own height; the last point repeats the first, so the line closes.
      const reaches = Array.from({ length: teeth * 2 }, () => random.range(0.6, 1.1));
      context.strokeStyle = rgba(color, alpha);
      context.lineWidth = weight;
      context.lineJoin = 'round';
      wrapped(() => {
        context.beginPath();
        for (let i = 0; i <= teeth * 2; i++) {
          const side = i % 2 ? 0.5 : -0.5;
          const x = (i / (teeth * 2)) * WIDTH;
          const y = (v + side * height * reaches[i % reaches.length]) * HEIGHT;
          if (i === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      });
    },

    /** The fine lines left each time the lip grew. */
    growthLines(count, { color, alpha }) {
      for (let i = 0; i < count; i++) {
        context.fillStyle = rgba(color, alpha * random.range(0.3, 1));
        context.fillRect(random.next() * WIDTH, 0, random.range(0.6, 1.6), PLAIN_FROM * HEIGHT);
      }
    },

    /** Paler streaks where the crest of each fold has been rubbed. */
    wornCrests(count, { color, alpha, width, from, to }) {
      for (let i = 0; i < count; i++) {
        const x = (i / count) * WIDTH;
        wrapped(() => {
          const gradient = context.createLinearGradient(x - width, 0, x + width, 0);
          gradient.addColorStop(0, rgba(color, 0));
          gradient.addColorStop(0.5, rgba(color, alpha * random.range(0.6, 1)));
          gradient.addColorStop(1, rgba(color, 0));
          context.fillStyle = gradient;
          context.fillRect(x - width, from * HEIGHT, width * 2, (to - from) * HEIGHT);
        });
      }
    },

    /** Fine dark and pale flecks. */
    flecks(count, { color, alpha, size = 1.5, from = 0, to = PLAIN_FROM }) {
      context.fillStyle = rgba(color, alpha);
      for (let i = 0; i < count; i++) {
        const side = random.range(0.5, size);
        context.fillRect(random.next() * WIDTH, random.range(from, to) * HEIGHT, side, side);
      }
    },

    /** A soft dark line along the spiral: the shade inside a seam. */
    shade(v, { width, alpha }) {
      const y = v * HEIGHT;
      const half = width * HEIGHT;
      const gradient = context.createLinearGradient(0, y - half, 0, y + half);
      gradient.addColorStop(0, 'rgba(30, 18, 12, 0)');
      gradient.addColorStop(0.5, `rgba(30, 18, 12, ${alpha})`);
      gradient.addColorStop(1, 'rgba(30, 18, 12, 0)');
      context.fillStyle = gradient;
      context.fillRect(0, y - half, WIDTH, half * 2);
    },

    /** The bare glaze of the rim and the inside. */
    plain(color) {
      context.fillStyle = rgba(color, 1);
      context.fillRect(0, PLAIN_FROM * HEIGHT, WIDTH, HEIGHT);
    },
  };
}

/**
 * One painter per species, in the order of `SPECIES` in shell.js. `upper` and
 * `lower` are the `v` of the two seams: between them lies the part of a turn
 * that shows on the spire; past `lower` is the base of the last turn.
 */
const PIGMENTS = [
  // Cerith: chalk white, clouded with grey and tan, with rows of dark dashes.
  function cerith(paint, { upper, lower, ribCount }) {
    paint.wash(0xe9e1d0, 0xd8cdb6);
    paint.clouds(46, { color: 0x8c7a62, alpha: 0.3, size: 60 });
    paint.clouds(20, { color: 0x4f4034, alpha: 0.26, size: 34, from: upper, to: lower });
    paint.growthLines(110, { color: 0x5c4a38, alpha: 0.16 });
    const rows = 5;
    for (let row = 0; row < rows; row++) {
      const v = lerp(upper, lower, (row + 0.5) / rows);
      const dash = { color: 0x33211a, alpha: 0.85, length: 11, thickness: 5.5, gaps: 0.18 };
      paint.marks(v, ribCount * 2, { ...dash, offset: 0.5 });
      paint.marks(v, ribCount, {
        color: 0xfbf6ea,
        alpha: 0.7,
        length: 9,
        thickness: 7,
        jitter: 0.1,
      });
    }
    for (let row = 0; row < 7; row++) {
      const v = lerp(lower + 0.02, PLAIN_FROM - 0.04, row / 6);
      paint.marks(v, 22, { color: 0x3a261c, alpha: 0.7, length: 9, thickness: 3.5, gaps: 0.25 });
    }
    paint.flecks(900, { color: 0x3d2c22, alpha: 0.4 });
    paint.shade(upper, { width: 0.022, alpha: 0.5 });
    paint.plain(0xf1e8da);
  },

  // Top shell: cream, with slanting flames of wine red and a beaded base.
  function topShell(paint, { upper, lower }) {
    paint.wash(0xead9c2, 0xe2cdb4);
    paint.clouds(30, { color: 0xc48f86, alpha: 0.22, size: 70 });
    paint.clouds(18, { color: 0x7d8a4e, alpha: 0.16, size: 80 });
    const flame = { color: 0x7c2434, from: upper - 0.01, to: lower + 0.01 };
    paint.flames(8, { ...flame, alpha: 0.82, width: 40, slant: 46, zigzag: 7, gaps: 0.08 });
    paint.flames(8, { ...flame, alpha: 0.5, width: 16, slant: 46, zigzag: 9, gaps: 0.3 });
    paint.flames(16, {
      color: 0x8a3340,
      alpha: 0.7,
      from: lower + 0.01,
      to: PLAIN_FROM - 0.06,
      width: 15,
      slant: -30,
      zigzag: 4,
      gaps: 0.15,
    });
    paint.growthLines(90, { color: 0x4c2c26, alpha: 0.12 });
    const rows = 6;
    for (let row = 0; row < rows; row++) {
      const v = lerp(upper, lower, (row + 0.5) / rows);
      paint.marks(v, 40, { color: 0xf8eee0, alpha: 0.42, length: 7, thickness: 6, jitter: 0.1 });
    }
    paint.flecks(600, { color: 0x4a2a2a, alpha: 0.3 });
    paint.shade(upper, { width: 0.02, alpha: 0.5 });
    paint.shade(lower, { width: 0.014, alpha: 0.25 });
    paint.plain(0xe9e6df);
  },

  // Nassa: warm tan with brown spiral bands; the fold crests rubbed pale.
  function nassa(paint, { upper, lower, ribCount }) {
    paint.wash(0xd2b58a, 0xc6a377);
    paint.clouds(36, { color: 0xa67c4e, alpha: 0.3, size: 60 });
    const band = { color: 0x5e3b22, alpha: 0.78, ragged: 0.006 };
    paint.spiralBand(upper + 0.004, upper + 0.034, band);
    paint.spiralBand(lerp(upper, lower, 0.62), lerp(upper, lower, 0.86), band);
    paint.spiralBand(lower + 0.11, lower + 0.17, { ...band, alpha: 0.6 });
    for (let thread = 0; thread < 22; thread++) {
      const v = lerp(upper, PLAIN_FROM - 0.03, thread / 21);
      paint.spiralBand(v, v + 0.003, { color: 0x4d3220, alpha: 0.28, ragged: 0.001 });
    }
    paint.wornCrests(ribCount, {
      color: 0xf3e3c6,
      alpha: 0.6,
      width: 10,
      from: upper,
      to: lower + 0.12,
    });
    paint.growthLines(80, { color: 0x4a301e, alpha: 0.13 });
    paint.flecks(700, { color: 0x3f2a1c, alpha: 0.3 });
    paint.shade(upper, { width: 0.022, alpha: 0.55 });
    paint.plain(0xf2e6d0);
  },

  // Moon snail: glossy peach, a white collar under the seam, pale bands with brown zigzags.
  function moonSnail(paint, { upper }) {
    paint.wash(0xe7b996, 0xdc9b72);
    paint.clouds(30, { color: 0xc97a4e, alpha: 0.28, size: 90 });
    paint.clouds(24, { color: 0xf4dcc4, alpha: 0.3, size: 70 });
    paint.spiralBand(upper - 0.01, upper + 0.035, { color: 0xf7ecdd, alpha: 0.9, ragged: 0.005 });
    const span = PLAIN_FROM - 0.2 - upper;
    for (let row = 0; row < 3; row++) {
      const v = upper + span * (0.24 + row * 0.3);
      paint.spiralBand(v - 0.03, v + 0.03, { color: 0xf5e2cc, alpha: 0.75, ragged: 0.006 });
      paint.zigzag(v, 26, { color: 0x6f3a22, alpha: 0.8, height: 0.042, weight: 3 });
    }
    paint.spiralBand(PLAIN_FROM - 0.17, PLAIN_FROM, { color: 0xf6eee2, alpha: 0.9, ragged: 0.01 });
    paint.growthLines(130, { color: 0x7a4428, alpha: 0.1 });
    paint.shade(upper, { width: 0.016, alpha: 0.4 });
    paint.plain(0xf7efe4);
  },
];

/**
 * Fine relief per species: `cords` ridges run along the spiral between the
 * seams and over the base, `beads` breaks them into knobs where a fold
 * crosses (`beadsPerTurn` of them to a turn), `growth` is the depth of the
 * growth lines and `strength` scales the whole relief.
 */
const RELIEFS = [
  {
    cords: 5,
    baseCords: 7,
    cordHeight: 1,
    beads: 0.75,
    beadsPerTurn: 26,
    growth: 0.1,
    strength: 5,
  },
  {
    cords: 6,
    baseCords: 9,
    cordHeight: 0.8,
    beads: 0.9,
    beadsPerTurn: 40,
    growth: 0.1,
    strength: 4.5,
  },
  {
    cords: 9,
    baseCords: 8,
    cordHeight: 0.5,
    beads: 0.35,
    beadsPerTurn: 12,
    growth: 0.16,
    strength: 3.5,
  },
  { cords: 0, baseCords: 0, cordHeight: 0, beads: 0, beadsPerTurn: 0, growth: 0.1, strength: 1.6 },
];

/** Height of the fine relief at every texel, as a function of the species' recipe. */
function reliefHeights(recipe, { upper, lower }, random) {
  const heights = new Float32Array(WIDTH * HEIGHT);

  // Growth lines: the same wavering profile down every column of the texture.
  const growthLine = new Float32Array(WIDTH);
  for (let x = 0; x < WIDTH; x++) growthLine[x] = random.next() < 0.12 ? random.next() : 0;

  const ridge = (phase) => 0.5 + 0.5 * Math.cos(phase * TAU);
  for (let y = 0; y < HEIGHT; y++) {
    const v = y / HEIGHT;
    const onBand =
      smoothstep(upper - 0.01, upper + 0.01, v) * smoothstep(lower + 0.01, lower - 0.01, v);
    const onBase =
      smoothstep(lower, lower + 0.02, v) * smoothstep(PLAIN_FROM, PLAIN_FROM - 0.04, v);
    const bandCord = ridge(((v - upper) / (lower - upper)) * recipe.cords + 0.5) ** 1.5;
    const baseCord = ridge(((v - lower) / (PLAIN_FROM - lower)) * recipe.baseCords) ** 1.5;
    const cord = (bandCord * onBand + baseCord * onBase * 0.7) * recipe.cordHeight;
    const patterned = Math.max(onBand, onBase);

    for (let x = 0; x < WIDTH; x++) {
      const u = x / WIDTH;
      const bead = lerp(1, ridge(u * recipe.beadsPerTurn), recipe.beads);
      heights[y * WIDTH + x] = cord * bead - growthLine[x] * recipe.growth * patterned;
    }
  }
  return heights;
}

/** Turns heights into a tangent-space normal map that wraps along `u`. */
function normalMapFrom(heights, strength) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext('2d');
  const image = context.createImageData(WIDTH, HEIGHT);
  const at = (x, y) =>
    heights[Math.min(Math.max(y, 0), HEIGHT - 1) * WIDTH + ((x + WIDTH) % WIDTH)];

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const slopeU = (at(x + 1, y) - at(x - 1, y)) * strength;
      const slopeV = (at(x, y + 1) - at(x, y - 1)) * strength;
      const length = Math.hypot(slopeU, slopeV, 1);
      const texel = (y * WIDTH + x) * 4;
      image.data[texel] = (-slopeU / length) * 127.5 + 127.5;
      image.data[texel + 1] = (-slopeV / length) * 127.5 + 127.5;
      image.data[texel + 2] = (1 / length) * 127.5 + 127.5;
      image.data[texel + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

function textureFrom(canvas, colorSpace) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = colorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.flipY = false;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Paints the colour and relief textures of one species.
 *
 * @param {number} index    species, in the order of shell.js
 * @param {object} species  its numbers (for the count of folds)
 * @param {object} seams    angles of the seams on the tube's cross-section
 * @returns {{ pigment: THREE.Texture, relief: THREE.Texture }}
 */
export function paintShellTextures(index, species, seams) {
  const layout = {
    upper: (seams.axis - seams.upper) / TAU,
    lower: (seams.axis - seams.lower) / TAU,
    ribCount: species.ribs ? species.ribs.count : 0,
  };

  const painter = createPainter(101 + index * 37);
  PIGMENTS[index](painter, layout);

  const recipe = RELIEFS[index];
  const heights = reliefHeights(recipe, layout, painter.random);
  const reliefCanvas = normalMapFrom(heights, recipe.strength);

  return {
    pigment: textureFrom(painter.canvas, THREE.SRGBColorSpace),
    relief: textureFrom(reliefCanvas, THREE.NoColorSpace),
  };
}
