/**
 * Builds a fish as one mesh: a lofted body and its fins, each fin a fan of
 * rays that the vertex shader can fold, ripple and row.
 *
 * Mesh space, in body lengths: +Z toward the snout (s = 0 is z = +0.5),
 * +Y up, +X the fish's left.
 *
 * Extra vertex attributes:
 * - `aBase` the point a fin vertex hinges on (the root of its ray)
 * - `aFin`  x: distance from that root, y: position along the fin (0..1),
 *           z: which fin (see FIN), w: +1 or -1 (up/down for the fins on the
 *           midline, left/right for the paired fins)
 */

import * as THREE from 'three';
import { TAU } from '../../util/math.js';
import { createBody, finColumns, pointOnColumn } from './anatomy.js';
import { PECTORAL_PATCH, textureU, textureV } from './sideView.js';

/** Fin codes, shared with the vertex shader. */
export const FIN = Object.freeze({
  body: 0,
  dorsalSpiny: 1,
  dorsalSoft: 2,
  anal: 3,
  tail: 4,
  pelvic: 5,
  pectoral: 6,
});

const BODY_RINGS = 56;
const BODY_SIDES = 22;
const FIN_ROWS = 5;

/** How far the paired fins stand off the body at rest, in radians. */
const PELVIC_SPLAY = 0.5;
const PECTORAL_REST = 0.32;

const zOf = (s) => 0.5 - s;

function createBuffers() {
  const buffers = { position: [], uv: [], base: [], fin: [], index: [] };
  buffers.add = (x, y, z, u, v, base, fin) => {
    buffers.position.push(x, y, z);
    buffers.uv.push(u, v);
    buffers.base.push(...base);
    buffers.fin.push(...fin);
    return buffers.position.length / 3 - 1;
  };
  return buffers;
}

function addBody(buffers, body) {
  const noFin = [0, 0, FIN.body, 0];
  const origin = [0, 0, 0];
  const firstRing = buffers.position.length / 3;

  for (let i = 0; i <= BODY_RINGS; i++) {
    // Rings crowd toward the head, where the outline curves most.
    const s = (i / BODY_RINGS) ** 1.6 * 0.9995 + 0.0005;
    const middle = body.middle(s);
    const halfDepth = body.halfDepth(s);
    const halfWidth = body.halfWidth(s);

    for (let j = 0; j < BODY_SIDES; j++) {
      const around = (j / BODY_SIDES) * TAU; // 0 on the back, half a turn on the belly
      const lift = Math.cos(around);
      const out = Math.sin(around);
      // Slightly boxier than an ellipse, and fuller above the midline.
      const x = Math.sign(out) * Math.abs(out) ** 0.85 * halfWidth * (1 + 0.1 * lift);
      const y = middle + halfDepth * lift;
      buffers.add(x, y, zOf(s), textureU(s), textureV(y), origin, noFin);
    }
  }

  for (let i = 0; i < BODY_RINGS; i++) {
    for (let j = 0; j < BODY_SIDES; j++) {
      const a = firstRing + i * BODY_SIDES + j;
      const b = firstRing + i * BODY_SIDES + ((j + 1) % BODY_SIDES);
      buffers.index.push(a, a + BODY_SIDES, b, b, a + BODY_SIDES, b + BODY_SIDES);
    }
  }

  // Close the snout and the tail stump.
  const snoutY = body.middle(0);
  const snout = buffers.add(0, snoutY, zOf(0), textureU(0), textureV(snoutY), origin, noFin);
  const tailY = body.middle(1);
  const stump = buffers.add(0, tailY, zOf(1.002), textureU(1.002), textureV(tailY), origin, noFin);
  const lastRing = firstRing + BODY_RINGS * BODY_SIDES;
  for (let j = 0; j < BODY_SIDES; j++) {
    const next = (j + 1) % BODY_SIDES;
    buffers.index.push(snout, firstRing + next, firstRing + j);
    buffers.index.push(stump, lastRing + j, lastRing + next);
  }
}

/**
 * Adds one fin. `place` turns a side-view root and a side-view offset from
 * that root into mesh space and texture space.
 */
