/**
 * Reads assets/rock.bin, the rock as Blender left it (tools/rock/):
 *
 *   uint32   number of vertices, number of indices
 *   int16    positions, in 1/8000 of a tank unit
 *   uint8    ambient occlusion, one a vertex (padded to an even length)
 *   uint16   indices
 */

import * as THREE from 'three';

export const ROCK_SCALE = 8000;

export function readRock(data) {
  const [vertices, count] = new Uint32Array(data, 0, 2);
  let offset = 8;
  const fixed = new Int16Array(data, offset, vertices * 3);
  offset += fixed.byteLength;
  const occlusion = new Uint8Array(data, offset, vertices);
  offset += vertices + (vertices % 2);
  const indices = new Uint16Array(data.slice(offset, offset + count * 2));

  const positions = Float32Array.from(fixed, (value) => value / ROCK_SCALE);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  return { geometry, occlusion };
}
