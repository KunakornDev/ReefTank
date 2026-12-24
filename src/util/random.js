/**
 * Seeded random numbers (mulberry32).
 *
 * The seed lives in a plain object so that the caller can keep it inside a
 * saved state: the same save and the same input always replay the same life.
 */
export function createRandom(store, key = 'seed') {
  const next = () => {
    store[key] = (store[key] + 0x6d2b79f5) | 0;
    let x = store[key];
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };

  return {
    next,
    range: (min, max) => min + next() * (max - min),
    pick: (list) => list[Math.floor(next() * list.length)],
    chance: (probability) => next() < probability,
  };
}

/** A generator for building scenery, where only repeatability matters. */
export function createSceneryRandom(seed) {
  return createRandom({ seed });
}
