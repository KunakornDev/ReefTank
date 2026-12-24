/**
 * The bubble-tip anemone, Entacmaea quadricolor: a short column rooted in the
 * rock, an oral disc, and a few hundred tentacles, each swollen into a bulb
 * just below its tip.
 *
 * A healthy anemone in a gentle current barely moves: the tentacles lean a
 * few millimetres with the flow, all together, and part where the clownfish
 * push through them.
 */

import * as THREE from 'three';
import { ANEMONE_SITE } from '../sim/terrain.js';
import { TAU, damp, smoothstep } from '../util/math.js';
import { createSceneryRandom } from '../util/random.js';
import { createSurface, defineSurface, paintEvenly } from './surfaces.js';
import { submerge } from './water.js';

const DISC_RADIUS = 0.46;
const TENTACLE_COUNT = 270;
/** The crown of tentacles as a dome: how far it reaches from the mouth, and how high. */
const CROWN = { radius: 0.9, height: 0.42 };
const GOLDEN_ANGLE = 2.39996;

const COLORS = {
  column: 0xa8645a,
  stalk: 0xa3564f,
  bulb: 0xee5f7d,
  tip: 0xffc6cf,
};

/**
 * One tentacle as a plain tube, root at the origin, tip at y = 1. Its rings
 * crowd toward the tip, where the bulb needs them. The shader shapes it.
 */
function createTentacleGeometry() {
  const geometry = new THREE.CylinderGeometry(1, 1, 1, 9, 16, true);
  geometry.translate(0, 0.5, 0);
  const points = geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    points.setY(i, 1 - (1 - points.getY(i)) ** 1.8);
  }
  return geometry;
}

const TENTACLE_VERTEX_HEAD = /* glsl */ `
  attribute float aPhase;   // each tentacle's own rhythm
  attribute float aBulb;    // how swollen its tip is, 0..1
  uniform float uOpen;      // 0.8 drawn in .. 1.05 wide open
  uniform vec4 uGuestA;     // a clownfish: position and the radius it clears
  uniform vec4 uGuestB;
  varying float vAlong;
  varying float vBulb;

  vec3 pushedAside(vec3 point, vec4 guest) {
    vec3 away = point - guest.xyz;
    float distance = length(away);
    return away / max(distance, 0.05) * smoothstep(guest.w, 0.0, distance) * guest.w * 0.8;
  }
`;

const TENTACLE_VERTEX = /* glsl */ `
  float along = position.y;
  vAlong = along;
  vBulb = aBulb;

  // Shape: a tapering stalk, a bulb below the tip, then a small rounded nub.
  float stalk = 1.0 - 0.3 * along;
  float bulb = aBulb * 1.2 * exp(-pow((along - 0.83) / 0.1, 2.0));
  float nub = mix(1.0, 0.55, smoothstep(0.9, 0.95, along))
    * sqrt(max(0.0, 1.0 - pow(max(along - 0.95, 0.0) / 0.05, 2.0)));
  transformed.xz *= (stalk + bulb) * nub;
  transformed.y *= mix(0.8, 1.0, smoothstep(0.78, 1.0, uOpen));

  // Lean, in world space: the shared current, a trace of its own wobble,
  // a slight droop, and room made for the clownfish.
  mat3 frame = mat3(modelMatrix) * mat3(instanceMatrix);
  vec3 root = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 here = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
  vec3 lean = current(root, uTime) * 0.16;
  lean += vec3(sin(uTime * 0.9 + aPhase), 0.0, cos(uTime * 0.7 + aPhase * 1.7)) * 0.012;
  lean.y -= 0.03;
  lean += pushedAside(here, uGuestA) + pushedAside(here, uGuestB);
  vec3 stretch = vec3(dot(frame[0], frame[0]), dot(frame[1], frame[1]), dot(frame[2], frame[2]));
  transformed += ((lean * along * along) * frame) / stretch;
`;

const TENTACLE_ALBEDO = /* glsl */ `
  vec3 flesh = mix(uStalk, uBulbColor, smoothstep(0.4, 0.8, vAlong));
  flesh = mix(flesh, uTipColor, smoothstep(0.91, 0.98, vAlong));
  // The pale band that rings a bubble tip.
  flesh = mix(flesh, vec3(1.0, 0.93, 0.9), smoothstep(0.035, 0.0, abs(vAlong - 0.83)) * 0.45 * vBulb);
  flesh *= 0.82 + 0.36 * valueNoise(vWorld * 38.0);
  diffuseColor.rgb = flesh;
`;

/** Soft tissue glows a little where light passes through it, most at the edges. */
const FLESH_GLOW = /* glsl */ `
  float edge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
  totalEmissiveRadiance += diffuseColor.rgb * (0.1 + 0.16 * vAlong + 0.22 * edge) * uLight;
`;

