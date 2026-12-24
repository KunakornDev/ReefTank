/**
 * Antennae: whips that are never still.
 *
 * A whip is a chain of short bones. Its base swings slowly, bends travel
 * along it from base to tip, and the whole of it trails in the water when the
 * animal moves.
 */

import { turnJoint, wobble } from './joints.js';

/**
 * @param {THREE.Bone[]} bones  the chain, base first
 * @param {object} shape
 * @param {number[]} shape.curl  bend at every joint at rest, `[pitch, yaw]` radians: the whip's arc
 * @param {number} shape.sweep   how far the whole whip swings at its base, radians
 * @param {number} shape.ripple  bend at every joint of the waves that run along it, radians
 * @param {number} [shape.pace]  speed of both; 1 is unhurried
 * @param {number} shape.seed    sets this whip apart from its neighbours
 */
export function createWhip(bones, { curl, sweep, ripple, pace = 1, seed }) {
  const last = bones.length - 1;

  return {
    bones,

    /**
     * @param {number} time
     * @param {number} vigour  0 calm .. 1 waving hard
     * @param {number} driftX  sideways pull of the water on the whip, in the base bone's space
     * @param {number} driftY  upward pull
     */
    update(time, vigour, driftX, driftY) {
      const swing = sweep * (0.45 + 1.1 * vigour);
      const clock = time * pace * (1 + 0.9 * vigour);
      turnJoint(
        bones[0],
        swing * wobble(clock * 0.53, seed),
        swing * wobble(clock * 0.41, seed + 5),
      );

      const wave = ripple * (0.5 + 1.2 * vigour);
      for (let i = 1; i <= last; i++) {
        const t = i / last;
        // The tip is the most supple, so it takes most of the bend.
        const supple = 0.35 + 0.65 * t;
        const lag = i * 0.85;
        turnJoint(
          bones[i],
          curl[0] + wave * supple * Math.sin(clock * 2.1 - lag + seed * 9) - driftY * supple,
          curl[1] + wave * supple * Math.sin(clock * 1.7 - lag + seed * 4) + driftX * supple,
        );
      }
    },
  };
}
