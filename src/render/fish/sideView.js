/**
 * A fish laid flat, as it is seen from the side.
 *
 * Skin pictures cover the whole fish, fins included, in body lengths;
 * tools/fish/skins.py makes them. The mesh uses the same mapping for its
 * texture coordinates, so what the picture shows at (s, y) lands there on the
 * animal, mirrored on both flanks.
 */

/** The window of the side view that the pictures cover, in body lengths. */
const S_MIN = -0.06;
const S_MAX = 1.46;
const Y_MIN = -0.62;
const Y_MAX = 0.62;

/**
 * Pectoral fins lie against the flank, so in a true side view they would be
 * on top of the body. They get their own patch of the picture instead: the
 * fin's hinge maps to this point.
 */
export const PECTORAL_PATCH = Object.freeze([0.03, -0.43]);

export const textureU = (s) => (s - S_MIN) / (S_MAX - S_MIN);
export const textureV = (y) => (y - Y_MIN) / (Y_MAX - Y_MIN);
