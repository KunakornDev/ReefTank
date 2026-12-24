/**
 * The opening picture: a photograph of the tank that is already alive.
 *
 * The living tank takes a few seconds to fetch, build and compile. This stands
 * in for it from the first moment: the light ripples over the rock and sand of
 * the photograph, whatever is soft leans with the current, and the fish swim
 * in. It needs two tiny shaders and three small images, all made ahead of time
 * by tools/still.py, and moves by the same formulas and the same clock as the
 * living tank, which can then fade in over it unnoticed.
 *
 * It runs in a worker of its own (see index.html), so it keeps moving however
 * busy the page is; a browser that cannot do that runs it on the page.
 */

import { WATER } from '../config.js';
import { STILLS, frameTank, stillFor } from '../framing.js';
import { CAUSTICS_GLSL, CURRENT_GLSL } from '../render/waterMotion.js';
import { DEPTHS, SPRITES, TAKEN } from './pictures.js';
import { SWIMMERS, swimIn } from './swimmers.js';

/** Pixels drawn for each CSS pixel, at most: the photograph holds no more. */
const MAX_PIXEL_RATIO = 2;
/** A frame this many times as long as usual is late. */
const LATE = 1.5;
/** How much faster than real the picture runs to make up for late frames. */
const CATCH_UP = 0.2;
/** After a pause longer than this, in seconds, nobody remembers where things were. */
const PAUSE = 0.5;
/** Seconds in which the fish appear. */
const FISH_FADE = 0.5;

const PHOTO_VERTEX = /* glsl */ `#version 300 es
  uniform vec2 uCrop; // share of the photograph that the screen shows
  out vec2 vAt;       // place in the photograph, from its top left corner

  void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0;
    vAt = 0.5 + vec2(0.5, -0.5) * corner * uCrop;
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`;

const PHOTO_FRAGMENT = /* glsl */ `#version 300 es
  precision highp float;

  uniform sampler2D uPhoto;
  uniform sampler2D uMaps;  // three grey pictures, one above the other: see below
  uniform vec2 uDepths;     // the distances that black and white stand for in the first
  uniform vec3 uEye, uForward, uRight, uUp;
  uniform float uTime, uFlow;

  in vec2 vAt;
  out vec4 outColor;

  ${CAUSTICS_GLSL}
  ${CURRENT_GLSL}

  float readMap(float row, vec2 at) {
    return texture(uMaps, vec2(at.x, (clamp(at.y, 0.002, 0.998) + row) / 3.0)).r;
  }
  float depthAt(vec2 at) { return mix(uDepths.x, uDepths.y, readMap(0.0, at)); }
  float lampAt(vec2 at) { return readMap(1.0, at); }     // how much of its light is the lamp's
  float softnessAt(vec2 at) { return readMap(2.0, at); } // how far it gives way to the water

  vec3 pointAt(vec2 at, float depth) {
    return uEye + (uForward + uRight * (at.x * 2.0 - 1.0) + uUp * (1.0 - at.y * 2.0)) * depth;
  }

  // The photograph's film: bright light is held back softly before it turns white
  // (three.js's neutral tone mapping). To relight a colour, that is undone and done again.
  vec3 toLight(vec3 color) {
    vec3 light = pow(color, vec3(2.2));
    float peak = max(max(light.r, light.g), light.b);
    return peak < 0.76 ? light : light / peak * (0.52 + 0.0576 / max(1.0 - peak, 0.004));
  }
  vec3 toColor(vec3 light) {
    float peak = max(max(light.r, light.g), light.b);
    if (peak > 0.76) light *= (1.0 - 0.0576 / (peak - 0.52)) / peak;
    return pow(light, vec3(1.0 / 2.2));
  }

  void main() {
    float depth = depthAt(vAt);
    vec3 here = pointAt(vAt, depth);
    vec3 lean = current(here, uTime) - current(here, ${TAKEN.time.toFixed(2)});
    lean *= softnessAt(vAt) * ${TAKEN.softest.toFixed(3)};
    vec2 shift = vec2(dot(lean, uRight) / dot(uRight, uRight), -dot(lean, uUp) / dot(uUp, uUp));
    vec2 at = vAt - 0.5 * shift / depth;

    vec3 lit = pointAt(at, depthAt(at));
    float ripple = caustics(lit.xz + lit.y * 0.25, uTime * 0.55);
    float brighter = 1.0 + lampAt(at) * ${TAKEN.strongest.toFixed(3)} * (ripple - ${TAKEN.ripple.toFixed(3)});
    outColor = vec4(toColor(toLight(texture(uPhoto, at).rgb) * max(brighter, 0.0)), 1.0);
  }
`;

