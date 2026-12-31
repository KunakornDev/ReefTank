/**
 * What Blender made of the fish (tools/fish/): the skins of all three, and the
 * mesh of the clownfish; the meshes of the others are built in `geometry.js`.
 *
 * The clownfish's mesh carries the same attributes as those, so that the same
 * swimming moves it. Only two mean more there: on the body `aFin.x` says how
 * much a point goes with the gill cover, and `aFin.y` how much with the lower
 * jaw.
 *
 * assets/clown.bin holds, one after the other:
 *
 *   uint32   number of points, number of indices
 *   int16    positions, then the roots of the fin rays, in 1/20000 of the body length
 *   int16    `aFin`, in 1/4096
 *   uint16   texture coordinates, 0 .. 65535
 *   int8     normals, with a fourth number that means nothing
 *   uint16   indices
 */

import * as THREE from 'three';

const LENGTH_SCALE = 20000;
const FIN_SCALE = 4096;

/** @param {ArrayBuffer} data  the contents of assets/clown.bin */
export function readMesh(data) {
  const [points, count] = new Uint32Array(data, 0, 2);
  let offset = 8;
  const take = (Type, length) => {
    const values = new Type(data, offset, length);
    offset += values.byteLength;
    return values;
  };
  const scaled = (values, scale) => Float32Array.from(values, (value) => value / scale);
  const attribute = (values, size, normalized) =>
    new THREE.BufferAttribute(values, size, normalized);

  const geometry = new THREE.BufferGeometry();
  const position = scaled(take(Int16Array, points * 3), LENGTH_SCALE);
  geometry.setAttribute('position', attribute(position, 3));
  geometry.setAttribute('aBase', attribute(scaled(take(Int16Array, points * 3), LENGTH_SCALE), 3));
  geometry.setAttribute('aFin', attribute(scaled(take(Int16Array, points * 4), FIN_SCALE), 4));
  geometry.setAttribute('uv', attribute(take(Uint16Array, points * 2), 2, true));
  geometry.setAttribute('normal', attribute(take(Int8Array, points * 4), 4, true));
  geometry.setIndex(attribute(take(Uint16Array, count), 1));
  return geometry;
}

async function readTexture(url, colorSpace) {
  const image = new Image();
  image.src = url;
  await image.decode();
  const texture = new THREE.Texture(image);
  texture.colorSpace = colorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

async function loadSkin(assetUrl, name) {
  const [map, normalMap] = await Promise.all([
    readTexture(assetUrl(`${name}-color.webp`), THREE.SRGBColorSpace),
    readTexture(assetUrl(`${name}-normal.webp`), THREE.NoColorSpace),
  ]);
  return { map, normalMap };
}

async function loadMesh(assetUrl, name) {
  const response = await fetch(assetUrl(`${name}.bin`));
  if (!response.ok) throw new Error(`reef-tank: no ${name} (${response.status})`);
  return readMesh(await response.arrayBuffer());
}

/**
 * @param {(name: string) => string} assetUrl  where a file of assets/ is
 * @returns {Promise<object>} by species: `{ geometry, skin: { map, normalMap } }`; only the
 *   clownfish brings a `geometry`
 */
export async function loadFish(assetUrl) {
  const [geometry, clown, gramma, firefish] = await Promise.all([
    loadMesh(assetUrl, 'clown'),
    ...['clown', 'gramma', 'firefish'].map((name) => loadSkin(assetUrl, name)),
  ]);
  return {
    clown: { geometry, skin: clown },
    gramma: { skin: gramma },
    firefish: { skin: firefish },
  };
}
