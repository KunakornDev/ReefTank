/**
 * The shadows under the lamp.
 *
 * Nearly all of them belong to things that stand still, so those are drawn
 * once and kept. From then on a frame only copies them and adds the shadows of
 * what moves, for less than half of the work.
 */

import * as THREE from 'three';

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {THREE.Scene} scene
 * @param {THREE.DirectionalLight} lamp  the one light that casts shadows
 */
export function createShadows(renderer, scene, lamp) {
  const gl = renderer.getContext();
  const { x: width, y: height } = lamp.shadow.mapSize;
  const framebufferOf = (map) => renderer.properties.get(map).__webglFramebuffer;

  let kept = null; // the shadows of all that stands still, once they are drawn
  let still = []; // what casts them

  // three.js empties the shadow map before it draws the first shadow. This
  // thing has none to cast, but it comes first, and so it is where the kept
  // shadows are put back.
  const first = new THREE.Mesh(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3()]),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
  );
  first.castShadow = true;
  first.frustumCulled = false;
  first.onBeforeShadow = () => {
    if (!kept) return;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, framebufferOf(kept));
    gl.blitFramebuffer(0, 0, width, height, 0, 0, width, height, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, framebufferOf(lamp.shadow.map));
  };
  scene.add(first);

  return {
    /**
     * Draws the shadows of everything but `moving` and keeps them. Call it
     * again when something that stood still has been put elsewhere.
     *
     * @param {THREE.Object3D[]} moving
     * @param {THREE.Camera} camera
     */
    keep(moving, camera) {
      for (const object of still) object.castShadow = true;
      const isMoving = new Set([first]);
      for (const object of moving) object.traverse((part) => isMoving.add(part));
      const casters = [];
      scene.traverse((object) => {
        if (object.isMesh && object.castShadow) casters.push(object);
      });
      const movers = casters.filter((object) => isMoving.has(object));
      still = casters.filter((object) => !isMoving.has(object));

      kept?.dispose();
      kept = null;
      for (const object of movers) object.castShadow = false;
      renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera);
      kept = lamp.shadow.map;
      lamp.shadow.map = null; // three.js makes another

      for (const object of movers) object.castShadow = true;
      for (const object of still) object.castShadow = false;
      renderer.shadowMap.needsUpdate = true;
    },
  };
}
