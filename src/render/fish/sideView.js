/**
 * Painting a fish in its side view.
 *
 * Skin textures are drawn on a canvas that covers the whole fish seen from
 * the side, fins included, in body lengths. The mesh uses the same mapping
 * for its texture coordinates, so anything painted at (s, y) lands there on
 * the animal, mirrored on both flanks.
 */

/** The window of the side view that the canvas covers, in body lengths. */
export const SIDE_VIEW = Object.freeze({
  sMin: -0.06,
  sMax: 1.46,
  yMin: -0.62,
  yMax: 0.62,
  width: 1024,
  height: 836,
});

/**
 * Pectoral fins lie against the flank, so in a true side view they would be
 * painted on top of the body. They get their own patch of canvas instead:
 * the fin's hinge maps to this point.
 */
export const PECTORAL_PATCH = Object.freeze([0.03, -0.43]);

const { sMin, sMax, yMin, yMax, width, height } = SIDE_VIEW;

export const pixelX = (s) => ((s - sMin) / (sMax - sMin)) * width;
export const pixelY = (y) => ((yMax - y) / (yMax - yMin)) * height;
/** A length in body lengths, in pixels. */
export const pixels = (length) => (length / (sMax - sMin)) * width;

export const textureU = (s) => (s - sMin) / (sMax - sMin);
export const textureV = (y) => (y - yMin) / (yMax - yMin);

export function createCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Starts a path through side-view points, with straight segments. */
export function tracePolygon(ctx, points) {
  ctx.beginPath();
  points.forEach(([s, y], i) => {
    if (i === 0) ctx.moveTo(pixelX(s), pixelY(y));
    else ctx.lineTo(pixelX(s), pixelY(y));
  });
}

/** Starts a path through side-view points, rounded at every corner. */
export function traceCurve(ctx, points, closed = false) {
  ctx.beginPath();
  const count = points.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

  if (closed) {
    const start = mid(points[count - 1], points[0]);
    ctx.moveTo(pixelX(start[0]), pixelY(start[1]));
    for (let i = 0; i < count; i++) {
      const corner = points[i];
      const end = mid(corner, points[(i + 1) % count]);
      ctx.quadraticCurveTo(pixelX(corner[0]), pixelY(corner[1]), pixelX(end[0]), pixelY(end[1]));
    }
    ctx.closePath();
    return;
  }

  ctx.moveTo(pixelX(points[0][0]), pixelY(points[0][1]));
  for (let i = 1; i < count - 1; i++) {
    const corner = points[i];
    const end = mid(corner, points[i + 1]);
    ctx.quadraticCurveTo(pixelX(corner[0]), pixelY(corner[1]), pixelX(end[0]), pixelY(end[1]));
  }
  ctx.lineTo(pixelX(points[count - 1][0]), pixelY(points[count - 1][1]));
}

export function fillCurve(ctx, points, style) {
  traceCurve(ctx, points, true);
  ctx.fillStyle = style;
  ctx.fill();
}

export function strokeCurve(ctx, points, style, lineWidth) {
  traceCurve(ctx, points);
  ctx.strokeStyle = style;
  ctx.lineWidth = pixels(lineWidth);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function fillDisc(ctx, s, y, radius, style) {
  ctx.beginPath();
  ctx.arc(pixelX(s), pixelY(y), pixels(radius), 0, Math.PI * 2);
  ctx.fillStyle = style;
  ctx.fill();
}

/** A gradient between two side-view points; `stops` are [offset, colour]. */
export function gradient(ctx, from, to, stops) {
  const fill = ctx.createLinearGradient(
    pixelX(from[0]),
    pixelY(from[1]),
    pixelX(to[0]),
    pixelY(to[1]),
  );
  for (const [offset, color] of stops) fill.addColorStop(offset, color);
  return fill;
}

/** Runs `draw` with painting confined to the current path. */
export function clipped(ctx, trace, draw) {
  ctx.save();
  trace();
  ctx.clip();
  draw();
  ctx.restore();
}

/**
 * Turns a greyscale height canvas into a tangent-space normal map
 * (lighter is higher).
 */
export function heightToNormalMap(heightCanvas, strength) {
  const source = heightCanvas.getContext('2d').getImageData(0, 0, width, height).data;
  const normalCanvas = createCanvas();
  const ctx = normalCanvas.getContext('2d');
  const image = ctx.createImageData(width, height);
  const target = image.data;
  const heightAt = (x, y) =>
    source[
      (Math.min(Math.max(y, 0), height - 1) * width + Math.min(Math.max(x, 0), width - 1)) * 4
    ];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // The canvas is flipped when it becomes a texture: up on canvas is +v.
      const nx = ((heightAt(x - 1, y) - heightAt(x + 1, y)) / 255) * strength;
      const ny = ((heightAt(x, y + 1) - heightAt(x, y - 1)) / 255) * strength;
      const scale = 1 / Math.hypot(nx, ny, 1);
      const i = (y * width + x) * 4;
      target[i] = (nx * scale * 0.5 + 0.5) * 255;
      target[i + 1] = (ny * scale * 0.5 + 0.5) * 255;
      target[i + 2] = (scale * 0.5 + 0.5) * 255;
      target[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return normalCanvas;
}
