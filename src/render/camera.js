/**
 * The viewer's eye: an orbiting camera that starts on the whole tank, can be
 * dragged and pinched anywhere around it, and eases back home when asked.
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TANK } from '../config.js';

const FLY_SECONDS = 1.4;
/** A frame slower than this, on average, means the device is struggling. */
const SLOW_FRAME = 0.036;
const MIN_QUALITY = 0.55;

const TARGET_MIN = new THREE.Vector3(-TANK.halfWidth + 0.2, 0.3, -TANK.halfDepth + 0.2);
const TARGET_MAX = new THREE.Vector3(TANK.halfWidth + 0.9, TANK.waterLevel, TANK.halfDepth - 0.2);

export function createCameraRig(canvas, renderer) {
  const camera = new THREE.PerspectiveCamera(38, 1, 0.04, 90);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, {
    enableDamping: true,
    dampingFactor: 0.07,
    minDistance: 0.7,
    maxDistance: 24,
    minPolarAngle: 0.5,
    maxPolarAngle: 1.62,
    panSpeed: 0.6,
    rotateSpeed: 0.55,
    zoomSpeed: 0.8,
  });

  let quality = 1; // share of the device's pixels that is rendered
  let averageFrame = 0.016;
  let framesSinceChange = 0;
  let flight = null;

  /** The view that shows the whole tank and the food jar beside it. */
  function homeView() {
    const portrait = camera.aspect < 1;
    return {
      position: portrait
        ? new THREE.Vector3(0.5, 4.6, Math.max(10.8, 8.9 / camera.aspect))
        : new THREE.Vector3(1.6, 4.3, 12),
      target: new THREE.Vector3(portrait ? 0.38 : 0.45, portrait ? 3.3 : 3.05, 0),
    };
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * quality);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1 ? 44 : 38;
    camera.updateProjectionMatrix();
  }

  function goHome() {
    const { position, target } = homeView();
    flight = {
      progress: 0,
      fromPosition: camera.position.clone(),
      fromTarget: controls.target.clone(),
      position,
      target,
    };
  }

  function update(dt) {
    if (flight) {
      flight.progress = Math.min(1, flight.progress + dt / FLY_SECONDS);
      const eased = 1 - (1 - flight.progress) ** 3;
      camera.position.lerpVectors(flight.fromPosition, flight.position, eased);
      controls.target.lerpVectors(flight.fromTarget, flight.target, eased);
      if (flight.progress >= 1) flight = null;
    }
    controls.target.clamp(TARGET_MIN, TARGET_MAX);
    if (camera.position.y < 0.25) camera.position.y = 0.25;
    controls.update();
  }

  /** Renders fewer pixels when frames keep arriving late. */
  function watchFrameTime(seconds) {
    framesSinceChange++;
    averageFrame += (seconds - averageFrame) * 0.03;
    if (framesSinceChange > 90 && averageFrame > SLOW_FRAME && quality > MIN_QUALITY) {
      quality = Math.max(MIN_QUALITY, quality - 0.15);
      averageFrame = 0.02;
      framesSinceChange = 0;
      resize();
    }
  }

  new ResizeObserver(resize).observe(canvas);
  controls.addEventListener('start', () => (flight = null));
  resize();
  const home = homeView();
  camera.position.copy(home.position);
  controls.target.copy(home.target);
  controls.update();

  return { camera, controls, update, goHome, watchFrameTime };
}