const FISH_VERTEX = /* glsl */ `#version 300 es
  uniform vec4 uPlace; // on the screen: the middle and half the size
  uniform vec4 uFrames; // in the sheet: column and row of this frame and of the next
  uniform vec2 uSheet; // columns and rows of the sheet
  uniform float uHeading;
  out vec2 vNow, vNext;

  void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    gl_Position = vec4(uPlace.xy + (corner * 2.0 - 1.0) * uPlace.zw, 0.0, 1.0);
    vec2 inFrame = vec2(uHeading > 0.0 ? corner.x : 1.0 - corner.x, 1.0 - corner.y);
    vNow = (uFrames.xy + inFrame) / uSheet;
    vNext = (uFrames.zw + inFrame) / uSheet;
  }
`;

const FISH_FRAGMENT = /* glsl */ `#version 300 es
  precision mediump float;
  uniform sampler2D uFish;
  uniform float uBlend, uOpacity;
  in vec2 vNow, vNext;
  out vec4 outColor;

  void main() {
    outColor = mix(texture(uFish, vNow), texture(uFish, vNext), uBlend) * uOpacity;
  }
`;

// ----- a little vector arithmetic -----

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const minus = (a, b) => a.map((value, i) => value - b[i]);
const times = (a, scale) => a.map((value) => value * scale);
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unit = (a) => times(a, 1 / Math.hypot(...a));

// ----- WebGL -----

/** A linked program, with the location of every uniform by name. */
function createProgram(gl, vertex, fragment) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);

  const uniforms = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i);
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
}

async function fetchImage(url, premultiplyAlpha = 'none') {
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
  return createImageBitmap(await answer.blob(), { premultiplyAlpha });
}

/** Puts an image into texture unit `unitIndex`, where it stays. */
function loadTexture(gl, unitIndex, image) {
  gl.activeTexture(gl.TEXTURE0 + unitIndex);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  image.close();
}

const UNIT = Object.freeze({ photo: 0, maps: 1, fish: 2 });

/**
 * A clock without jerks. While the living tank gets ready a frame may come
 * late. If everything then leapt to where it ought to be, the eye would catch
 * the leap, not the wait; so it goes on from where it was, and a little faster
 * until it is on time again.
 *
 * @param {() => number} now  the real time, in seconds
 */
function createClock(now) {
  let last = now();
  let usual = 1 / 60; // the length of a frame here
  let behind = 0;

  return () => {
    const time = now();
    const step = time - last;
    last = time;
    behind = step > PAUSE ? 0 : behind + Math.max(0, step - usual * LATE);
    behind = Math.max(0, behind - step * CATCH_UP);
    usual += (Math.min(step, usual * 2) - usual) * 0.1;
    return time - behind;
  };
}

/**
 * Starts the picture on a canvas.
 *
 * @param {HTMLCanvasElement | OffscreenCanvas} canvas
 * @param {object} options
 * @param {string} options.base        address of the page
 * @param {number} options.startedAt   when the page opened, in epoch milliseconds
 * @param {{ width: number, height: number, pixelRatio: number }} options.screen
 * @returns {{ resize(screen): void, stop(): void }}
 */
