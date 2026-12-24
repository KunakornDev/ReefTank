/** Stage part: the room with the food jar on the table. `stage.bottle.pour()` tips it. */

import * as THREE from 'three';
import { createBottle } from '../../src/render/bottle.js';
import { createEnvironment } from '../../src/render/environment.js';
import { createRoom } from '../../src/render/room.js';

export default function setup(stage) {
  stage.scene.background = null;
  const environment = createEnvironment(stage.renderer);
  const room = createRoom(stage.scene, environment);
  const bottle = createBottle(stage.scene, {
    home: new THREE.Vector3(3.02, room.tableTop, 1.85),
    environment,
  });
  stage.bottle = bottle;
  stage.look([3.6, 1.3, 5.2], [3.0, 0.6, 1.85]);
  return (dt) => {
    room.update(dt);
    bottle.update(dt);
  };
}
