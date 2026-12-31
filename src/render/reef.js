/**
 * The reef: rock, sand, corals, algae and the anemone, as Blender modelled and
 * lit them (tools/scene/, tools/bake/).
 *
 * Nothing here is lit by the page. For every point the file says how it looks
 * under the lamp's hard ray alone, and how under all other light: what the
 * rest of the lamp gives, and what sand, rock and corals throw on each other.
 * The page adds the two up. The first dances with the ripples and goes out in
 * the shadow of a passing fish.
 */

import * as THREE from 'three';
import { ANEMONE_SITE } from '../sim/terrain.js';
import { damp } from '../util/math.js';
import { loadPicture, readAsset } from './assetFile.js';
import { SOLID } from './shaders.js';
import { SEEN_GLSL, WATER_GLSL, behindGlass, waterUniforms } from './water.js';

const VERTEX = /* glsl */ `
  #include <common>
  #include <shadowmap_pars_vertex>
  ${WATER_GLSL}
  ${SEEN_GLSL}

  uniform float uScale;
  uniform vec4 uAnemone;  // where its mouth is, and how wide open it stands
  uniform vec4 uGuestA;   // a clownfish: position and the radius it clears
  uniform vec4 uGuestB;
  attribute vec4 underKey;  // in w: how far a point gives way to the water, in half units
  attribute vec4 underRest; // in w: its own rhythm; from 0.5 on it belongs to the anemone
  attribute vec4 facing;    // the normal, and how fleshy the point is

  varying vec3 vWorld, vNormalInTank, vKey, vRest;
  varying vec2 vUv;
  varying float vPath, vFlesh, vSoft;

  vec3 pushedAside(vec3 point, vec4 guest) {
    vec3 away = point - guest.xyz;
    float distance = length(away);
    return away / max(distance, 0.05) * smoothstep(guest.w, 0.0, distance) * guest.w * 0.8;
  }

  void main() {
    vUv = uv;
    vKey = underKey.rgb;
    vRest = underRest.rgb;
    vNormalInTank = facing.xyz;
    vFlesh = max(facing.w, 0.0);
    vSoft = underKey.w * underKey.w * 0.5;

    vec3 place = position * uScale;
    if (underRest.w >= 0.5) {
      place = uAnemone.xyz + (place - uAnemone.xyz) * uAnemone.w;
      place += (pushedAside(place, uGuestA) + pushedAside(place, uGuestB)) * smoothstep(0.0, 0.16, vSoft);
    }
    if (vSoft > 0.0) {
      float rhythm = underRest.w * 60.0;
      vec3 lean = current(place, uTime);
      lean += vec3(sin(uTime * 0.9 + rhythm), 0.0, cos(uTime * 0.7 + rhythm * 1.7)) * 0.075;
      place = clamp(place + lean * vSoft, uTankMin + 0.03, uTankMax - 0.03);
    }

    vWorld = place;
    vec4 seen = seenInTank(place);
    vPath = seen.w;
    gl_Position = projectionMatrix * viewMatrix * vec4(seen.xyz, 1.0);

    vec4 worldPosition = vec4(place, 1.0);
    vec3 transformedNormal = (viewMatrix * vec4(facing.xyz, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`;

