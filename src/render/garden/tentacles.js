/**
 * Tentacles: one tapering tube drawn many times and bent in the vertex shader
 * by the shared current. The torch coral and the toadstool's polyps are made
 * of these.
 */

import * as THREE from 'three';
import { TAU } from '../../util/math.js';
import { TISSUE_GLSL } from '../surfaces.js';
import { submerge } from '../water.js';
import { UP, stitchFan, stitchGrid } from './shapes.js';
import { SWAY_GLSL } from './sway.js';

/**
 * Heights of the rings along a tentacle when the caller names none: they
 * crowd toward the tip, where a knob or a point needs the detail.
 */
const DEFAULT_STATIONS = Array.from({ length: 9 }, (_, ring) => 1 - (1 - ring / 9) ** 1.6);

const VERTEX_HEAD = /* glsl */ `
  uniform float uSway;    // how far the current carries a tip, in tank units
  uniform float uCurl;    // lasting bend of every tentacle, as the offset of its tip
  uniform float uExtend;  // 1 at full length, less when drawn in

  varying float vAlong;   // 0 at the root .. 1 at the tip
  varying float vSeed;    // a number of its own for every tentacle, 0..1

  ${SWAY_GLSL}
`;

const VERTEX = /* glsl */ `
  {
    vAlong = position.y;
    vSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.31);

    // Drawn in, a tentacle is shorter and thicker: the same flesh.
    transformed.y *= uExtend;
    transformed.xz /= sqrt(uExtend);

    mat3 toTank = mat3(modelMatrix) * mat3(instanceMatrix);
    vec3 rest = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
    vec3 axis = normalize(toTank[1]);

    float bearing = vSeed * 40.0;
    vec3 lean = drift(rest, vSeed * 6.2832) * uSway;
    lean += vec3(cos(bearing), -0.4, sin(bearing)) * uCurl;
    lean -= axis * dot(lean, axis); // bend, never stretch
    vec3 nudge = lean * vAlong * vAlong; // the root holds on; the tip moves most
    transformed += inverse(toTank) * nudge;
  }
`;

const FRAGMENT_HEAD = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform vec2 uTipSpan;  // where along the tentacle the tip colour begins, and where it is full
  uniform float uGlow;

  varying float vAlong;
  varying float vSeed;

  ${TISSUE_GLSL}
`;

const ALBEDO = /* glsl */ `
  float tipness = smoothstep(uTipSpan.x, uTipSpan.y, vAlong);
  vec3 flesh = mix(uBaseColor, uTipColor, tipness);
  flesh *= mix(0.8, 1.15, vSeed); // no two tentacles are quite the same shade
  flesh *= 0.55 + 0.45 * smoothstep(0.0, 0.5, vAlong); // little light reaches down among the roots
  diffuseColor.rgb = flesh;
`;

/** Thin, wet flesh: it glows most at the tip and lets light through along its edges. */
const EMISSIVE = /* glsl */ `
  float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += fluorescence(flesh, uGlow * (0.25 + 0.75 * tipness));
  totalEmissiveRadiance += flesh * edge * edge * 0.2 * uLight;
`;

/**
 * A tube along +Y, one unit long, with a ring at every height in `stations`;
 * its radius at height t is `profile(t)`. A single point closes the tip.
 */
function createTubeGeometry(profile, stations, sides) {
  const positions = [];
  for (const t of stations) {
    const radius = profile(t);
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * TAU;
      positions.push(Math.cos(angle) * radius, t, Math.sin(angle) * radius);
    }
  }
  const tip = positions.length / 3;
  positions.push(0, 1, 0);

  const indices = [];
  stitchGrid(indices, 0, stations.length, sides, { wrap: true });
  stitchFan(indices, tip - sides, sides, tip);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Builds a crowd of tentacles as one instanced mesh. Nothing moves them from
 * JavaScript: the vertex shader bends each one with the shared current.
 *
 * @param {Array<{ position: THREE.Vector3, normal: THREE.Vector3, length: number,
 *   radius: number }>} list
 *   One entry per tentacle, in the mesh's own space: where its root is, the
 *   unit direction it grows in, how long it is and how thick.
 * @param {(t: number) => number} profile
 *   Thickness along the tentacle, from the root (t = 0) to just short of the
 *   tip (t = 1), as a multiple of its `radius`.
 * @param {object} [options]
 * @param {THREE.ColorRepresentation} [options.baseColor]  colour of the shaft
 * @param {THREE.ColorRepresentation} [options.tipColor]   colour of the tip
 * @param {number} [options.tipStart]  where along the tentacle (0..1) the tip colour begins
 * @param {number} [options.tipEnd]    where the tip colour is complete
 * @param {number} [options.sway]
 *   How far a tip is carried at the peak of the tank's normal current, in tank units.
 * @param {number} [options.curl]
 *   Lasting bend of each tentacle, each in its own direction: the offset of
 *   its tip, in tank units.
 * @param {number} [options.glow]      strength of the fluorescence, strongest at the tips
 * @param {number[]} [options.stations]
 *   Heights (0 at the root, below 1) of the rings along each tentacle, in
 *   rising order. Put them where the profile turns.
 * @param {number} [options.sides]     sides around each tentacle
 * @param {boolean} [options.castShadow]
 * @returns {THREE.InstancedMesh} with `userData.uniforms`: `uBaseColor`,
 *   `uTipColor`, `uTipSpan`, `uSway`, `uCurl`, `uGlow` and `uExtend` (1 at
 *   full length; lower it to draw the tentacles in).
 */
export function createTentacles(list, profile, options = {}) {
  const {
    baseColor = 0x5a6b3a,
    tipColor = 0xf2ffb0,
    tipStart = 0.8,
    tipEnd = Math.min(tipStart + 0.12, 1),
    sway = 0.05,
    curl = 0,
    glow = 0.3,
    stations = DEFAULT_STATIONS,
    sides = 6,
    castShadow = false,
  } = options;

  const uniforms = {
    uBaseColor: { value: new THREE.Color(baseColor) },
    uTipColor: { value: new THREE.Color(tipColor) },
    uTipSpan: { value: new THREE.Vector2(tipStart, tipEnd) },
    uSway: { value: sway },
    uCurl: { value: curl },
    uGlow: { value: glow },
    uExtend: { value: 1 },
  };

  const material = submerge(new THREE.MeshStandardMaterial({ roughness: 0.42 }), {
    key: 'garden-tentacles',
    uniforms,
    vertexHead: VERTEX_HEAD,
    vertex: VERTEX,
    keepInsideTank: true,
    fragmentHead: FRAGMENT_HEAD,
    albedo: ALBEDO,
    emissive: EMISSIVE,
  });

  const mesh = new THREE.InstancedMesh(
    createTubeGeometry(profile, stations, sides),
    material,
    list.length,
  );
  const matrix = new THREE.Matrix4();
  const orientation = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  list.forEach(({ position, normal, length, radius }, index) => {
    orientation.setFromUnitVectors(UP, normal);
    scale.set(radius, length, radius);
    mesh.setMatrixAt(index, matrix.compose(position, orientation, scale));
  });

  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  mesh.userData.uniforms = uniforms;
  return mesh;
}
