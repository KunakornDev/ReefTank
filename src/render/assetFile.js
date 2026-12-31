/**
 * Reads the files that tools/bake/write.py makes: a zipped line of JSON that
 * lists the arrays in it, then the arrays themselves. Numbers that change
 * little from one to the next are kept as differences, and their high and low
 * bytes apart, because that zips well.
 */

import * as THREE from 'three';

const TYPES = {
  i8: Int8Array,
  u8: Uint8Array,
  i16: Int16Array,
  u16: Uint16Array,
  u32: Uint32Array,
};

function unpack(bytes, { type, size, count, differences }) {
  const Type = TYPES[type];
  const out = new Type(size * count);
  const width = Type.BYTES_PER_ELEMENT;
  const { length } = out;
  for (let i = 0; i < length; i++) {
    let value = 0;
    for (let byte = 0; byte < width; byte++) value |= bytes[byte * length + i] << (8 * byte);
    out[i] = differences && i >= size ? value + out[i - size] : value;
  }
  return out;
}

/**
 * @param {Response} response
 * @returns {Promise<object>} whatever the JSON says, with `arrays` by name
 */
export async function readAsset(response) {
  if (!response.ok) throw new Error(`reef-tank: ${response.url}: ${response.status}`);
  const plain = response.body.pipeThrough(new DecompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(plain).arrayBuffer());
  const end = bytes.indexOf(10);
  const about = JSON.parse(new TextDecoder().decode(bytes.subarray(0, end)));

  let offset = end + 1;
  const arrays = {};
  for (const [name, form] of Object.entries(about.arrays)) {
    const length = form.size * form.count * TYPES[form.type].BYTES_PER_ELEMENT;
    arrays[name] = unpack(bytes.subarray(offset, offset + length), form);
    offset += length;
  }
  return { ...about, arrays };
}

/**
 * Fetches a picture, with its first row at the bottom. Its numbers are kept as
 * they are: what they mean is the shader's business.
 */
export async function loadPicture(url) {
  const image = await new THREE.ImageBitmapLoader()
    .setOptions({
      imageOrientation: 'flipY',
      colorSpaceConversion: 'none',
      premultiplyAlpha: 'none',
    })
    .loadAsync(url);
  const texture = new THREE.Texture(image);
  texture.flipY = false; // it has been turned over already
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
