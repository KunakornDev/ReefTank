/** Live rock and the sand bed, meshed from the terrain's distance field. */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { noise } from '../util/noise.js';
import { ROCK_GRID, rockDistance, sandHeight } from '../sim/terrain.js';
import { submerge } from './water.js';

/** The twelve edges of a grid cell, as pairs of corner offsets. */
const CELL_EDGES = [
  [0, 0, 0, 1, 0, 0],
  [0, 1, 0, 1, 1, 0],
  [0, 0, 1, 1, 0, 1],
  [0, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 0],
  [1, 0, 0, 1, 1, 0],
  [0, 0, 1, 0, 1, 1],
  [1, 0, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 1],
  [1, 0, 0, 1, 0, 1],
  [0, 1, 0, 0, 1, 1],
  [1, 1, 0, 1, 1, 1],
];

/**
 * Surface nets: one vertex in every cell the surface passes through, placed
 * at the average of the edge crossings, then one quad per crossed grid edge.
 */
function buildRockGeometry() {
  const { cell, nx, ny, nz, origin, values, index } = ROCK_GRID;
  const positions = [];
  const indices = [];
  const vertexOfCell = new Int32Array(values.length).fill(-1);
  const inside = (i, j, k) => values[index(i, j, k)] < 0;

  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let crossings = 0;
        for (const [ax, ay, az, bx, by, bz] of CELL_EDGES) {
          const a = values[index(i + ax, j + ay, k + az)];
          const b = values[index(i + bx, j + by, k + bz)];
          if (a < 0 === b < 0) continue;
          const t = a / (a - b);
          sumX += ax + (bx - ax) * t;
          sumY += ay + (by - ay) * t;
          sumZ += az + (bz - az) * t;
          crossings++;
        }
        if (crossings === 0) continue;
        vertexOfCell[index(i, j, k)] = positions.length / 3;
        positions.push(
          origin.x + (i + sumX / crossings) * cell,
          origin.y + (j + sumY / crossings) * cell,
          origin.z + (k + sumZ / crossings) * cell,
        );
      }
    }
  }

  const addQuad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) indices.push(a, c, b, a, d, c);
    else indices.push(a, b, c, a, c, d);
  };
  const vertex = (i, j, k) => vertexOfCell[index(i, j, k)];

  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) {
        const solid = inside(i, j, k);
        if (solid !== inside(i + 1, j, k)) {
          addQuad(
            vertex(i, j - 1, k - 1),
            vertex(i, j, k - 1),
            vertex(i, j, k),
            vertex(i, j - 1, k),
            !solid,
          );
        }
        if (solid !== inside(i, j + 1, k)) {
          addQuad(
            vertex(i - 1, j, k - 1),
            vertex(i - 1, j, k),
            vertex(i, j, k),
            vertex(i, j, k - 1),
            !solid,
          );
        }
        if (solid !== inside(i, j, k + 1)) {
          addQuad(
            vertex(i - 1, j - 1, k),
            vertex(i, j - 1, k),
            vertex(i, j, k),
            vertex(i - 1, j, k),
            !solid,
          );
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Paints each vertex: bare tan rock, patches of purple and pink coralline
 * algae, an olive film, and darker crevices.
 */
function paintRock(geometry) {
  const position = geometry.attributes.position;
  const normal = geometry.attributes.normal;
  const colors = new Float32Array(position.count * 3);

  const bare = new THREE.Color(0xa8947a);
  const olive = new THREE.Color(0x6d6b3c);
  const purple = new THREE.Color(0x8a3f72);
  const pink = new THREE.Color(0xc27a96);
  const crevice = new THREE.Color(0x3b3028);
  const color = new THREE.Color();

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const patch = noise(x * 2.3, y * 2.3, z * 2.3 + 20);
    const fine = noise(x * 6 + 4, y * 6, z * 6);
    const film = noise(x * 1.2 + 30, y * 1.2, z * 1.2);

    color.copy(bare).lerp(olive, Math.max(0, film - 0.55) * 1.1);
    const coralline = Math.min(1, Math.max(0, (patch - 0.5) * 4));
    color.lerp(fine > 0.58 ? pink : purple, coralline * 0.82);

    // Ambient occlusion: how much open water lies just off the surface.
    const open = rockDistance(
      x + normal.getX(i) * 0.35,
      y + normal.getY(i) * 0.35,
      z + normal.getZ(i) * 0.35,
    );
    const occlusion = Math.min(1, Math.max(0.12, (open + 0.02) / 0.3));
    color.lerp(crevice, (1 - occlusion) * 0.8).multiplyScalar(0.75 + fine * 0.5);
    color.toArray(colors, i * 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function createRock() {
  const geometry = buildRockGeometry();
  paintRock(geometry);

  const material = submerge(
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
    {
      key: 'rock',
      albedo: /* glsl */ `
      float rockGrain = valueNoise(vWorld * 14.0) * 0.4
        + valueNoise(vWorld * 31.0) * 0.35
        + valueNoise(vWorld * 83.0) * 0.25;
      float rockPores = smoothstep(0.2, 0.45, valueNoise(vWorld * 22.0));
      diffuseColor.rgb *= (0.5 + rockGrain * 1.1) * (0.62 + 0.38 * rockPores);
    `,
      // Relief is kept coarser than the colour: fine bumps turn to speckle at a distance.
      normal: /* glsl */ `
      float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
      float rockRelief = valueNoise(vWorld * 8.0) * 0.7 + valueNoise(vWorld * 19.0) * 0.3 * closeUp;
      normal = bumpNormal(normal, -vViewPosition, rockRelief * 0.07 + rockPores * 0.015 * closeUp);
    `,
    },
  );

  const rock = new THREE.Mesh(geometry, material);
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

  const material = submerge(new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: 1 }), {
    key: 'sand',
    albedo: /* glsl */ `
      // Detail finer than a pixel would only flicker, so it fades out with distance.
      float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
      float fineGrain = mix(0.5, valueNoise(vWorld * 130.0), closeUp);
      float sandGrain = valueNoise(vWorld * 46.0) * 0.4 + fineGrain * 0.6;
      float sandPatch = valueNoise(vWorld * 5.0);
      diffuseColor.rgb *= 0.68 + sandGrain * 0.42 + sandPatch * 0.12;

      // Coral sand is not all one colour: darker grains and pale shell grit lie scattered in it.
      float grit = smoothstep(4.0, 1.2, length(vViewPosition));
      float darkGrains = smoothstep(0.73, 0.77, valueNoise(vWorld * 170.0 + 3.0)) * grit;
      float shellGrit = smoothstep(0.76, 0.8, valueNoise(vWorld * 135.0 + 11.0)) * grit;
      diffuseColor.rgb *= 1.0 - 0.26 * darkGrains;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.94, 0.88), shellGrit * 0.35);
    `,
    normal: /* glsl */ `
      normal = bumpNormal(normal, -vViewPosition, valueNoise(vWorld * 7.0) * 0.02);
    `,
  });

  const surface = new THREE.Mesh(geometry, material);
  surface.receiveShadow = true;

  // The bed seen edge-on through the glass.
  const bed = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.3, depth),
    new THREE.MeshStandardMaterial({ color: 0xbdb09a, roughness: 1 }),
  );
  bed.position.y = 0.1;

  return [surface, bed];
}

export function createRockwork(scene) {
  scene.add(createRock(), ...createSand());
}