function addFin(buffers, columns, kind, sign, place) {
  const first = buffers.position.length / 3;

  for (const column of columns) {
    const rootPoint = pointOnColumn(column, 0);
    const base = place.base(rootPoint);
    for (let row = 0; row <= FIN_ROWS; row++) {
      const t = row / FIN_ROWS;
      const reach = column.length * t;
      const offset = [column.direction[0] * reach, column.direction[1] * reach];
      const [x, y, z] = place.vertex(base, offset);
      const [u, v] = place.texture(rootPoint, offset);
      buffers.add(x, y, z, u, v, base, [reach, column.along, kind, sign]);
    }
  }

  const perColumn = FIN_ROWS + 1;
  for (let c = 0; c < columns.length - 1; c++) {
    for (let row = 0; row < FIN_ROWS; row++) {
      const a = first + c * perColumn + row;
      const b = a + perColumn;
      buffers.index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
}

/** A fin on the midline: it lies in the plane of the side view. */
const onMidline = {
  base: ([s, y]) => [0, y, zOf(s)],
  vertex: (base, [ds, dy]) => [0, base[1] + dy, base[2] - ds],
  texture: ([s, y], [ds, dy]) => [textureU(s + ds), textureV(y + dy)],
};

/** A pelvic fin: under the belly, splayed outward. */
const underBelly = (body, side) => ({
  base: ([s, y]) => [side * body.halfWidth(s) * 0.42, y, zOf(s)],
  vertex: (base, [ds, dy]) => [
    base[0] - side * dy * Math.sin(PELVIC_SPLAY),
    base[1] + dy * Math.cos(PELVIC_SPLAY),
    base[2] - ds,
  ],
  texture: ([s, y], [ds, dy]) => [textureU(s + ds), textureV(y + dy)],
});

/** A pectoral fin: hinged on the flank, held a little away from it. */
const onFlank = (body, side, hinge) => ({
  base: ([s, y]) => {
    const height = (y - body.middle(s)) / body.halfDepth(s);
    const surface = body.halfWidth(s) * Math.sqrt(Math.max(0, 1 - height * height));
    return [side * surface * 0.96, y, zOf(s)];
  },
  vertex: (base, [ds, dy]) => [
    base[0] + side * ds * Math.sin(PECTORAL_REST),
    base[1] + dy,
    base[2] - ds * Math.cos(PECTORAL_REST),
  ],
  texture: ([, y], [ds, dy]) => [
    textureU(PECTORAL_PATCH[0] + ds),
    textureV(PECTORAL_PATCH[1] + (y - hinge[1]) + dy),
  ],
});

export function buildFishGeometry(anatomy) {
  const body = createBody(anatomy.profile, anatomy.snout);
  const buffers = createBuffers();
  addBody(buffers, body);

  const { fins } = anatomy;
  const columnsOf = (fin) => finColumns(fin, body);

  if (fins.dorsalSpiny) addFin(buffers, columnsOf(fins.dorsalSpiny), FIN.dorsalSpiny, 1, onMidline);
  if (fins.dorsalSoft) addFin(buffers, columnsOf(fins.dorsalSoft), FIN.dorsalSoft, 1, onMidline);
  addFin(buffers, columnsOf(fins.anal), FIN.anal, -1, onMidline);
  addFin(buffers, columnsOf(fins.tail), FIN.tail, 1, onMidline);
  for (const side of [1, -1]) {
    addFin(buffers, columnsOf(fins.pelvic), FIN.pelvic, side, underBelly(body, side));
    addFin(
      buffers,
      columnsOf(fins.pectoral),
      FIN.pectoral,
      side,
      onFlank(body, side, fins.pectoral.root),
    );
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(buffers.position, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(buffers.uv, 2));
  geometry.setAttribute('aBase', new THREE.Float32BufferAttribute(buffers.base, 3));
  geometry.setAttribute('aFin', new THREE.Float32BufferAttribute(buffers.fin, 4));
  geometry.setIndex(buffers.index);
  geometry.computeVertexNormals();
  return geometry;
}
