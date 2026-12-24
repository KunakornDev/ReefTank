/**
 * Small tools for building coral meshes by hand: a growing list of vertices,
 * the triangles that join rows of them, and frames for tubes that bend.
 */

import * as THREE from 'three';

export const UP = Object.freeze(new THREE.Vector3(0, 1, 0));

/** The turn between successive seeds of a sunflower: it spreads points evenly over a disc. */
export const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/**
 * Vertices and triangles collected while a coral is built, turned into one
 * geometry at the end. Every vertex carries a colour, a `glow` (how strongly
 * that spot fluoresces, 0..1) and a `uv` pair whose meaning is up to the coral.
 */
export class MeshData {
  positions = [];
  colors = [];
  glows = [];
  uvs = [];
  indices = [];

  get vertexCount() {
    return this.positions.length / 3;
  }

  /** Adds one vertex and returns its index. */
  add(point, color, glow = 0, u = 0, v = 0) {
    this.positions.push(point.x, point.y, point.z);
    this.colors.push(color.r, color.g, color.b);
    this.glows.push(glow);
    this.uvs.push(u, v);
    return this.vertexCount - 1;
  }

  /** The finished geometry, with smooth normals worked out from the triangles. */
  toGeometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.setAttribute('glow', new THREE.Float32BufferAttribute(this.glows, 1));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    geometry.setIndex(this.indices);
    geometry.computeVertexNormals();
    return geometry;
  }
}

/**
 * Adds the triangles that join a grid of vertices stored row after row from
 * vertex `first`.
 *
 * - `wrap` joins the end of every row back to its start: the sheet becomes a tube.
 * - The front faces outward for a tube whose rows climb its axis while its
 *   columns turn from +x toward +z, and upward for a fan whose rows turn that
 *   way while its columns run outward. `flip` turns the faces over, for a dome
 *   or a disc built in rings from the middle outward.
 */
export function stitchGrid(indices, first, rows, columns, { wrap = false, flip = false } = {}) {
  const steps = wrap ? columns : columns - 1;
  for (let row = 0; row < rows - 1; row++) {
    for (let step = 0; step < steps; step++) {
      const a = first + row * columns + step;
      const b = first + row * columns + ((step + 1) % columns);
      const c = a + columns;
      const d = b + columns;
      if (flip) indices.push(a, b, c, b, d, c);
      else indices.push(a, c, b, b, c, d);
    }
  }
}

/**
 * Closes a ring of `sides` vertices (starting at vertex `first`) with a fan
 * of triangles meeting at vertex `apex`. The front faces outward at the tip
 * of a tube, and upward in the middle of a disc or on top of a dome.
 */
export function stitchFan(indices, first, sides, apex) {
  for (let side = 0; side < sides; side++) {
    const a = first + side;
    const b = first + ((side + 1) % sides);
    indices.push(a, apex, b);
  }
}

/**
 * Fills `side` and `other` with two unit vectors square to `axis` and to each
 * other. Given the `side` of the ring before, the new frame turns as little
 * as it can, so a tube does not twist as it bends.
 */
export function carryFrame(axis, previousSide, side, other) {
  if (previousSide) side.copy(previousSide);
  else side.set(axis.y, -axis.x, 0.013);
  side.addScaledVector(axis, -side.dot(axis)).normalize();
  other.crossVectors(side, axis);
}

/** The point at `angle` on a ring: its centre plus `radius` along the ring's own frame. */
export function pointOnRing(ring, angle, radius, out) {
  return out
    .copy(ring.centre)
    .addScaledVector(ring.side, Math.cos(angle) * radius)
    .addScaledVector(ring.other, Math.sin(angle) * radius);
}
