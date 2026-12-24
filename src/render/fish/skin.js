/**
 * Skin: paints a species' colours and the fine relief of its surface
 * (scales, fin rays, gill covers), and wraps both as textures.
 */

import * as THREE from 'three';
import { createBody, finColumns, pointOnColumn } from './anatomy.js';
import {
  PECTORAL_PATCH,
  SIDE_VIEW,
  clipped,
  createCanvas,
  fillCurve,
  gradient,
  heightToNormalMap,
  pixelX,
  pixelY,
  pixels,
  strokeCurve,
  traceCurve,
  tracePolygon,
} from './sideView.js';

const OUTLINE_STEPS = 64;

/**
 * Everything a paint routine needs to know about the animal's shape, as
 * side-view points: the body outline and, for each fin, its outline, its
 * free edge and its rays.
 */
function describeShape(anatomy) {
  const body = createBody(anatomy.profile, anatomy.snout);
  const outline = [];
  for (let i = 0; i <= OUTLINE_STEPS; i++) {
    const s = i / OUTLINE_STEPS;
    outline.push([s, body.top(s)]);
  }
  for (let i = OUTLINE_STEPS; i >= 0; i--) {
    const s = i / OUTLINE_STEPS;
    outline.push([s, body.bottom(s)]);
  }

  const fins = {};
  for (const [name, fin] of Object.entries(anatomy.fins)) {
    const columns = finColumns(fin, body);
    // The pectoral fin is painted on its own patch of canvas.
    const shift =
      name === 'pectoral'
        ? [PECTORAL_PATCH[0] - fin.root[0], PECTORAL_PATCH[1] - fin.root[1]]
        : [0, 0];
    const at = (column, t) => {
      const [s, y] = pointOnColumn(column, t);
      return [s + shift[0], y + shift[1]];
    };
    const roots = columns.map((column) => at(column, -0.08));
    const edge = columns.map((column) => at(column, 1));
    fins[name] = {
      edge,
      outline: [...roots, ...edge.slice().reverse()],
      rays: columns
        .filter((column) => column.isRay)
        .map((column) => [at(column, 0), at(column, 1)]),
      /** Points part-way up every column: a line that follows the fin's shape. */
      band: (t) => columns.map((column) => at(column, t)),
    };
  }
  return { body, outline, fins };
}

/** Thin dark and light lines along every fin ray. */
function paintRays(ctx, shape, { shade, shine }) {
  for (const fin of Object.values(shape.fins)) {
    clipped(
      ctx,
      () => tracePolygon(ctx, fin.outline),
      () => {
        for (const [root, tip] of fin.rays) {
          strokeCurve(ctx, [root, tip], shade, 0.0045);
          strokeCurve(
            ctx,
            [
              [root[0] + 0.004, root[1]],
              [tip[0] + 0.004, tip[1]],
            ],
            shine,
            0.002,
          );
        }
      },
    );
  }
}

/** Calls `draw(s, y)` for every scale on the flank, in overlapping rows. */
function forEachScale(shape, anatomy, draw) {
  const { size, from } = anatomy.scales;
  const { body } = shape;
  let row = 0;
  for (let y = -0.4; y < 0.4; y += size * 0.86, row++) {
    for (let s = from + (row % 2) * size * 0.5; s < 1.0; s += size) {
      if (y < body.top(s) - size * 0.3 && y > body.bottom(s) + size * 0.3) draw(s, y);
    }
  }
}

function paintScales(ctx, shape, anatomy) {
  const radius = pixels(anatomy.scales.size * 0.62);
  ctx.lineWidth = Math.max(1, radius * 0.16);
  ctx.strokeStyle = anatomy.scales.edge;
  forEachScale(shape, anatomy, (s, y) => {
    ctx.beginPath();
    // The exposed, rear edge of the scale.
    ctx.arc(pixelX(s) - radius * 0.5, pixelY(y), radius, -1.15, 1.15);
    ctx.stroke();
  });
}

/** Darker along the back, lighter under the belly, as on any fish. */
function paintCountershading(ctx, shape) {
  const { body } = shape;
  clipped(
    ctx,
    () => traceCurve(ctx, shape.outline, true),
    () => {
      const top = body.top(0.4);
      const bottom = body.bottom(0.4);
      ctx.fillStyle = gradient(
        ctx,
        [0, top],
        [0, bottom],
        [
          [0, 'rgba(20, 10, 0, 0.30)'],
          [0.3, 'rgba(20, 10, 0, 0.0)'],
          [0.72, 'rgba(255, 255, 255, 0.0)'],
          [1, 'rgba(255, 255, 255, 0.20)'],
        ],
      );
      ctx.fillRect(0, 0, SIDE_VIEW.width, SIDE_VIEW.height);
    },
  );
}

