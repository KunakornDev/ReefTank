/**
 * Wet chitin: the glossy armour of the shrimp and the hermit crab.
 *
 * Colour comes from the vertices. The shader adds what paint alone cannot: a
 * fine mottle, pale flecks, light glowing through thin edges, and a rule that
 * keeps hair-thin parts (antennae, legs) from vanishing when seen from afar.
 */

import * as THREE from 'three';
import { noiseUniforms, submerge } from '../water.js';

const CHITIN_GLSL = {
  key: 'chitin',

  vertexHead: /* glsl */ `
    attribute vec3 thinOffset;
    varying vec3 vRest;

    // Half-width that a thin part keeps on screen, as a share of the picture's height.
    const float THINNEST = 0.0008;
  `,

  // Thin parts carry their offset from their own centre line. Seen from far
  // away they are widened along it, so an antenna stays a fine line instead
  // of breaking into dots.
  vertex: /* glsl */ `
    vRest = position;
    float thinRadius = length(thinOffset);
    if (thinRadius > 0.0) {
      float distanceToEye = length(cameraPosition - modelMatrix[3].xyz);
      float visibleRadius = THINNEST * distanceToEye / projectionMatrix[1][1];
      transformed += thinOffset * (max(visibleRadius / thinRadius, 1.0) - 1.0);
    }
  `,

  fragmentHead: /* glsl */ `
    uniform float uMottle, uFlecks, uGlow;
    uniform vec3 uFleckColor;
    varying vec3 vRest;
  `,

  noisesAt: 'vRest',
  noiseRoom: 3,
  albedo: /* glsl */ `
    float mottle = noises[0] * 0.6 + noises[1] * 0.4;
    diffuseColor.rgb *= 1.0 + uMottle * (mottle - 0.5);
    float fleck = smoothstep(0.74, 0.8, noises[2]);
    diffuseColor.rgb = mix(diffuseColor.rgb, uFleckColor, fleck * uFlecks);
  `,

  // Light gets through thin shell: edges glow a little, and see-through
  // parts look more solid where the shell is seen edge-on.
  emissive: /* glsl */ `
    float edgeOn = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
    totalEmissiveRadiance += diffuseColor.rgb * edgeOn * uGlow * uLight;
    diffuseColor.a = mix(diffuseColor.a, 1.0, edgeOn * 0.8);
  `,
};

/**
 * @param {object} [look]
 * @param {boolean} [look.glass]   see-through: opacity comes from the vertex colours' alpha
 * @param {number} [look.grain]    how fine the mottle is: cells per tank unit
 * @param {number} [look.mottle]   strength of the mottle, 0..1
 * @param {number} [look.flecks]   strength of the pale flecks, 0..1
 * @param {number} [look.fleckColor]
 * @param {number} [look.glow]     light let through at the edges, 0..1
 * @returns {THREE.MeshPhysicalMaterial}
 */
export function createChitin({
  glass = false,
  grain = 220,
  mottle = 0.25,
  flecks = 0,
  fleckColor = 0xffffff,
  glow = 0.3,
} = {}) {
  const material = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.38,
    clearcoat: 0.8,
    clearcoatRoughness: 0.22,
    transparent: glass,
    // Solid chitin is blended too, at full strength: glass and solid then share one shader.
    blending: glass ? THREE.NormalBlending : THREE.CustomBlending,
  });
  return submerge(material, {
    ...CHITIN_GLSL,
    keepInsideTank: true, // an antenna that reaches glass or rock lies along it
    keepOutOfRock: true,
    uniforms: {
      ...noiseUniforms([grain, grain * 2.7, [grain * 1.6, 17]]),
      uMottle: { value: mottle },
      uFlecks: { value: flecks },
      uFleckColor: { value: new THREE.Color(fleckColor) },
      uGlow: { value: glow },
    },
  });
}
