/**
 * What the four fish do while the tank opens: each swims in along its own
 * line, side on to the viewer, slows down and hangs there.
 *
 * It is a plain function of time, so the opening picture and the living tank
 * can both follow it, and the simulation takes over wherever a fish happens
 * to be.
 */

/**
 * `from` is where it starts, in tank units; `way` how far it swims, toward +x
 * or -x; `ease` the seconds in which it covers most of that.
 */
export const SWIMMERS = Object.freeze([
  {
    id: 'clown-female',
    species: 'clown',
    length: 0.8,
    from: [1.8, 2.66, 0.25],
    way: -0.62,
    ease: 5,
  },
  {
    id: 'clown-male',
    species: 'clown',
    length: 0.59,
    from: [-0.05, 2.42, 0.6],
    way: 0.6,
    ease: 4.2,
  },
  { id: 'gramma', species: 'gramma', length: 0.6, from: [-0.85, 1.6, 0.6], way: 0.75, ease: 5.5 },
  { id: 'firefish', species: 'firefish', length: 0.63, from: [1.0, 1.0, 1.1], way: -0.65, ease: 6 },
]);

/** Hanging in the water, a fish rises and sinks a little. */
const BOB = Object.freeze({ height: 0.03, rate: 0.9 });

/**
 * Where a fish is `time` seconds after the page opened, and how fast it swims.
 *
 * @param {object} swimmer  one of `SWIMMERS`
 * @param {number} time
 * @returns {{ x: number, y: number, z: number, vx: number, vy: number, heading: 1 | -1 }}
 */
export function swimIn({ from, way, ease }, time) {
  const left = Math.exp(-time / ease);
  const bob = BOB.rate * time + from[0] * 4;
  return {
    x: from[0] + way * (1 - left),
    y: from[1] + BOB.height * Math.sin(bob),
    z: from[2],
    vx: (way / ease) * left,
    vy: BOB.height * BOB.rate * Math.cos(bob),
    heading: Math.sign(way),
  };
}
