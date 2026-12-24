/** Relief for textures: turns heights into the slopes that light falls on. */

/**
 * A tangent-space normal map of a height map, as canvas pixels.
 *
 * @param {ArrayLike<number>} heights  row after row, from the top; higher is nearer the viewer
 * @param {number} width
 * @param {number} height
 * @param {number} strength            how much a step of one unit between two texels tilts the light
 * @param {object} [options]
 * @param {boolean} [options.wrap]     the left edge continues at the right one
 * @param {boolean} [options.flipped]  the texture is turned over when it is loaded: up is +v
 * @returns {ImageData}
 */
export function normalMap(
  heights,
  width,
  height,
  strength,
  { wrap = false, flipped = false } = {},
) {
  const image = new ImageData(width, height);
  const texels = new Uint32Array(image.data.buffer);
  const down = flipped ? strength : -strength;
  const last = width - 1;

  for (let y = 0; y < height; y++) {
    const row = y * width;
    const above = Math.max(y - 1, 0) * width;
    const below = Math.min(y + 1, height - 1) * width;
    for (let x = 0; x < width; x++) {
      const left = row + (x > 0 ? x - 1 : wrap ? last : 0);
      const right = row + (x < last ? x + 1 : wrap ? 0 : last);
      const nx = (heights[left] - heights[right]) * strength;
      const ny = (heights[below + x] - heights[above + x]) * down;
      const scale = 127.5 / Math.sqrt(nx * nx + ny * ny + 1);
      // Red, green and blue in one go, on the little-endian machines that all browsers run on.
      texels[row + x] =
        0xff000000 | ((scale + 127.5) << 16) | ((ny * scale + 127.5) << 8) | (nx * scale + 127.5);
    }
  }
  return image;
}
