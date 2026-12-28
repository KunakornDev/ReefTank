/** The plain rock, meshed from the terrain's distance field: what Blender starts from. */

import * as THREE from 'three';
import { ROCK_GRID } from '../../src/sim/terrain.js';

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
export function buildRockGeometry() {
  const { cell, nx, ny, nz, origin, index } = ROCK_GRID;
  // Open water all round the grid, so that the mesh closes under the sand:
  // Blender's remesher makes a hollow shell of an open one.
  const values = Float32Array.from(ROCK_GRID.values);
  const outer = (n, size) => n <= 1 || n >= size - 2;
  for (let k = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        if (outer(i, nx) || outer(j, ny) || outer(k, nz)) values[index(i, j, k)] = 1;
      }
    }
  }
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