const FRAGMENT = /* glsl */ `
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  ${WATER_GLSL}

  uniform sampler2D uUnderKey, uUnderRest;
  uniform float uBrightest;
  varying vec3 vWorld, vNormalInTank, vKey, vRest;
  varying vec2 vUv;
  varying float vPath, vFlesh, vSoft;

  void main() {
    // Amounts of light are kept as their square roots.
    vec3 key = vKey * texture2D(uUnderKey, vUv).rgb;
    vec3 rest = vRest * texture2D(uUnderRest, vUv).rgb;
    key *= key * uBrightest;
    rest *= rest * uBrightest;

    // Nearer than the pictures are sharp, grain takes over.
    float pixel = length(fwidth(vWorld));
    float near = smoothstep(0.0045, 0.0015, pixel);
    if (near > 0.0) {
      float grain = valueNoise(vWorld * 95.0) * 0.6 + valueNoise(vWorld * 230.0) * 0.4;
      float amount = mix(1.0, 0.45 + 1.1 * grain, near * (1.0 - vFlesh) * 0.75);
      key *= amount;
      rest *= amount;
    }

    // Flesh is glassy: at its outline one looks through less of it, and light wells up there.
    float edge = pow(1.0 - abs(dot(normalize(vNormalInTank), normalize(cameraPosition - vWorld))), 2.0);
    rest += (key * 0.5 + rest) * vec3(1.0, 0.78, 0.74) * edge * vFlesh * 0.5;

    vec3 light = key * rippledLight(vWorld) * getShadowMask() + rest;
    gl_FragColor = vec4(seenThroughWater(light, vPath + uLevel - vWorld.y), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/**
 * Fetches all there is to the reef.
 *
 * @param {(name: string) => string} assetUrl  where a file of assets/ is
 */
export async function loadReef(assetUrl) {
  const [file, underKey, underRest] = await Promise.all([
    fetch(assetUrl('reef.bin')).then(readAsset),
    loadPicture(assetUrl('reef-key.webp')),
    loadPicture(assetUrl('reef-rest.webp')),
  ]);
  return { file, underKey, underRest };
}

/** The volume that tells the animals how much light gets to where they are. */
function createShade({ arrays, shade: [width, height, depth] }) {
  const texture = new THREE.Data3DTexture(arrays.shade, width, height, depth);
  texture.format = THREE.RGFormat;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

/**
 * @param {THREE.Scene} tank
 * @param {Awaited<ReturnType<typeof loadReef>>} loaded
 */
export function createReef(tank, { file, underKey, underRest }) {
  const { arrays, scale, brightest, parts } = file;
  waterUniforms.uShade.value = createShade(file);

  const mouth = new THREE.Vector3(ANEMONE_SITE.x, ANEMONE_SITE.y + 0.1, ANEMONE_SITE.z);
  const uniforms = {
    ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights),
    ...waterUniforms,
    uScale: { value: scale },
    uBrightest: { value: brightest },
    uUnderKey: { value: underKey },
    uUnderRest: { value: underRest },
    uAnemone: { value: new THREE.Vector4(...mouth, 1) },
    uGuestA: { value: new THREE.Vector4(0, -9, 0, 0.01) },
    uGuestB: { value: new THREE.Vector4(0, -9, 0, 0.01) },
  };
  const material = behindGlass(
    new THREE.ShaderMaterial({
      ...SOLID,
      lights: true, // for the shadows of the animals alone
      uniforms,
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
    }),
  );

  const attribute = (name, size) => new THREE.BufferAttribute(arrays[name], size, true);
  const attributes = {
    position: attribute('position', 3),
    facing: attribute('facing', 4),
    underKey: attribute('underKey', 4),
    underRest: attribute('underRest', 4),
    uv: attribute('uv', 2),
  };
  const index = new THREE.BufferAttribute(arrays.index, 1);

  // One mesh for every part of the tank, so that a mirror need not show those it cannot see.
  const meshes = parts.map(({ start, count, min, max, isFine }) => {
    const geometry = new THREE.BufferGeometry();
    for (const [name, value] of Object.entries(attributes)) geometry.setAttribute(name, value);
    geometry.setIndex(index);
    geometry.setDrawRange(start, count);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false; // it is not seen where it is
    mesh.receiveShadow = true;
    Object.assign(mesh.userData, {
      box: new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max)),
      isFine,
    });
    return mesh;
  });
  const reef = new THREE.Group();
  reef.add(...meshes);
  tank.add(reef);

  const guests = [uniforms.uGuestA.value, uniforms.uGuestB.value];
  let openness = 1;

  return {
    update(dt, life) {
      // The anemone opens and draws in slowly, as a whole.
      openness += (life.anemone.openness - openness) * damp(0.6, dt);
      uniforms.uAnemone.value.w = 0.9 + 0.1 * openness;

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
