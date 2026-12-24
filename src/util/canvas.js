/**
 * A canvas to paint a texture on.
 *
 * The processor paints it, not the graphics card, which is busy enough while
 * the tank opens: hence `willReadFrequently`, which holds for every later
 * `getContext('2d')` of the canvas as well.
 */
export function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d', { willReadFrequently: true });
  return canvas;
}
