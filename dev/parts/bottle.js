/** Stage part: the room with the food jar on the table. `stage.bottle.pour()` tips it. */

import * as THREE from 'three';
import { createBottle } from '../../src/render/bottle.js';
import { createRoom, loadRoom } from '../../src/render/room.js';

export default async function setup(stage) {
  const { room: scene, glass } = stage.scenes;
  const room = createRoom(scene, glass, await loadRoom(stage.assetUrl));
  const bottle = createBottle(scene, {
    home: new THREE.Vector3(3.02, room.tableTop, 1.85),
  });
  stage.bottle = bottle;
  stage.look([3.6, 1.3, 5.2], [3.0, 0.6, 1.85]);
  return (dt) => {
    bottle.update(dt);
    room.update(dt, bottle.object.position);
  };
}
