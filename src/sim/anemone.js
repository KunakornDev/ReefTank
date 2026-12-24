/**
 * The bubble-tip anemone. It stays where it is; all it does is open a little
 * more or less as the hours go by, and draw in for a couple of minutes to
 * digest after a clownfish has brought it a flake.
 */

import { damp, lerp } from '../util/math.js';

/** Seconds the anemone stays drawn in after a meal. */
const DIGEST_TIME = 130;
/** Seconds after a meal until it will take another: about two thirds of a tank day. */
export const HUNGRY_AGAIN_AFTER = 960;
/** How open it is while it digests, and around which value it idles otherwise. */
const OPENNESS = Object.freeze({ digesting: 0.8, idle: 0.975 });
/** Two slow swells, so that the idle openness wanders between about 0.9 and 1.05. */
const SWELLS = Object.freeze([
  Object.freeze({ size: 0.045, rate: 0.07 }),
  Object.freeze({ size: 0.03, rate: 0.023 }),
]);
/** How quickly the tentacles follow, per second: an anemone is never in a hurry. */
const FOLLOW_RATE = 0.1;

/** True when the anemone could do with a meal. */
export function isAnemoneHungry(state) {
  return state.anemone.sinceMeal >= HUNGRY_AGAIN_AFTER;
}

/** A clownfish has pushed a flake into the tentacles. */
export function feedAnemone(state) {
  state.anemone.sinceMeal = 0;
}

function wantedOpenness(state, time) {
  if (state.anemone.sinceMeal < DIGEST_TIME) return OPENNESS.digesting;

  let openness = OPENNESS.idle;
  for (const swell of SWELLS) openness += Math.sin(time * swell.rate) * swell.size;
  return openness;
}

/**
 * The anemone as the renderer sees it.
 *
 * @param {object} state the saved state of `createLife`
 * @returns {{ view: { openness: number }, digest: Function, follow: Function }}
 */
export function createAnemone(state) {
  const view = { openness: wantedOpenness(state, 0) };

  return {
    view,

    /** Time goes by since its last meal. */
    digest(seconds) {
      state.anemone.sinceMeal = Math.min(HUNGRY_AGAIN_AFTER, state.anemone.sinceMeal + seconds);
    },

    /** Once per drawn frame: the tentacles ease toward where they want to be. */
    follow(dt, time) {
      view.openness = lerp(view.openness, wantedOpenness(state, time), damp(FOLLOW_RATE, dt));
    },
  };
}