/** The edge of the gill cover, the cheek plate, the mouth and the nostril. */
function paintHead(ctx, anatomy, { line, soft }) {
  const { gillCover, cheek, mouth, nostril } = anatomy.head;
  strokeCurve(ctx, gillCover, soft, 0.012);
  strokeCurve(ctx, gillCover, line, 0.004);
  if (cheek) strokeCurve(ctx, cheek, soft, 0.006);
  // Lips: a dark cleft with a paler upper lip above it.
  strokeCurve(
    ctx,
    mouth.map(([s, y]) => [s, y + 0.008]),
    'rgba(255, 255, 255, 0.22)',
    0.008,
  );
  strokeCurve(ctx, mouth, line, 0.009);
  ctx.beginPath();
  ctx.arc(pixelX(nostril[0]), pixelY(nostril[1]), pixels(0.004), 0, Math.PI * 2);
  ctx.fillStyle = line;
  ctx.fill();
}

function paintColor(anatomy, shape) {
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d');
  anatomy.paint(ctx, shape);
  paintRays(ctx, shape, anatomy.rayInk);
  clipped(
    ctx,
    () => traceCurve(ctx, shape.outline, true),
    () => paintScales(ctx, shape, anatomy),
  );
  paintCountershading(ctx, shape);
  paintHead(ctx, anatomy, anatomy.headInk);
  return canvas;
}

/** Greyscale heights: lighter is higher. Mid grey is the untouched surface. */
function paintRelief(anatomy, shape) {
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d', { willReadFrequently: true }); // for its normal map
  ctx.fillStyle = 'rgb(128, 128, 128)';
  ctx.fillRect(0, 0, SIDE_VIEW.width, SIDE_VIEW.height);

  // Scales: each one rises toward its free rear edge.
  const radius = pixels(anatomy.scales.size * 0.6);
  clipped(
    ctx,
    () => traceCurve(ctx, shape.outline, true),
    () => {
      forEachScale(shape, anatomy, (s, y) => {
        const x = pixelX(s);
        const fill = ctx.createLinearGradient(x - radius, 0, x + radius * 0.6, 0);
        fill.addColorStop(0, 'rgba(96, 96, 96, 0.9)');
        fill.addColorStop(1, 'rgba(176, 176, 176, 0.9)');
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(x - radius * 0.4, pixelY(y), radius, -1.3, 1.3);
        ctx.fill();
      });
    },
  );

  // Fin rays stand up as ridges out of the membrane.
  for (const fin of Object.values(shape.fins)) {
    fillCurve(ctx, fin.outline, 'rgb(116, 116, 116)');
    clipped(
      ctx,
      () => tracePolygon(ctx, fin.outline),
      () => {
        for (const ray of fin.rays) strokeCurve(ctx, ray, 'rgb(200, 200, 200)', 0.006);
      },
    );
  }

  // The gill cover is a plate lying over the body: a step at its edge.
  const { gillCover, mouth } = anatomy.head;
  strokeCurve(
    ctx,
    gillCover.map(([s, y]) => [s + 0.008, y]),
    'rgb(70, 70, 70)',
    0.012,
  );
  strokeCurve(
    ctx,
    gillCover.map(([s, y]) => [s - 0.006, y]),
    'rgb(180, 180, 180)',
    0.012,
  );
  strokeCurve(ctx, mouth, 'rgb(40, 40, 40)', 0.008);

  // Soften, so that the slopes are gentle rather than terraced.
  ctx.filter = 'blur(1.2px)';
  ctx.drawImage(canvas, 0, 0);
  ctx.filter = 'none';
  return canvas;
}

/** Colour and normal textures for a species, built once. */
export function createSkin(anatomy) {
  const shape = describeShape(anatomy);

  const map = new THREE.CanvasTexture(paintColor(anatomy, shape));
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const normalMap = new THREE.CanvasTexture(heightToNormalMap(paintRelief(anatomy, shape), 2.2));
  normalMap.anisotropy = 4;

  return { map, normalMap };
}
