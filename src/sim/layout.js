/**
 * Where the fixed things stand. One list, read by both the simulation (to
 * walk around them) and the renderer (to build them), so the two can never
 * disagree.
 *
 * `keepOut` is the radius, in tank units, that walking animals stay clear of.
 * `spread` is the oval that a coral's branches and tentacles fill, for all
 * that swims and sinks: half its size along x, y and z, and how far its middle
 * lies from a point `keepOut` above the coral's foot.
 */

/** An oval: half its size along each axis, and where its middle lies. */
const oval = (size, offset) => Object.freeze({ size, offset });

export const CORALS = Object.freeze([
  {
    kind: 'staghorn',
    sciName: 'Acropora tortuosa',
    x: -1.6,
    z: -0.55,
    scale: 0.95,
    tint: 'blue',
    keepOut: 0.3,
    spread: oval([0.55, 0.3, 0.44], [0.03, -0.05, 0.04]),
  },
  {
    kind: 'staghorn',
    sciName: 'Acropora yongei',
    x: 0.0,
    z: -1.15,
    scale: 0.8,
    tint: 'green',
    keepOut: 0.28,
    spread: oval([0.42, 0.26, 0.38], [-0.02, -0.06, 0.01]),
  },
  {
    kind: 'torch',
    sciName: 'Euphyllia glabrescens',
    x: -1.76,
    z: 0.74,
    scale: 0.9,
    keepOut: 0.36,
    spread: oval([0.54, 0.31, 0.58], [0.06, -0.07, -0.06]),
  },
  {
    kind: 'plate',
    sciName: 'Montipora capricornis',
    x: 1.82,
    z: 0.28,
    scale: 0.9,
    fromY: 1.6,
    keepOut: 0.4,
    spread: oval([0.38, 0.17, 0.4], [0.06, -0.25, 0.07]),
  },
  {
    kind: 'brain',
    sciName: 'Platygyra daedalea',
    x: 1.32,
    z: 1.5,
    scale: 1,
    fromY: 1,
    keepOut: 0.42,
    spread: oval([0.41, 0.15, 0.38], [0, -0.28, 0]),
  },
  {
    kind: 'toadstool',
    sciName: 'Sarcophyton glaucum',
    x: -0.22,
    z: -0.38,
    scale: 0.72,
    keepOut: 0.3,
    spread: oval([0.38, 0.19, 0.37], [-0.03, -0.02, -0.08]),
  },
]);

/** Mats of button polyps growing over the rock: x, z, the height to search from, colour. */
export const POLYP_MATS = Object.freeze([
  { x: -1.05, z: 0.36, fromY: 1.1, color: 0xff6fae },
  { x: 0.62, z: 0.5, fromY: 1.1, color: 0x4fe08a },
  { x: 1.35, z: 0.55, fromY: 1.0, color: 0xffa63a },
  { x: -0.5, z: 0.98, fromY: 1.0, color: 0x58b8ff },
  { x: -1.62, z: 0.1, fromY: 1.0, color: 0xc97bff },
]);

/** The oval that the anemone's tentacles fill, measured from the middle of its crown. */
export const ANEMONE_SPREAD = oval([0.95, 0.27, 0.95], [0, -0.17, 0]);

/** The circulation pump on the left pane: how high, how far forward, and its size in the water. */
export const PUMP = Object.freeze({ y: 4.2, z: -1.2, radius: 0.19, length: 0.34 });

/** Where food enters the water. */
export const FOOD_DROPS = Object.freeze({
  /** Under the bottle when the keeper tips it over the tank. */
  bottle: Object.freeze({ x: 1.15, z: 1.2 }),
  /** Under the automatic feeder clipped to the left pane. */
  feeder: Object.freeze({ x: -2.0, z: 0.5 }),
});
