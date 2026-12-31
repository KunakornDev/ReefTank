/**
 * Shared dimensions and tunables.
 *
 * Units: 1 = 10 cm. The tank interior is 50 x 42 cm with 52.5 cm of water,
 * about 110 litres. The origin sits at the centre of the tank floor, +Y is up
 * and +Z points at the viewer.
 */

export const TANK = Object.freeze({
  halfWidth: 2.5,
  halfDepth: 2.1,
  height: 5.6,
  waterLevel: 5.25,
  glassThickness: 0.08,
});

export const WATER = Object.freeze({
  /** Strength of the current, 0 (still) to 1 (strong). A nano reef is gentle. */
  flow: 0.22,
  /**
   * How the ripples share out the lamp's light on the bottom: what is left
   * between the bright lines, and how much brighter these are.
   */
  stillness: 0.18,
  dance: 1.745,
});

export const CLOCK = Object.freeze({
  /** One real second is one minute for the animals, so a day takes 24 minutes. */
  tankMinutesPerSecond: 1,
  /** Fixed step of the behaviour simulation, in seconds. */
  step: 1 / 30,
  /** Tank hours at which the automatic feeder drops a meal. */
  mealTimes: [8.5, 13, 18],
});
