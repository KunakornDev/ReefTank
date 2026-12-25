/** Small numeric helpers shared by the simulation and the renderer. */

export const TAU = Math.PI * 2;

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const saturate = (value) => clamp(value, 0, 1);

export const lerp = (a, b, t) => a + (b - a) * t;

/** The length of (x, y, z): many times faster than Math.hypot. */
export const lengthOf = (x, y, z) => Math.sqrt(x * x + y * y + z * z);

export function smoothstep(edge0, edge1, value) {
  const t = saturate((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Fraction of the remaining distance to cover this frame so that motion
 * eases toward its target at the same pace whatever the frame rate.
 */
export const damp = (rate, dt) => 1 - Math.exp(-rate * dt);

/** Ease in and out, 0 to 1. */
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