function createTentacles(uniforms) {
  const random = createSceneryRandom(7);
  const mesh = new THREE.InstancedMesh(
    createTentacleGeometry(),
    submerge(new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.25 }), {
      key: 'anemone-tentacle',
      uniforms,
      keepInsideTank: true,
      vertexHead: TENTACLE_VERTEX_HEAD,
      vertex: TENTACLE_VERTEX,
      fragmentHead: /* glsl */ `
        uniform vec3 uStalk, uBulbColor, uTipColor;
        varying float vAlong;
        varying float vBulb;
      `,
      albedo: TENTACLE_ALBEDO,
      emissive: FLESH_GLOW,
    }),
    TENTACLE_COUNT,
  );

  const phases = new Float32Array(TENTACLE_COUNT);
  const bulbs = new Float32Array(TENTACLE_COUNT);
  const matrix = new THREE.Matrix4();
  const rotation = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  // A sunflower spiral over the disc, leaving the mouth bare. Tentacles near
  // the rim are longer and reach outward; those near the mouth stand up.
  for (let i = 0; i < TENTACLE_COUNT; i++) {
    const outward = Math.sqrt((i + 0.5) / TENTACLE_COUNT);
    const ring = DISC_RADIUS * (0.16 + 0.84 * outward);
    const angle = i * GOLDEN_ANGLE;
    position.set(Math.cos(angle) * ring, 0.03 - 0.07 * outward * outward, Math.sin(angle) * ring);
    direction
      .set(Math.cos(angle) * outward * 1.1, 1.05 - 0.6 * outward, Math.sin(angle) * outward * 1.1)
      .normalize();
    rotation.setFromUnitVectors(up, direction);
    const length = 0.36 + 0.22 * outward + random.range(0, 0.14);
    const radius = random.range(0.026, 0.034);
    scale.set(radius, length, radius);
    mesh.setMatrixAt(i, matrix.compose(position, rotation, scale));
    phases[i] = random.range(0, TAU);
    bulbs[i] = random.range(0.55, 1);
  }
  mesh.geometry.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
  mesh.geometry.setAttribute('aBulb', new THREE.InstancedBufferAttribute(bulbs, 1));
  mesh.frustumCulled = false; // the shader moves the tips
  return mesh;
}

/**
 * The crown's shadow is cast by one plain dome, not by the tentacles: on the
 * rock underneath nobody can tell them apart, and 270 tentacles are drawn
 * once a frame instead of twice.
 */
function createShadowCaster() {
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 5, 0, TAU, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }),
  );
  dome.scale.set(CROWN.radius, CROWN.height, CROWN.radius);
  dome.castShadow = true;
  return dome;
}

const DISC = defineSurface({
  noises: { mottle: 30 },
  glsl: /* glsl */ `
    // Fine pale lines radiate across the disc from the mouth.
    float rays = 0.5 + 0.5 * sin(atan(vPatch.y, vPatch.x) * 46.0);
    diffuseColor.rgb *= 0.85 + 0.3 * mottle;
    diffuseColor.rgb *= 1.0 + 0.15 * rays * vGlow;
    glow = 1.0;
  `,
});

/** The column and the oral disc with its mouth. */
function createBody() {
  const profile = [
    [0.2, -0.34],
    [0.2, -0.12],
    [0.27, -0.03],
    [DISC_RADIUS + 0.02, 0.0],
    [DISC_RADIUS, 0.035],
    [0.25, 0.045],
    [0.09, 0.03],
    [0.06, 0.05],
    [0.03, 0.045],
    [0, 0.025],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));

  const geometry = new THREE.LatheGeometry(profile, 40);
  paintEvenly(geometry, COLORS.column);
  // For the shader: where on the disc a point lies, seen from above, and whether it is on it.
  const { position, uv } = geometry.attributes;
  const onDisc = new Float32Array(position.count);
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i), position.getZ(i));
    onDisc[i] = smoothstep(-0.02, 0.02, position.getY(i));
  }
  geometry.setAttribute('glow', new THREE.BufferAttribute(onDisc, 1));

  const body = new THREE.Mesh(
    geometry,
    createSurface(DISC, { roughness: 0.5, fluorescence: 0.12 }),
  );
  body.castShadow = true;
  body.receiveShadow = true;
  return body;
}

export function createAnemone(scene) {
  const uniforms = {
    uOpen: { value: 1 },
    uGuestA: { value: new THREE.Vector4(0, -9, 0, 0.01) },
    uGuestB: { value: new THREE.Vector4(0, -9, 0, 0.01) },
    uStalk: { value: new THREE.Color(COLORS.stalk) },
    uBulbColor: { value: new THREE.Color(COLORS.bulb) },
    uTipColor: { value: new THREE.Color(COLORS.tip) },
  };

  const anemone = new THREE.Group();
  anemone.add(createBody(), createTentacles(uniforms), createShadowCaster());
  anemone.position.set(ANEMONE_SITE.x, ANEMONE_SITE.y + 0.1, ANEMONE_SITE.z);
  scene.add(anemone);

  const guests = [uniforms.uGuestA.value, uniforms.uGuestB.value];

  return {
    object: anemone,
    /** For tap-to-identify. */
    named: {
      sciName: 'Entacmaea quadricolor',
      position: new THREE.Vector3(ANEMONE_SITE.x, ANEMONE_SITE.y + 0.4, ANEMONE_SITE.z),
      radius: 0.85,
    },

    update(dt, life) {
      // It opens and draws in slowly, as a whole.
      const open = uniforms.uOpen;
      open.value += (life.anemone.openness - open.value) * damp(0.6, dt);
      anemone.scale.setScalar(0.9 + 0.1 * open.value);

      // Tentacles part round the clownfish.
      let slot = 0;
      for (const animal of life.animals) {
        if (animal.species !== 'clown' || slot >= guests.length) continue;
        const { x, y, z } = animal.view.position;
        guests[slot++].set(x, y, z, 0.12 + animal.length * 0.28);
      }
    },
  };
}
