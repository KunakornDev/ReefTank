/**
 * Coral tissue: the material of the corals that hold still. Colour comes from
 * the vertices or the instances; the shader adds the fine relief of a living
 * surface and the glow that corals give off under a reef lamp.
 */

import * as THREE from 'three';
import { submerge } from '../water.js';

/** Fragment-shader helpers shared by everything alive in the garden. */
export const TISSUE_GLSL = /* glsl */ `
  // Coral pigments soak up the lamp's blue light and give it back in their
  // own, purer colour: the glow that makes a reef tank look lit from within.
  vec3 fluorescence(vec3 pigment, float strength) {
    float peak = max(max(pigment.r, pigment.g), pigment.b);
    return pigment * pigment / max(peak, 0.001) * strength * uLight;
  }

  // 1 while detail of the given size (tank units) is large enough on screen
  // to draw cleanly; fades to 0 before it would turn into sparkle.
  float resolved(float size) {
    float pixel = length(fwidth(vWorld));
    return 1.0 - smoothstep(0.35, 1.0, pixel / size);
  }
`;

/**
 * A lit, submerged material for a coral surface.
 *
 * Every vertex may carry `glow` (0..1, how strongly that spot fluoresces) and
 * a `uv` pair of the coral's own meaning; they reach the fragment shader as
 * `vGlow` and `vPatch`. `surface` is GLSL that runs for every pixel and may
 * change:
 *
 * - `diffuseColor.rgb`  the colour, which starts as the vertex or instance colour
 * - `relief`            a height in tank units; its slope becomes fine shading
 * - `glow`              starts as `vGlow`
 *
 * @param {object} options
 * @param {string} options.key             a name unique to this surface
 * @param {string} [options.surface]       per-pixel GLSL, see above
 * @param {string} [options.declarations]  uniforms and functions that `surface` needs
 * @param {object} [options.uniforms]      values for those uniforms, by name
 * @param {number} [options.fluorescence]  strength of the glow where `glow` is 1
 * @param {object} [options.parameters]    anything else for MeshStandardMaterial
 */
export function createTissue({
  key,
  surface = '',
  declarations = '',
  uniforms = {},
  fluorescence = 0.3,
  parameters = {},
}) {
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.8,
    ...parameters,
  });

  return submerge(material, {
    key: `garden-${key}`,
    uniforms: { uFluorescence: { value: fluorescence }, ...uniforms },
    vertexHead: /* glsl */ `
      attribute float glow;
      varying float vGlow;
      varying vec2 vPatch;
    `,
    vertex: /* glsl */ `
      vGlow = glow;
      vPatch = uv;
    `,
    fragmentHead: /* glsl */ `
      uniform float uFluorescence;
      varying float vGlow;
      varying vec2 vPatch;
      ${TISSUE_GLSL}
      ${declarations}
    `,
    albedo: /* glsl */ `
      float glow = vGlow;
      float relief = 0.0;
      ${surface}
    `,
    normal: /* glsl */ `
      normal = bumpNormal(normal, -vViewPosition, relief);
    `,
    emissive: /* glsl */ `
      totalEmissiveRadiance += fluorescence(diffuseColor.rgb, glow * uFluorescence);
    `,
  });
}
