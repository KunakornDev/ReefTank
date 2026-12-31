/**
 * A bare stage for looking at one part of the tank at a time, under the same
 * water and light as the real thing.
 *
 *   dev/stage.html?part=shrimp        loads dev/parts/shrimp.js
 *   dev/stage.html?part=shrimp&bare   the same without the reef
 *
 * A part module default-exports `setup(stage)`, which may return an
 * `update(dt, time)` function. From the console or a screenshot script:
 *
 *   stage.look([x, y, z], [x, y, z])   place the camera
 *   stage.advance(seconds)             run time forward without drawing
 *   stage.render()                     draw one frame
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { loadFilm } from '../src/render/film.js';
import { createLighting } from '../src/render/lighting.js';
import { createPanes } from '../src/render/panes.js';
import { createReef, loadReef } from '../src/render/reef.js';
import { createWater } from '../src/render/water.js';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('view');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  stencil: true,
  preserveDrawingBuffer: true,
});
loadFilm(renderer);
renderer.setClearColor(0x0a3550);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scenes = { tank: new THREE.Scene(), room: new THREE.Scene(), glass: new THREE.Scene() };
const panes = createPanes(renderer, scenes);
const camera = new THREE.PerspectiveCamera(38, 1, 0.02, 90);
const controls = new OrbitControls(camera, canvas);

const assetUrl = (name) => new URL(`../assets/${name}`, import.meta.url).href;

createLighting(scenes.tank, scenes.room);
const water = createWater(scenes.tank, scenes.glass);
if (!params.has('bare')) createReef(scenes.tank, await loadReef(assetUrl));

const stage = {
  THREE,
  /** What stands in the water. */
  scene: scenes.tank,
  scenes,
  camera,
  renderer,
  assetUrl,
  time: 0,
  update: null,

  look(from, to) {
    camera.position.set(...from);
    controls.target.set(...to);
    controls.update();
  },

  advance(seconds, fps = 30) {
    const dt = 1 / fps;
    for (let t = 0; t < seconds; t += dt) stage.tick(dt);
  },

  tick(dt) {
    stage.time += dt;
    water.update(dt);
    stage.update?.(dt, stage.time);
  },

  render() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== width || canvas.height !== height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    panes.draw(camera);
  },
};

stage.look([0.6, 3, 8], [0, 2.3, 0]);

const part = params.get('part');
if (part) {
  const module = await import(`./parts/${part}.js`);
  stage.update = (await module.default(stage)) ?? null;
}

if (!params.has('still')) {
  let last = performance.now();
  const loop = (now) => {
    requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!params.has('paused')) stage.tick(dt);
    stage.render();
  };
  requestAnimationFrame(loop);
}

window.stage = stage;
window.ready = true;
