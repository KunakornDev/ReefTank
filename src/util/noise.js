/** Smooth 3D value noise in 0..1, the same lattice on every device. */

function hash(x, y, z) {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const mix = (a, b, t) => a + (b - a) * t;
const fade = (t) => t * t * (3 - 2 * t);

export function noise(x, y, z) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const k = Math.floor(z);
  const u = fade(x - i);
  const v = fade(y - j);
  const w = fade(z - k);

  return mix(
    mix(
      mix(hash(i, j, k), hash(i + 1, j, k), u),
      mix(hash(i, j + 1, k), hash(i + 1, j + 1, k), u),
      v,
    ),
    mix(
      mix(hash(i, j, k + 1), hash(i + 1, j, k + 1), u),
      mix(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u),
      v,
    ),
    w,
  );
}
