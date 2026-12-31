/** What to call everything in the tank that stands still: a sphere round each, for tap-to-identify. */

import * as THREE from 'three';

const BLUE_STAGHORN = 'Acropora tortuosa';
const GREEN_STAGHORN = 'Acropora yongei';
const TORCH = 'Euphyllia glabrescens';
const PLATE = 'Montipora capricornis';
const BRAIN = 'Platygyra daedalea';
const TOADSTOOL = 'Sarcophyton glaucum';
const POLYPS = 'Zoanthus sp.';
const ANEMONE = 'Entacmaea quadricolor';
const BLADES = 'Caulerpa prolifera';
const TURTLE_WEED = 'Chlorodesmis fastigiata';
const RED_BUSH = 'Gracilaria hayi';

/** `[name, x, y, z, radius]`, after the shapes in assets/reef.bin. */
const SPHERES = [
  [BLUE_STAGHORN, -1.54, 3.15, -0.53, 0.4],
  [GREEN_STAGHORN, 0.02, 1.3, -1.17, 0.34],
  [TORCH, -1.72, 0.95, 0.76, 0.48],
  [PLATE, 1.85, 0.5, 0.32, 0.4],
  [BRAIN, 1.32, 0.36, 1.5, 0.36],
  [TOADSTOOL, -0.2, 2.75, -0.38, 0.42],
  [ANEMONE, 1.17, 1.95, -0.1, 0.85],
  [POLYPS, -1.05, 0.8, 0.36, 0.3],
  [POLYPS, 0.62, 0.96, 0.5, 0.3],
  [POLYPS, 1.35, 0.91, 0.55, 0.3],
  [POLYPS, -0.5, 0.48, 0.98, 0.3],
  [POLYPS, -1.62, 1.3, 0.1, 0.36],
  [BLADES, 2.26, 0.75, -0.91, 0.4],
  [BLADES, 2.13, 0.6, -0.22, 0.28],
  [BLADES, -0.86, 0.72, -1.51, 0.34],
  [BLADES, 0.5, 0.8, -1.61, 0.46],
  [BLADES, -0.69, 0.47, 1.21, 0.17],
  [TURTLE_WEED, -0.24, 0.6, 0.91, 0.22],
  [RED_BUSH, -2.06, 0.48, 1.07, 0.2],
  [RED_BUSH, 0.57, 1.09, -0.54, 0.2],
  [RED_BUSH, 1.88, 0.87, -0.12, 0.3],
];

export const SCENERY = Object.freeze(
  SPHERES.map(([sciName, x, y, z, radius]) =>
    Object.freeze({ sciName, position: new THREE.Vector3(x, y, z), radius }),
  ),
);
