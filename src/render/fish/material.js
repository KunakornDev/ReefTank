/**
 * The fish material: skin textures on a physical surface, and a vertex
 * shader that bends the body into its swimming wave and works every fin.
 */

import * as THREE from 'three';
import { shadowless } from '../shaders.js';
import { submerge } from '../water.js';

const PAINTED_SKIN = {
  normalScale: new THREE.Vector2(0.8, 0.8),
  roughness: 0.5,
  clearcoat: 0.3,
  clearcoatRoughness: 0.35,
  side: THREE.DoubleSide,
};

/** The body comes first in the mesh, so the clear edges of the fins always have it behind them. */
const WET_SKIN = {
  color: 0xe2e2e2, // under this lamp full white would burn out
  roughness: 0.46,
  specularIntensity: 0.55,
  transparent: true,
  alphaTest: 0.04,
};

const VERTEX_HEAD = /* glsl */ `
  uniform float uBeat;        // phase of the tail beat
  uniform float uStroke;      // strength of the beat, 0 gliding .. 1 pushing
  uniform float uCurl;        // steady bend of the body into a turn, -1 .. 1
  uniform float uBreath;      // phase of the breathing rhythm
  uniform float uTailSpread;  // how far the tail fin is fanned open
  uniform float uFinWave;     // phase of the ripple that runs along the fins
  uniform vec4 uErect;        // spiny dorsal, soft dorsal, anal, pelvic: 0 folded .. 1 raised
  uniform vec4 uRow;          // pectoral fins: left, right, then the same angles a moment ago
  uniform vec3 uSwim;         // wave number, tail swing in body lengths, share of it at the head
  uniform vec2 uHead;         // station of the gill opening, height of the mouth

  attribute vec3 aBase;
  attribute vec4 aFin;

  varying float vFin;

  // Sideways swing of the body at station s: 0 at the snout, 1 at the base of
  // the tail fin, and beyond 1 out along the tail fin.
  float swing(float s) {
    float envelope = uSwim.z + (1.0 - uSwim.z) * s * s;
    return uSwim.y * uStroke * envelope * sin(uSwim.x * s - uBeat) + uCurl * s * s * 0.2;
  }

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`;

/** Leans the normals with the bend of the body, so the light follows it. */
const VERTEX_NORMAL = /* glsl */ `
  {
    float s = 0.5 - position.z;
    float slope = (swing(s + 0.01) - swing(s - 0.01)) / 0.02;
    objectNormal.z += slope * objectNormal.x;
  }
`;

const VERTEX = /* glsl */ `
  float kind = aFin.z;
  float reach = aFin.x;
  vFin = kind > 0.5 ? smoothstep(0.0, 0.06, reach) : 0.0;

  #ifdef SCULPTED
  if (kind < 0.5) {
    // Body: the mesh says how far each point goes with the gill cover and the lower jaw.
    float s = 0.5 - position.z;
    transformed.x += sign(position.x) * aFin.x * 0.0075 * (0.5 + 0.5 * sin(uBreath));
    float gape = aFin.y * (0.5 + 0.5 * sin(uBreath + 1.3));
    transformed.y -= 0.0060 * gape;
    transformed.z -= 0.0025 * gape;
  } else
  #endif
  if (kind < 0.5) {
    // Body: the gill covers pump and the jaw works with each breath.
    float s = 0.5 - position.z;
    float gills = smoothstep(uHead.x - 0.09, uHead.x - 0.01, s) * smoothstep(uHead.x + 0.03, uHead.x, s);
    transformed.x *= 1.0 + 0.09 * gills * (0.5 + 0.5 * sin(uBreath));
    float jaw = smoothstep(0.085, 0.0, s) * step(position.y, uHead.y);
    transformed.y -= 0.013 * jaw * (0.5 + 0.5 * sin(uBreath + 1.3));
  } else if (kind < 3.5) {
    // Dorsal and anal fins fold back against the body, and ripple when raised.
    #ifdef SCULPTED // one dorsal fin, spiny in front and soft behind
      float dorsal = mix(uErect.x, uErect.y, smoothstep(0.38, 0.62, aFin.y));
      float raised = kind < 1.5 ? dorsal : uErect.z;
    #else
      float raised = kind < 1.5 ? uErect.x : (kind < 2.5 ? uErect.y : uErect.z);
    #endif
    transformed.yz = aBase.yz + turned(transformed.yz - aBase.yz, -aFin.w * (1.0 - raised) * 0.95);
    transformed.x += reach * 0.16 * raised * sin(uFinWave - aFin.y * 9.0);
  } else if (kind < 4.5) {
    // Tail fin: fanned for a push, closed in the glide.
    float open = mix(1.0, uTailSpread, smoothstep(0.0, 0.1, reach));
    transformed.y = aBase.y + (transformed.y - aBase.y) * open;
  } else if (kind < 5.5) {
    // Pelvic fins tuck up against the belly.
    transformed.yz = aBase.yz + turned(transformed.yz - aBase.yz, (1.0 - uErect.w) * 0.75);
    transformed.x += sign(aBase.x) * reach * 0.25 * uErect.w;
  } else {
    // Pectoral fins row about a vertical hinge; their soft tips trail behind.
    float now = aFin.w > 0.0 ? uRow.x : uRow.y;
    float before = aFin.w > 0.0 ? uRow.z : uRow.w;
    float angle = mix(now, before, smoothstep(0.0, 0.18, reach));
    vec2 swept = turned(vec2(transformed.x - aBase.x, transformed.z - aBase.z), aFin.w * angle);
    transformed.x = aBase.x + swept.x;
    transformed.z = aBase.z + swept.y;
    transformed.y += reach * 0.1 * sin(uFinWave * 1.6 - aFin.y * 5.0);
  }

  transformed.x += swing(0.5 - transformed.z);
`;

