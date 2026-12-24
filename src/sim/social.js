/**
 * Quiet company: animals that spend calm time near each other get used to
 * each other, and their bond warms a little.
 */

import { warm } from './memory.js';

/** How near counts as company, how long it takes to tell, and what it is worth. */
const NEARBY = 1;
const SECONDS_TO_WARM = 6;
const WARMTH = 0.006;

const isAtEase = (animal) => animal.startled <= 0 && animal.chase.target === null;

/**
 * @param {Array<object>} animals the cast, in order
 * @returns {(state: object, seconds: number) => void} call it now and then
 *   with the seconds that have gone by since the last call
 */
export function createCompany(animals) {
  const count = animals.length;
  const together = new Float32Array(count * count);

  return function keepCompany(state, seconds) {
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const a = animals[i];
        const b = animals[j];
        const inCompany = isAtEase(a) && isAtEase(b) && a.position.distanceTo(b.position) < NEARBY;
        if (!inCompany) continue;

        const slot = i * count + j;
        together[slot] += seconds;
        if (together[slot] < SECONDS_TO_WARM) continue;
        together[slot] -= SECONDS_TO_WARM;
        warm(state, a, b, WARMTH);
      }
    }
  };
}
