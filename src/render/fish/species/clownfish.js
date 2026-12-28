/**
 * Ocellaris clownfish, Amphiprion ocellaris.
 *
 * Its body, fins and colours were modelled in Blender: see tools/fish/ and
 * `sculpted.js`. Here is only what sets it in motion.
 */

export const clownfish = {
  sciName: 'Amphiprion ocellaris',
  /** Its mesh and skin come ready-made; the others are built from tables like these. */
  isSculpted: true,
  /** Snout to the tip of the tail fin, in body lengths. */
  totalLength: 1.25,

  // s, top, bottom, half width: the outline that the model was built on (tools/fish/shape.py)
  snout: 0.05,
  profile: [
    [0, 0.032, -0.066, 0.04],
    [0.025, 0.066, -0.09, 0.054],
    [0.06, 0.103, -0.112, 0.069],
    [0.1, 0.134, -0.13, 0.08],
    [0.15, 0.171, -0.153, 0.092],
    [0.22, 0.207, -0.18, 0.102],
    [0.3, 0.229, -0.2, 0.107],
    [0.4, 0.237, -0.212, 0.107],
    [0.5, 0.227, -0.211, 0.099],
    [0.6, 0.2, -0.194, 0.085],
    [0.7, 0.163, -0.164, 0.067],
    [0.8, 0.124, -0.13, 0.049],
    [0.88, 0.1, -0.105, 0.036],
    [0.94, 0.092, -0.095, 0.026],
    [1, 0.094, -0.096, 0.011],
  ],

  eye: {
    station: 0.131,
    height: 0.05,
    radius: 0.0402,
    aside: 0.0735,
    iris: 0x8c3f14,
    ring: 0xc98a45,
    rim: 0x2a0f06,
  },

  head: {
    /** Where the slit of the mouth meets the snout; the jaw is weighted in the mesh. */
    mouth: [[0, -0.019]],
    gillStation: 0.3,
  },

  swim: {
    waveNumber: 4.8,
    tailSwing: 0.15,
    headShare: 0.1,
    restBeat: 2.2, // tail beats per second when idling
    beatPerSpeed: 1.7, // extra beats per second for each body length per second
    rowRate: 2.4, // pectoral strokes per second
    waddle: 0.09, // the clownfish's whole-body wiggle, in radians
  },
};