/** Fins are thin: some light passes through them. */
const EMISSIVE = /* glsl */ `
  totalEmissiveRadiance += diffuseColor.rgb * (0.08 + 0.1 * vFin) * uLight;
`;

/**
 * The modelled fish. Water takes most of the shine off a fish, and its flesh
 * and fins let light through: what falls on the back wells up in the flanks,
 * and a fin with the lamp behind it glows.
 */
const LIVING_TISSUE = /* glsl */ `
  {
    vec3 pigment = diffuseColor.rgb;
    float facing = saturate(dot(normal, normalize(vViewPosition)));
    float rim = pow(1.0 - facing, 2.5);
    float fromAbove = 0.5 + 0.5 * vFacingUp;
    float inBody = 0.05 + 0.07 * fromAbove + 0.12 * rim;
    float inFin = 0.26;
    totalEmissiveRadiance += pigment * mix(inBody, inFin, vFin) * uLight;
  }
`;

/** A material for one fish. Textures are shared; the uniforms are its own. */
export function createFishMaterial(skin, anatomy) {
  const { swim, head } = anatomy;
  const uniforms = {
    uBeat: { value: 0 },
    uStroke: { value: 0.2 },
    uCurl: { value: 0 },
    uBreath: { value: 0 },
    uTailSpread: { value: 1 },
    uFinWave: { value: 0 },
    uErect: { value: new THREE.Vector4(1, 1, 1, 1) },
    uRow: { value: new THREE.Vector4(0.3, 0.3, 0.3, 0.3) },
    uSwim: { value: new THREE.Vector3(swim.waveNumber, swim.tailSwing, swim.headShare) },
    uHead: { value: new THREE.Vector2(head.gillStation, head.mouth[0][1]) },
  };

  const { isSculpted } = anatomy;
  const material = new THREE.MeshPhysicalMaterial({
    map: skin.map,
    normalMap: skin.normalMap,
    ...(isSculpted ? WET_SKIN : PAINTED_SKIN),
  });
  if (isSculpted) material.defines.SCULPTED = '';

  shadowless(
    submerge(material, {
      key: isSculpted ? 'fish-sculpted' : 'fish',
      uniforms,
      vertexHead: VERTEX_HEAD,
      vertexNormal: VERTEX_NORMAL,
      vertex: VERTEX,
      keepInsideTank: true, // a fin against glass or rock folds flat, it does not go through
      keepOutOfRock: true,
      fragmentHead: 'varying float vFin;',
      emissive: isSculpted ? LIVING_TISSUE : EMISSIVE,
    }),
  );
  return { material, uniforms };
}
