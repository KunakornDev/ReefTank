/**
 * Taps. A tap on the food jar feeds; a tap on an animal, a coral or an alga
 * reports its scientific name; two quick taps on nothing bring the whole tank
 * back into view.
 */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { rockDistance } from '../sim/terrain.js';
import { SCIENTIFIC_NAMES } from './cast.js';

/** A press that moves less than this many pixels, for less than this long, is a tap. */
const TAP_SLOP = 9;
const TAP_MILLISECONDS = 500;
const DOUBLE_TAP_MILLISECONDS = 350;
/** How far from an animal, in pixels, a tap may land and still count. */
const FINGER_RADIUS = 24;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const projected = new THREE.Vector3();
const probe = new THREE.Vector3();

/**
 * @param {object} options
 * @param {HTMLCanvasElement} options.canvas
 * @param {THREE.Camera} options.camera
 * @param {() => object} options.getLife
 * @param {THREE.Object3D} options.bottleTarget   what a tap on the jar hits
 * @param {Array} options.scenery                 `{ sciName, position, radius }` spheres
 * @param {object} options.on                     `bottle()`, `name({ sciName, anchor })`, `nothing()`, `home()`
 */
export function createPicker({ canvas, camera, getLife, bottleTarget, scenery, on }) {
  /** True if rock stands between the camera and a point inside the tank. */
  function hiddenByRock(point) {
    for (let step = 1; step < 24; step++) {
      probe.lerpVectors(camera.position, point, step / 24);
      const insideTank = Math.abs(probe.x) < TANK.halfWidth && Math.abs(probe.z) < TANK.halfDepth;
      if (
        insideTank &&
        probe.distanceTo(point) > 0.14 &&
        rockDistance(probe.x, probe.y, probe.z) < 0
      ) {
        return true;
      }
    }
    return false;
  }

  /** The animal under the finger, judged on screen so that small ones are still easy to hit. */
  function animalAt(x, y, width, height) {
    let best = null;
    let bestMiss = FINGER_RADIUS;
    const pixelsPerUnit = height / 2 / Math.tan((camera.fov * Math.PI) / 360);

    for (const animal of getLife().animals) {
      const { position } = animal.view;
      projected.copy(position).project(camera);
      if (projected.z > 1) continue;
      const dx = (projected.x * 0.5 + 0.5) * width - x;
      const dy = (0.5 - projected.y * 0.5) * height - y;
      const bodyRadius =
        ((animal.length * 0.4) / camera.position.distanceTo(position)) * pixelsPerUnit;
      const miss = Math.hypot(dx, dy) - bodyRadius;
      if (miss < bestMiss && !hiddenByRock(position)) {
        bestMiss = miss;
        best = animal;
      }
    }
    return best && { animal: best, miss: bestMiss };
  }

  /** The nearest named piece of scenery that the tap's ray passes through. */
  function sceneryAt() {
    let best = null;
    let bestDistance = Infinity;
    for (const item of scenery) {
      const offAxis = raycaster.ray.distanceSqToPoint(item.position);
      if (offAxis > item.radius * item.radius) continue;
      const distance =
        camera.position.distanceTo(item.position) - Math.sqrt(item.radius * item.radius - offAxis);
      raycaster.ray.at(distance, probe);
      if (distance < bestDistance && !hiddenByRock(probe.clone())) {
        bestDistance = distance;
        best = item;
      }
    }
    return best;
  }

  let lastEmptyTap = -Infinity;

  function tap(x, y, width, height) {
    pointer.set((x / width) * 2 - 1, 1 - (y / height) * 2);
    raycaster.setFromCamera(pointer, camera);

    const jar = raycaster.intersectObject(bottleTarget)[0];
    const hit = animalAt(x, y, width, height);
    const animalInFront =
      hit && jar && camera.position.distanceTo(hit.animal.view.position) < jar.distance;
    if (jar && !animalInFront) {
      on.bottle();
      return;
    }

    const still = sceneryAt();
    // A near miss on an animal gives way to scenery hit squarely.
    if (hit && !(still && hit.miss > 7)) {
      const { animal } = hit;
      on.name({
        sciName: SCIENTIFIC_NAMES[animal.species],
        anchor: (out) =>
          out.copy(animal.view.position).setY(animal.view.position.y + animal.length * 0.4 + 0.1),
      });
      return;
    }
    if (still) {
      on.name({
        sciName: still.sciName,
        anchor: (out) => out.copy(still.position).setY(still.position.y + still.radius * 0.75),
      });
      return;
    }

    on.nothing();
    const now = performance.now();
    if (now - lastEmptyTap < DOUBLE_TAP_MILLISECONDS) on.home();
    lastEmptyTap = now;
  }

  let press = null;
  canvas.addEventListener('pointerdown', (event) => {
    press = event.isPrimary ? { x: event.clientX, y: event.clientY, at: performance.now() } : null;
  });
  canvas.addEventListener('pointerup', (event) => {
    if (!press) return;
    const moved = Math.hypot(event.clientX - press.x, event.clientY - press.y);
    const held = performance.now() - press.at;
    press = null;
    if (moved > TAP_SLOP || held > TAP_MILLISECONDS) return;
    const bounds = canvas.getBoundingClientRect();
    tap(event.clientX - bounds.left, event.clientY - bounds.top, bounds.width, bounds.height);
  });

  return { tap };
}
