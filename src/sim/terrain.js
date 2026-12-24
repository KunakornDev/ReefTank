/**
 * The shape of the rock and the sand as plain maths.
 *
 * Both the picture and the animals' sense of place read from here, so a fish
 * can never swim through a rock that the viewer sees.
 *
 * The rock is a signed distance field sampled on a grid: negative inside,
 * positive in open water, in tank units.
 */

import { noise } from '../util/noise.js';

/**
 * Two pillars, a shelf that makes a cave, a pedestal for the anemone and a
 * few loose stones. Each entry: centre x, y, z and radii x, y, z.
 */
const BOULDERS = [
  [-1.4, 0.55, -0.35, 0.72, 0.75, 0.85],
  [-1.55, 1.45, -0.5, 0.52, 0.75, 0.6],
  [-0.8, 2.2, -0.4, 0.95, 0.27, 0.68],
  [-1.6, 2.5, -0.55, 0.4, 0.52, 0.42],
  [1.05, 0.5, -0.2, 1.0, 0.62, 0.9],
  [1.15, 1.15, -0.25, 0.68, 0.42, 0.62],
  [0.0, 0.62, -1.15, 0.5, 0.6, 0.4],
  [-0.35, 0.36, 0.95, 0.4, 0.24, 0.3],
  [-1.75, 0.4, 0.75, 0.36, 0.3, 0.36],
];

/** Distance to the nearest boulder, with a soft blend where two meet. */
function boulderDistance(x, y, z) {
  let distance = 9;
  for (const [cx, cy, cz, rx, ry, rz] of BOULDERS) {
    const px = (x - cx) / rx;
    const py = (y - cy) / ry;
    const pz = (z - cz) / rz;
    const k0 = Math.hypot(px, py, pz);
    const k1 = Math.hypot(px / rx, py / ry, pz / rz);
    const ellipsoid = k1 > 1e-6 ? (k0 * (k0 - 1)) / k1 : -0.3;
    const blend = Math.max(0, 1 - Math.abs(distance - ellipsoid) / 0.2);
    distance = Math.min(distance, ellipsoid) - blend * blend * 0.05;
  }
  return distance;
}

/** Boulders roughened into live rock by three octaves of noise. */
function rockDistanceExact(x, y, z) {
  let distance = boulderDistance(x, y, z);
  if (distance < 0.7) {
    distance +=
      (noise(x * 1.9, y * 2.1, z * 1.9) - 0.5) * 0.36 +
      (noise(x * 4.6 + 9, y * 4.6, z * 4.6) - 0.5) * 0.18 +
      (noise(x * 11, y * 11 + 3, z * 11) - 0.5) * 0.06;
  }
  return distance;
}

/** The sampled field. The renderer meshes this same grid. */
export const ROCK_GRID = (() => {
  const cell = 0.069;
  const nx = 68;
  const ny = 52;
  const nz = 54;
  const origin = { x: (-cell * nx) / 2, y: -0.06, z: (-cell * nz) / 2 - 0.05 };
  const values = new Float32Array(nx * ny * nz);
  const index = (i, j, k) => i + nx * (j + ny * k);

  for (let k = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        values[index(i, j, k)] = rockDistanceExact(
          origin.x + i * cell,
          origin.y + j * cell,
          origin.z + k * cell,
        );
      }
    }
  }
  return { cell, nx, ny, nz, origin, values, index };
})();

/** Signed distance to the rock at a point (trilinear lookup). */
export function rockDistance(x, y, z) {
  const { cell, nx, ny, nz, origin, values, index } = ROCK_GRID;
  const gx = Math.min(Math.max((x - origin.x) / cell, 0), nx - 1.01);
  const gy = Math.min(Math.max((y - origin.y) / cell, 0), ny - 1.01);
  const gz = Math.min(Math.max((z - origin.z) / cell, 0), nz - 1.01);
  const i = gx | 0;
  const j = gy | 0;
  const k = gz | 0;
  const u = gx - i;
  const v = gy - j;
  const w = gz - k;
  const n = index(i, j, k);
  const dy = nx;
  const dz = nx * ny;
  const mix = (a, b, t) => a + (b - a) * t;

  return mix(
    mix(mix(values[n], values[n + 1], u), mix(values[n + dy], values[n + dy + 1], u), v),
    mix(
      mix(values[n + dz], values[n + dz + 1], u),
      mix(values[n + dz + dy], values[n + dz + dy + 1], u),
      v,
    ),
    w,
  );
}

/** Direction away from the rock at a point, written into `out` (a Vector3). */
export function rockNormal(x, y, z, out) {
  const e = 0.07;
  return out
    .set(
      rockDistance(x + e, y, z) - rockDistance(x - e, y, z),
      rockDistance(x, y + e, z) - rockDistance(x, y - e, z),
      rockDistance(x, y, z + e) - rockDistance(x, y, z - e),
    )
    .normalize();
}

/** Height of the sand bed, with gentle dunes. */
export function sandHeight(x, z) {
  return (
    0.34 + (noise(x * 0.8 + 3, 1, z * 0.8) - 0.5) * 0.18 + (noise(x * 2.4, 5, z * 2.4) - 0.5) * 0.05
  );
}

/** Tries at climbing back to the surface from a point found just under it. */
const SURFACING_STEPS = 3;

/**
 * Height of the first surface (rock or sand) found by dropping straight down
 * from `fromY`.
 */
export function groundHeight(x, z, fromY = 4) {
  const sand = sandHeight(x, z);
  let y = fromY;
  for (let step = 0; step < 80 && y > sand; step++) {
    const distance = rockDistance(x, y, z);
    if (distance < 0.012) return Math.max(surfaced(x, y, z), sand);
    y -= Math.max(distance * 0.7, 0.012);
  }
  return sand;
}

/** Where the rock is steep the drop can end just under its surface: climb that last bit back. */
function surfaced(x, y, z) {
  for (let i = 0; i < SURFACING_STEPS; i++) {
    const depth = rockDistance(x, y, z);
    if (depth >= 0) break;
    y -= depth;
  }
  return y;
}

/** Where the anemone has its foot: on top of the right-hand pillar. */
export const ANEMONE_SITE = (() => {
  const x = 1.12;
  const z = -0.12;
  const rockTop = groundHeight(x, z);
  return Object.freeze({ x, z, y: rockTop, crownY: rockTop + 0.5 });
})();
