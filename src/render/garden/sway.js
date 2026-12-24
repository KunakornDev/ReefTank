/**
 * Sway: the vertex-shader code with which soft things lean in the water.
 * All of them take their motion from the tank's one shared current, so
 * neighbours move together; each adds only a small wobble of its own.
 */

import { WATER } from '../../config.js';

/** The shared `current()` peaks near this on each horizontal axis at the tank's normal flow. */
const CURRENT_PEAK = 1.35 * WATER.flow;

/** Vertex-shader helpers for instanced things that sway. */
export const SWAY_GLSL = /* glsl */ `
  // What the water does to a soft thing at 'anchor' (tank space): the shared
  // current, plus a small motion of its own that 'phase' sets apart from its
  // neighbours'. Scaled so that it swings between about -1 and 1 at the
  // tank's normal flow: multiply by how far the tip should travel.
  vec3 drift(vec3 anchor, float phase) {
    vec3 own = vec3(sin(uTime * 0.83 + phase), 0.0, cos(uTime * 0.61 + phase * 1.7));
    return (current(anchor, uTime) + own * uFlow * 0.16) / ${CURRENT_PEAK.toFixed(4)};
  }

  // Turns a nudge given in tank space into the space 'transformed' lives in.
  vec3 tankToLocal(vec3 nudge) {
    return inverse(mat3(modelMatrix) * mat3(instanceMatrix)) * nudge;
  }
`;
