/**
 * Surfaces: rock, sand and everything else under water whose look is painted
 * by the pixel shader alone.
 *
 * They all share one shader, which holds the code of every surface and picks
 * the right one by number. A device compiles two programs for the lot (one of
 * them for instanced meshes) instead of one for every kind of coral, and that
 * is most of the difference between a tank that opens at once and one that
 * keeps its owner waiting.
 */

import * as THREE from 'three';
import { noiseUniforms, submerge } from './water.js';

/** Fragment-shader helpers for living tissue. */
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

const surfaces = [];
/** No surface may ask for more noises than this. */
const NOISE_ROOM = 6;

/**
 * Adds a surface to the shared shader. Call it while modules load: the shader
 * is put together when the first material is compiled.
 *
 * `glsl` runs for every pixel and may change:
 *
 * - `diffuseColor.rgb`  the colour: the material's, times the vertex and instance colour
 * - `relief`            a height in tank units; its slope becomes fine shading
 * - `glow`              how strongly the spot fluoresces, starts as `vGlow`
 *
 * It finds the noises it asked for under the names it gave them, each a value
 * from 0 to 1 that wanders through space.
 *
 * `vGlow` (0..1) and `vPatch` come from the vertex attributes `glow` and `uv`,
 * whose meaning is up to the surface.
 *
 * @param {object} surface
 * @param {string} surface.glsl
 * @param {object} [surface.noises]        by name: how many grains to a tank unit, or `[grains, shift]`
 * @param {string} [surface.declarations]  uniforms and functions that `glsl` needs
 * @param {object} [surface.uniforms]      values for those uniforms, by name (names are shared)
 * @param {boolean} [surface.instanced]    drawn as an InstancedMesh with instance colours
 */
export function defineSurface({
  glsl,
  noises = {},
  declarations = '',
  uniforms = {},
  instanced = false,
}) {
  const surface = { id: surfaces.length, glsl, noises, declarations, uniforms, instanced };
  surfaces.push(surface);
  return surface;
}

/** `part(surface)` of every surface, each kept to the program that draws it. */
const ofEach = (part) =>
  surfaces
    .map(
      (surface) =>
        `#if${surface.instanced ? '' : 'n'}def INSTANCED_SURFACE\n${part(surface)}\n#endif\n`,
    )
    .join('');

const nameNoises = (noises) =>
  Object.keys(noises)
    .map((name, index) => `float ${name} = noises[${index}];`)
    .join(' ');

/** The shared shader, as hooks for `submerge`. */
const sharedShader = () => ({
  key: `surfaces-${surfaces.length}`, // the stage in dev/ loads corals after the rock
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
    uniform int uSurface;
    uniform float uFluorescence;
    varying float vGlow;
    varying vec2 vPatch;
    ${TISSUE_GLSL}
    ${ofEach(({ declarations }) => declarations)}
  `,
  noisesAt: 'vWorld',
  noiseRoom: NOISE_ROOM,
  albedo: /* glsl */ `
    float glow = vGlow;
    float relief = 0.0;
    ${ofEach(({ id, noises, glsl }) => `if (uSurface == ${id}) {\n${nameNoises(noises)}\n${glsl}\n}`)}
  `,
  normal: /* glsl */ `
    normal = bumpNormal(normal, -vViewPosition, relief);
  `,
  emissive: /* glsl */ `
    totalEmissiveRadiance += fluorescence(diffuseColor.rgb, glow * uFluorescence);
  `,
});

/**
 * A lit, submerged material that shows one surface. The mesh must carry
 * vertex colours; an instanced surface is seen from both sides.
 *
 * @param {object} surface  from `defineSurface`
 * @param {object} [look]
 * @param {number} [look.fluorescence]  strength of the glow where `glow` is 1
 * @param {number} [look.roughness]
 */
export function createSurface(surface, { fluorescence = 0.3, roughness = 0.8 } = {}) {
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness,
    side: surface.instanced ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (surface.instanced) material.defines.INSTANCED_SURFACE = '';
  return submerge(material, {
    ...sharedShader(),
    uniforms: {
      ...Object.assign({}, ...surfaces.map(({ uniforms }) => uniforms)),
      ...noiseUniforms(Object.values(surface.noises), NOISE_ROOM),
      uSurface: { value: surface.id },
      uFluorescence: { value: fluorescence },
    },
  });
}

/**
 * Fills in what a shape does not say about itself with zeros. A graphics card
 * prepares the shared shader afresh for shapes that say less than others.
 */
export function completeShape(geometry) {
  const { count } = geometry.attributes.position;
  for (const [name, size] of [
    ['glow', 1],
    ['uv', 2],
  ]) {
    if (geometry.attributes[name]) continue;
    geometry.setAttribute(name, new THREE.BufferAttribute(new Float32Array(count * size), size));
  }
}

/** Gives a mesh that is all one colour the vertex colours that `createSurface` expects. */
export function paintEvenly(geometry, hex) {
  const { count } = geometry.attributes.position;
  const rgb = new THREE.Color(hex).toArray();
  const colors = Float32Array.from({ length: count * 3 }, (_, i) => rgb[i % 3]);
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}
