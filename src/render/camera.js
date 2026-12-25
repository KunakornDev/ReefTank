/**
 * The viewer's eye: an orbiting camera that starts on the whole tank, can be
 * dragged and pinched anywhere around it, and eases back home when asked.
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TANK } from '../config.js';
import { frameTank } from '../framing.js';
import { rockDistance, rockNormal, sandHeight } from '../sim/terrain.js';

const FLY_SECONDS = 1.4;
/** A viewer who is no farther than this from the view of the whole tank, in tank units, is there. */
const AT_HOME = 0.05;
const MAX_PIXEL_RATIO = 2;
/** The graphics card should have finished a frame in this many milliseconds, to keep up with the screen. */
const FRAME_BUDGET = 13;
/** Frames slower than this, in seconds and on average, mean that it does not keep up after all. */
const SLOW_FRAME = 0.03;
/** A frame longer than this says nothing about the card: the page was away or busy. */
const LONGEST_FRAME = 0.1;
/** Frames in an average. */
const WATCH = 120;
/** Fewer pixels must save at least this share of the time to be worth it. */
const WORTHWHILE = 0.1;
const QUALITY_STEP = 0.15;
const MIN_QUALITY = 0.55;

/** Inside the tank the eye stays this far from rock and sand: it is no use in there. */
const EYE_ROOM = 0.12;
const LOWEST_EYE = 0.25;

const TARGET_MIN = new THREE.Vector3(-TANK.halfWidth + 0.2, 0.3, -TANK.halfDepth + 0.2);
const TARGET_MAX = new THREE.Vector3(TANK.halfWidth + 0.9, TANK.waterLevel, TANK.halfDepth - 0.2);

const outward = new THREE.Vector3();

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
  let isOutdated = false; // the canvas has changed its size on the page
  let watch = { frames: 0, seconds: 0 };
  let slowBefore = null; // the average frame before the last loss of quality
  let flight = null;

  /** The view that shows the whole tank and the food jar beside it. */
  function homeView() {
    const { position, target } = frameTank(camera.aspect);
    return {
      position: new THREE.Vector3(...position),
      target: new THREE.Vector3(...target),
    };
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    isOutdated = false;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO) * quality;
    const isSame =
      canvas.width === Math.floor(width * ratio) && canvas.height === Math.floor(height * ratio);
    // Setting the size empties the canvas and takes time, even if it stays the same.
    if (!isSame) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
    }
    const before = scope();
    const wasHome = isHome();
    camera.aspect = width / height;
    camera.fov = (Math.atan(frameTank(camera.aspect).slope) * 360) / Math.PI;
    camera.updateProjectionMatrix();
    if (wasHome) standAt(homeView());
    else stepBack(before / scope());
  }

  /** True while the viewer sees the whole tank and has not moved away from there. */
  function isHome() {
    const { position, target } = homeView();
    const away = camera.position.distanceTo(position) + controls.target.distanceTo(target);
    return away < AT_HOME;
  }

  /** Half of what the narrower side of the screen shows at a distance of one. */
  function scope() {
    return Math.tan((camera.fov * Math.PI) / 360) * Math.min(camera.aspect, 1);
  }

  function standAt({ position, target }) {
    flight = null;
    camera.position.copy(position);
    controls.target.copy(target);
  }

  /** On a screen that has been turned, what the viewer was looking at keeps its size. */
  function stepBack(share) {
    camera.position.sub(controls.target).multiplyScalar(share).add(controls.target);
    if (flight) Object.assign(flight, homeView());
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
    if (isOutdated) resize();
    if (flight) {
      flight.progress = Math.min(1, flight.progress + dt / FLY_SECONDS);
      const eased = 1 - (1 - flight.progress) ** 3;
      camera.position.lerpVectors(flight.fromPosition, flight.position, eased);
      controls.target.lerpVectors(flight.fromTarget, flight.target, eased);
      if (flight.progress >= 1) flight = null;
    }
    controls.target.clamp(TARGET_MIN, TARGET_MAX);
    keepEyeClear(camera.position);
    controls.update();
  }

  /** Moves the eye off the table, and out of the rock and the sand in the tank. */
  function keepEyeClear(eye) {
    eye.y = Math.max(eye.y, LOWEST_EYE);
    const isInTank = Math.abs(eye.x) < TANK.halfWidth && Math.abs(eye.z) < TANK.halfDepth;
    if (!isInTank || eye.y > TANK.waterLevel) return;
    eye.y = Math.max(eye.y, sandHeight(eye.x, eye.z) + EYE_ROOM);
    const room = rockDistance(eye.x, eye.y, eye.z);
    if (room < EYE_ROOM)
      eye.addScaledVector(rockNormal(eye.x, eye.y, eye.z, outward), EYE_ROOM - room);
  }

  /** Draws on the whole canvas again, after something was drawn on a part of it. */
  function fillCanvas() {
    renderer.setViewport(0, 0, canvas.clientWidth, canvas.clientHeight);
  }

  function setQuality(share) {
    quality = Math.min(Math.max(share, MIN_QUALITY), 1);
    resize();
  }

  /** Chooses how many pixels to draw, given the time the card took to draw them all. */
  function fitTo(milliseconds) {
    if (milliseconds > FRAME_BUDGET) setQuality(Math.sqrt(FRAME_BUDGET / milliseconds));
  }

  /**
   * Draws fewer pixels when frames keep arriving late; and goes back if that
   * was no help, because something else holds them up.
   */
  function watchFrameTime(seconds) {
    if (!watch || seconds > LONGEST_FRAME) return;
    watch.frames++;
    watch.seconds += seconds;
    if (watch.frames < WATCH) return;

    const average = watch.seconds / watch.frames;
    watch = { frames: 0, seconds: 0 };
    if (slowBefore && average > slowBefore * (1 - WORTHWHILE)) {
      setQuality(quality + QUALITY_STEP);
      watch = null; // leave it at that
    } else if (average > SLOW_FRAME && quality > MIN_QUALITY) {
      slowBefore = average;
      setQuality(quality - QUALITY_STEP);
    } else {
      slowBefore = null;
    }
  }

  // Resized right away, the canvas would be shown empty until the next frame.
  new ResizeObserver(() => (isOutdated = true)).observe(canvas);
  controls.addEventListener('start', () => (flight = null));
  resize();
  standAt(homeView());
  controls.update();

  return { camera, controls, update, goHome, fillCanvas, fitTo, watchFrameTime };
}
