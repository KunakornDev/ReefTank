/** Stage part: the room, the table and the glass tank around the stage's water. */

import * as THREE from 'three';
import { createEnvironment } from '../../src/render/environment.js';
import { createRoom } from '../../src/render/room.js';

export default function setup(stage) {
  stage.scene.background = null;
  const environment = createEnvironment(stage.renderer);
  const room = createRoom(stage.scene, environment);
  stage.look([1.6, 4.1, 12], [0.45, 2.95, 0]);
  stage.room = room;
  stage.THREE = THREE;
  return (dt) => room.update(dt);
}
