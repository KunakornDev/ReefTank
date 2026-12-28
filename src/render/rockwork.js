/** Live rock and the sand bed, meshed from the terrain's distance field. */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { noise } from '../util/noise.js';
import { rockDistance, sandHeight } from '../sim/terrain.js';
import { finish } from './finishes.js';
import { readRock } from './rockAsset.js';
import { completeShape, createSurface, defineSurface, paintEvenly } from './surfaces.js';

/**
 * Paints each vertex: bare tan rock, patches of purple and pink coralline
 * algae, an olive film, and darker crevices. `baked` is the ambient occlusion
 * that Blender worked out, one byte a vertex.
 */
function paintRock(geometry, baked) {
  const position = geometry.attributes.position;
  const normal = geometry.attributes.normal;
  const colors = new Float32Array(position.count * 3);

  const bare = new THREE.Color(0xa8947a);
  const olive = new THREE.Color(0x6d6b3c);
  const purple = new THREE.Color(0x8a3f72);
  const pink = new THREE.Color(0xc27a96);
  const crevice = new THREE.Color(0x3b3028);
  const rust = new THREE.Color(0x9a4a2c);
  const green = new THREE.Color(0x5d7a38);
  const lime = new THREE.Color(0xd8c9b0);
  const color = new THREE.Color();

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const patch = noise(x * 2.3, y * 2.3, z * 2.3 + 20);
    const fine = noise(x * 6 + 4, y * 6, z * 6);
    const film = noise(x * 1.2 + 30, y * 1.2, z * 1.2);

    color.copy(bare).lerp(olive, Math.max(0, film - 0.55) * 1.1);
    // Coralline algae grows as crusts with ragged edges, not as a soft wash.
    const ragged = patch + (noise(x * 9, y * 9 + 5, z * 9) - 0.5) * 0.22;
    const coralline = Math.min(1, Math.max(0, (ragged - 0.52) * 11));
    color.lerp(fine > 0.56 ? pink : purple, coralline * 0.78);
    // Freckles of other growth: rust sponges, green film, pale lime.
    const freckle = noise(x * 13 + 2, y * 13, z * 13 + 8);
    if (freckle > 0.66) {
      const kind = noise(x * 3.1 + 50, y * 3.1, z * 3.1);
      const tone = kind > 0.58 ? rust : kind < 0.42 ? green : lime;
      color.lerp(tone, Math.min(1, (freckle - 0.66) * 7) * 0.65);
    }

    // Ambient occlusion: how much open water lies just off the surface.
    const open = rockDistance(
      x + normal.getX(i) * 0.35,
      y + normal.getY(i) * 0.35,
      z + normal.getZ(i) * 0.35,
    );
    const occlusion = Math.min(1, Math.max(0.12, (open + 0.02) / 0.3));
    color.lerp(crevice, (1 - occlusion) * 0.55).multiplyScalar(0.75 + fine * 0.5);
    // The pores and cracks: far smaller than the distance field can know of.
    color.lerp(crevice, Math.min(0.85, (1 - baked[i] / 255) * 1.15));
    color.toArray(colors, i * 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

const ROCK = defineSurface({
  noises: { coarse: 14, medium: 31, fine: 83, pitted: 22, bumps: 8, smallBumps: 19 },
  glsl: /* glsl */ `
    float rockGrain = coarse * 0.4 + medium * 0.35 + fine * 0.25;
    float rockPores = smoothstep(0.2, 0.45, pitted);
    diffuseColor.rgb *= (0.5 + rockGrain * 1.1) * (0.62 + 0.38 * rockPores);

    // Relief is kept coarser than the colour: fine bumps turn to speckle at a distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float rockRelief = bumps * 0.7 + smallBumps * 0.3 * closeUp;
    relief = rockRelief * 0.07 + rockPores * 0.015 * closeUp;
  `,
});

const SAND = defineSurface({
  noises: { grains: 46, fine: 130, patches: 5, ripples: 7, dark: [170, 3], pale: [135, 11] },
  glsl: /* glsl */ `
    // Detail finer than a pixel would only flicker, so it fades out with distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float sandGrain = grains * 0.4 + mix(0.5, fine, closeUp) * 0.6;
    diffuseColor.rgb *= 0.68 + sandGrain * 0.42 + patches * 0.12;

    // Coral sand is not all one colour: darker grains and pale shell grit lie scattered in it.
    float grit = smoothstep(4.0, 1.2, length(vViewPosition));
    float darkGrains = smoothstep(0.73, 0.77, dark) * grit;
    float shellGrit = smoothstep(0.76, 0.8, pale) * grit;
    diffuseColor.rgb *= 1.0 - 0.26 * darkGrains;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.94, 0.88), shellGrit * 0.35);

    relief = ripples * 0.02;
  `,
});

/** Rock and sand have pigments, but none that glow. */
const LIFELESS = { fluorescence: 0 };

function createRock(data) {
  const { geometry, occlusion } = readRock(data);
  paintRock(geometry, occlusion);
  completeShape(geometry);

  const rock = new THREE.Mesh(geometry, createSurface(ROCK, { roughness: 0.95, ...LIFELESS }));
  rock.castShadow = true;
  rock.receiveShadow = true;
  return rock;
}

function createSand() {
  const width = TANK.halfWidth * 2 - 0.04;
  const depth = TANK.halfDepth * 2 - 0.04;
  const geometry = new THREE.PlaneGeometry(width, depth, 70, 60).rotateX(-Math.PI / 2);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    position.setY(i, sandHeight(position.getX(i), position.getZ(i)));
  }
  geometry.computeVertexNormals();
  paintEvenly(geometry, 0xe6dccb);
  completeShape(geometry);

  const surface = new THREE.Mesh(geometry, createSurface(SAND, { roughness: 1, ...LIFELESS }));
  surface.receiveShadow = true;

  // The bed seen edge-on through the glass.
  const bed = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.3, depth),
    finish({ color: 0xbdb09a, roughness: 1 }),
  );
  bed.position.y = 0.1;

  return [surface, bed];
}

/** @param {ArrayBuffer} rock  the contents of assets/rock.bin */
export function createRockwork(scene, rock) {
  scene.add(createRock(rock), ...createSand());
}
