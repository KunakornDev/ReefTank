/**
 * Where the fixed things stand. One list, read by both the simulation (to
 * walk around them) and the renderer (to build them), so the two can never
 * disagree.
 *
 * `keepOut` is the radius, in tank units, that walking animals stay clear of.
 */

export const CORALS = Object.freeze([
  {
    kind: 'staghorn',
    sciName: 'Acropora tortuosa',
    x: -1.6,
    z: -0.55,
    scale: 0.95,
    tint: 'blue',
    keepOut: 0.3,
  },
  {
    kind: 'staghorn',
    sciName: 'Acropora yongei',
    x: 0.0,
    z: -1.15,
    scale: 0.8,
    tint: 'green',
    keepOut: 0.28,
  },
  { kind: 'torch', sciName: 'Euphyllia glabrescens', x: -1.76, z: 0.74, scale: 0.9, keepOut: 0.36 },
  {
    kind: 'plate',
    sciName: 'Montipora capricornis',
    x: 1.82,
    z: 0.28,
    scale: 0.9,
    fromY: 1.6,
    keepOut: 0.4,
  },
  {
    kind: 'brain',
    sciName: 'Platygyra daedalea',
    x: 1.32,
    z: 1.5,
    scale: 1,
    fromY: 1,
    keepOut: 0.42,
  },
  {
    kind: 'toadstool',
    sciName: 'Sarcophyton glaucum',
    x: -0.22,
    z: -0.38,
    scale: 0.72,
    keepOut: 0.3,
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

/** Where food enters the water. */
export const FOOD_DROPS = Object.freeze({
  /** Under the bottle when the keeper tips it over the tank. */
  bottle: Object.freeze({ x: 1.15, z: 1.2 }),
  /** Under the automatic feeder clipped to the left pane. */
  feeder: Object.freeze({ x: -2.0, z: 0.5 }),
});