export function openPicture(canvas, { base, startedAt, screen }) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false });
  if (!gl) throw new Error('no WebGL 2 here');

  const { search } = new URL(import.meta.url); // the version, as in index.html
  const asset = (name) => new URL(`assets/${name}.webp${search}`, base);

  const photo = createProgram(gl, PHOTO_VERTEX, PHOTO_FRAGMENT);
  const fish = createProgram(gl, FISH_VERTEX, FISH_FRAGMENT);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); // the fish carry their opacity in their colours

  let name = null; // the photograph in use, once it has arrived
  let eye = null; // the camera that took it
  let fishSince = Infinity;
  let stopped = false;

  const now = () => (performance.timeOrigin + performance.now() - startedAt) / 1000;
  const clock = createClock(now);
  const aspect = () => screen.width / screen.height;

  /** Fetches the photograph for this shape of screen, with its maps. */
  async function choosePhoto() {
    const wanted = stillFor(aspect());
    if (wanted === name) return;
    const images = await Promise.all([
      fetchImage(asset(`tank-${wanted}`)),
      fetchImage(asset(`maps-${wanted}`)),
    ]);
    if (stopped || wanted !== stillFor(aspect())) return;
    loadTexture(gl, UNIT.photo, images[0]);
    loadTexture(gl, UNIT.maps, images[1]);

    const { position, target } = STILLS[wanted];
    const forward = unit(minus(target, position));
    const right = unit(cross(forward, [0, 1, 0]));
    eye = { position, forward, right, up: cross(right, forward) };
    name = wanted;
  }

  function drawPhoto(time, slope) {
    const { program, uniforms } = photo;
    const { slope: taken, aspect: takenAspect } = STILLS[name];
    gl.useProgram(program);
    gl.uniform1i(uniforms.uPhoto, UNIT.photo);
    gl.uniform1i(uniforms.uMaps, UNIT.maps);
    gl.uniform2f(uniforms.uCrop, (slope * aspect()) / (taken * takenAspect), slope / taken);
    gl.uniform2f(uniforms.uDepths, ...DEPTHS[name]);
    gl.uniform3f(uniforms.uEye, ...eye.position);
    gl.uniform3f(uniforms.uForward, ...eye.forward);
    gl.uniform3f(uniforms.uRight, ...times(eye.right, taken * takenAspect));
    gl.uniform3f(uniforms.uUp, ...times(eye.up, taken));
    gl.uniform1f(uniforms.uTime, time);
    gl.uniform1f(uniforms.uFlow, WATER.flow);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function drawFish(time, slope) {
    const { program, uniforms } = fish;
    const { frames, columns, rows, seconds, species } = SPRITES;
    gl.useProgram(program);
    gl.uniform1i(uniforms.uFish, UNIT.fish);
    gl.uniform2f(uniforms.uSheet, columns, rows);
    gl.uniform1f(uniforms.uOpacity, Math.min((time - fishSince) / FISH_FADE, 1));
    gl.enable(gl.BLEND);

    SWIMMERS.forEach((swimmer, index) => {
      const { x, y, z, heading } = swimIn(swimmer, time);
      const sprite = species[swimmer.species];
      const toFish = minus([x, y, z], eye.position);
      const reach = dot(toFish, eye.forward) * slope; // half the height of the view out there
      const width = swimmer.length * sprite.width;
      gl.uniform4f(
        uniforms.uPlace,
        dot(toFish, eye.right) / (reach * aspect()),
        dot(toFish, eye.up) / reach,
        width / 2 / (reach * aspect()),
        (width * sprite.height) / 2 / reach,
      );

      const beat = (time / seconds + index * 0.37) * frames;
      const cell = (frame) => sprite.first + (Math.floor(frame) % frames);
      gl.uniform4f(
        uniforms.uFrames,
        cell(beat) % columns,
        Math.floor(cell(beat) / columns),
        cell(beat + 1) % columns,
        Math.floor(cell(beat + 1) / columns),
      );
      gl.uniform1f(uniforms.uBlend, beat % 1);
      gl.uniform1f(uniforms.uHeading, heading);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }

  function draw() {
    if (stopped) return;
    requestAnimationFrame(draw);
    const time = clock();
    if (!name) return;
    const { slope } = frameTank(aspect(), name);
    drawPhoto(time, slope);
    if (time > fishSince) drawFish(time, slope);
  }

  function resize(next) {
    screen = next;
    const ratio = Math.min(screen.pixelRatio, MAX_PIXEL_RATIO);
    canvas.width = Math.round(screen.width * ratio);
    canvas.height = Math.round(screen.height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Without its image the picture stays clear, and the plain photograph shows through.
    choosePhoto().catch((error) => console.warn('reef-tank: no opening picture', error));
  }

  resize(screen);
  fetchImage(asset('fish'), 'premultiply').then(
    (sheet) => {
      if (stopped) return;
      loadTexture(gl, UNIT.fish, sheet);
      fishSince = now();
    },
    (error) => console.warn('reef-tank: no fish in the opening picture', error),
  );
  requestAnimationFrame(draw);

  return {
    resize,
    stop() {
      stopped = true;
    },
  };
}

// In a worker: the first message brings the canvas, the later ones a new size of screen.
if (typeof document === 'undefined') {
  let picture = null;
  self.onmessage = ({ data: { canvas, ...options } }) => {
    if (picture) picture.resize(options.screen);
    else picture = openPicture(canvas, options);
  };
}
