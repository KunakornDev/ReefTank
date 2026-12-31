/**
 * Gives three.js the film of filmCurve.js. Import this file before the first
 * material is compiled.
 */

import * as THREE from 'three';
import { smoothstep } from '../util/math.js';
import { FILM_GLSL } from './filmCurve.js';

const EMPTY = 'vec3 CustomToneMapping( vec3 color ) { return color; }';

THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  EMPTY,
  `${FILM_GLSL}\nvec3 CustomToneMapping(vec3 color) { return filmed(color * toneMappingExposure); }`,
);

export function loadFilm(renderer) {
  renderer.toneMapping = THREE.CustomToneMapping;
}

/** The middle of the reef; from so far away the eye sees the bright room as well, and from so near only the reef. */
const REEF = new THREE.Vector3(0, 1.8, 0);
const FAR = 9;
const NEAR = 3.5;
/** How much more light the eye lets in when it has only the reef before it. */
const ADAPTED = 1.4;

export function adaptTo(renderer, eye) {
  const near = 1 - smoothstep(NEAR, FAR, eye.distanceTo(REEF));
  renderer.toneMappingExposure = 1 + (ADAPTED - 1) * near;
}
