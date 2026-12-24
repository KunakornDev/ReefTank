/**
 * Reading a fish's anatomy.
 *
 * A species is described in its side view, in body lengths: `s` runs from the
 * tip of the snout (0) to the base of the tail fin (1), `y` is height above
 * the body axis. This module turns those tables into smooth curves and into
 * the rays of each fin.
 */

import { clamp } from '../../util/math.js';

/** Catmull-Rom through four values. */
function spline(a, b, c, d, t) {
  return (
    0.5 *
    (2 * b +
      (c - a) * t +
      (2 * a - 5 * b + 4 * c - d) * t * t +
      (3 * b - a - 3 * c + d) * t * t * t)
  );
}

/** Value of `column` at `at`, through table rows sorted by their first column. */
function sampleRows(rows, at, column) {
  let i = 0;
  while (i < rows.length - 2 && at > rows[i + 1][0]) i++;
  const before = rows[Math.max(i - 1, 0)];
  const from = rows[i];
  const to = rows[i + 1];
  const after = rows[Math.min(i + 2, rows.length - 1)];
  const t = clamp((at - from[0]) / (to[0] - from[0]), 0, 1);
  return spline(before[column], from[column], to[column], after[column], t);
}

/** Value of `column` at a fractional index into `keys`. */
function sampleKeys(keys, index, column) {
  const i = Math.min(Math.floor(index), keys.length - 2);
  const at = (j) => keys[clamp(j, 0, keys.length - 1)][column];
  return spline(at(i - 1), at(i), at(i + 1), at(i + 2), index - i);
}

/**
 * The body outline as functions of `s`.
 *
 * Profile rows are [s, top, bottom, halfWidth]. The first row is the size of
 * the face; over the first `snout` of the body it is rounded off like the end
 * of an egg, so the fish gets a blunt snout rather than a point.
 */
export function createBody(profile, snout) {
  const rounding = (s) => (s >= snout ? 1 : Math.sqrt(Math.max(0, 1 - (1 - s / snout) ** 2)));
  const middle = (s) => (sampleRows(profile, s, 1) + sampleRows(profile, s, 2)) / 2;
  const halfDepth = (s) =>
    Math.max(((sampleRows(profile, s, 1) - sampleRows(profile, s, 2)) / 2) * rounding(s), 0.002);
  return {
    middle,
    halfDepth,
    top: (s) => middle(s) + halfDepth(s),
    bottom: (s) => middle(s) - halfDepth(s),
    halfWidth: (s) => Math.max(sampleRows(profile, s, 3) * rounding(s), 0.002),
  };
}

/** How far a fin's root sits inside the body outline, so no gap can show. */
const ROOT_INSET = 0.012;

/** Side-view point where a ray is rooted. */
function rootPoint(fin, body, along) {
  switch (fin.root) {
    case 'back':
      return [along, body.top(along) - ROOT_INSET];
    case 'belly':
      return [along, body.bottom(along) + ROOT_INSET];
    case 'tail':
      return [0.985, body.middle(1) + along * body.halfDepth(1) * 0.92];
    default:
      // A paired fin hinged at a point on the flank: `along` offsets it vertically.
      return [fin.root[0], fin.root[1] + along];
  }
}

/**
 * The columns of a fin, root to tip: its rays and, between each pair of rays,
 * a slightly shorter column of membrane, which gives the edge its scallops.
 *
 * Fin keys are rows of [along, length, angle]. `angle` is the ray's direction
 * in the side view in degrees: 0 points at the tail, 90 straight up.
 */
export function finColumns(fin, body) {
  const rays = [];
  const lastKey = fin.keys.length - 1;
  for (let i = 0; i < fin.rays; i++) {
    const along = i / (fin.rays - 1);
    const index = along * lastKey;
    const angle = (sampleKeys(fin.keys, index, 2) * Math.PI) / 180;
    rays.push({
      along,
      isRay: true,
      base: rootPoint(fin, body, sampleKeys(fin.keys, index, 0)),
      direction: [Math.cos(angle), Math.sin(angle)],
      length: sampleKeys(fin.keys, index, 1),
    });
  }

  const columns = [rays[0]];
  const scallop = fin.scallop ?? 0.96;
  for (let i = 1; i < rays.length; i++) {
    const a = rays[i - 1];
    const b = rays[i];
    const dx = a.direction[0] + b.direction[0];
    const dy = a.direction[1] + b.direction[1];
    const norm = Math.hypot(dx, dy);
    columns.push(
      {
        along: (a.along + b.along) / 2,
        isRay: false,
        base: [(a.base[0] + b.base[0]) / 2, (a.base[1] + b.base[1]) / 2],
        direction: [dx / norm, dy / norm],
        length: ((a.length + b.length) / 2) * scallop,
      },
      b,
    );
  }
  return columns;
}

/** Side-view point at fraction `t` (0 root, 1 tip) of a fin column. */
export function pointOnColumn(column, t) {
  return [
    column.base[0] + column.direction[0] * column.length * t,
    column.base[1] + column.direction[1] * column.length * t,
  ];
}
