/**
 * Draws the tank as light really brings it to the eye: the room, then what
 * stands in the water, once through each pane that faces the viewer and with
 * it its images in the panes beside, then the glass over it all.
 *
 * What is seen through one pane does not fit what is seen through the next,
 * just as in a real tank when one looks at its corner. So every pane first
 * marks its part of the screen in the stencil, and the tank is drawn only
 * where the mark is.
 */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TANK } from '../config.js';
import { FACES, WATER_INDEX, facesTowards, mirrorIn } from '../optics.js';
import { SEEN_GLSL, behindGlass, openFace, waterUniforms } from './water.js';

const { halfWidth, halfDepth, waterLevel, glassThickness } = TANK;

/** The panes reach this far below the sand. */
const FOOT = 0.08;
/**
 * What shows where neither the tank nor an image of it does: up in a corner
 * the blue of the film, mirrored twice, and along the rim dark glass, edge on.
 */
const BEHIND_GLSL = /* glsl */ `
  varying vec3 vPlace;
  void main() {
    bool isRim = abs(vPlace.x) > ${(halfWidth - 0.15).toFixed(2)} && vPlace.y < 4.5 || vPlace.y < 0.15;
    gl_FragColor = vec4(isRim ? vec3(0.014, 0.022, 0.021) : vec3(0.017, 0.062, 0.166), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/** The part of the screen that is a face of the water: seen from outside, and only there. */
function createMark(face, number) {
  const width = 2 * (halfWidth + glassThickness);
  const depth = 2 * (halfDepth + glassThickness);
  const tall = waterLevel + FOOT;
  const pane = (wide) => new THREE.PlaneGeometry(wide, tall).translate(0, waterLevel - tall / 2, 0);
  const shapes = {
    front: () => pane(width),
    left: () => pane(depth).rotateY(-Math.PI / 2),
    right: () => pane(depth).rotateY(Math.PI / 2),
    top: () => new THREE.PlaneGeometry(2 * halfWidth, 2 * halfDepth).rotateX(-Math.PI / 2),
  };
  const mark = new THREE.Mesh(
    shapes[face.name]().translate(...face.normal.map((n) => n * face.at)),
    new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying vec3 vPlace;
        void main() {
          vPlace = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: BEHIND_GLSL,
      // Beside the tank one looks through two panes, into the room.
      colorWrite: face.name === 'front' || face.name === 'top',
      depthWrite: false,
      stencilWrite: true,
      stencilRef: number,
      stencilFunc: THREE.AlwaysStencilFunc,
      stencilZPass: THREE.ReplaceStencilOp,
    }),
  );
  mark.renderOrder = 10; // when all that may stand before the pane is there
  mark.matrixAutoUpdate = false;
  return mark;
}

/**
 * Wipes from the marked parts of the screen how far away things are. What is
 * in the water seems nearer to the pane, or higher, than it is: at a slant the
 * sand would vanish in the table.
 */
function createWipe() {
  const wipe = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      colorWrite: false,
      depthFunc: THREE.AlwaysDepth,
      stencilWrite: true,
      stencilWriteMask: 0,
      stencilRef: 0,
      stencilFunc: THREE.NotEqualStencilFunc,
      vertexShader: 'void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }',
      fragmentShader: 'void main() { gl_FragColor = vec4(1.0); }',
    }),
  );
  wipe.frustumCulled = false;
  wipe.renderOrder = 11; // after the marks
  return wipe;
}

/** The black joints between the panes, which show at the edges of the front one. */
function createJoints() {
  const upright = (side) =>
    new THREE.PlaneGeometry(glassThickness, waterLevel + FOOT).translate(
      side * (halfWidth + glassThickness / 2),
      (waterLevel - FOOT) / 2,
      halfDepth,
    );
  const lying = new THREE.PlaneGeometry(2 * halfWidth, FOOT).translate(0, -FOOT / 2, halfDepth);
  const geometry = mergeGeometries([upright(-1), upright(1), lying]);
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime, uLevel;
      ${SEEN_GLSL}
      void main() {
        gl_Position = projectionMatrix * viewMatrix * vec4(seenInTank(position).xyz, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      void main() {
        gl_FragColor = vec4(0.014, 0.022, 0.021, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const joints = new THREE.Mesh(geometry, behindGlass(material));
  joints.frustumCulled = false;
  Object.assign(joints.userData, { box: new THREE.Box3(), isFine: true });
  return joints;
}

/**
 * Mirrored shapes turn their backs to the viewer. three.js cannot know that
 * these are mirrored, as only the shaders do it; so its orders about which
 * side is the front are turned round on their way to the card.
 */
function createFlip(gl) {
  const frontFace = gl.frontFace.bind(gl);
  let isFlipped = false;
  let asked = gl.CCW;
  const pass = () => frontFace((asked === gl.CCW) !== isFlipped ? gl.CCW : gl.CW);
  gl.frontFace = (mode) => {
    asked = mode;
    pass();
  };
  return (flipped) => {
    if (flipped === isFlipped) return;
    isFlipped = flipped;
    pass();
  };
}

const AS_IT_IS = { scale: [1, 1, 1], shift: [0, 0, 0] };
const alongNormal = ({ normal }, [x, y, z]) => normal[0] * x + normal[1] * y + normal[2] * z;

/** How far apart two opposite sides of the water are, seen through this face. */
const DEPTHS = { front: 2 * halfDepth, left: 2 * halfWidth, right: 2 * halfWidth, top: waterLevel };

/**
 * How near to a mirror things must be to show in it. Whoever looks nearly along
 * a pane sees in it no more than what stands beside it.
 */
function reachOf(mirror, face, eye) {
  const beside = mirror.at - alongNormal(mirror, eye);
  const before = alongNormal(face, eye) - face.at;
  const slant = beside / Math.hypot(beside, before) / WATER_INDEX;
  return (DEPTHS[face.name] * slant) / Math.sqrt(1 - slant * slant) + 0.15;
}

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {{ room: THREE.Scene, tank: THREE.Scene, glass: THREE.Scene }} scenes
 */
export function createPanes(renderer, { room, tank, glass }) {
  const flip = createFlip(renderer.getContext());
  const { uFace, uMirrorScale, uMirrorShift } = waterUniforms;
  renderer.autoClear = false;
  FACES.forEach((face, index) => room.add(createMark(face, index + 1)));
  room.add(createWipe());
  tank.add(createJoints());

  /** Leaves out what a mirror does not show, by the box that things say they are in. */
  function showOnly(isShown) {
    tank.traverse((object) => {
      if (object.userData.box) object.visible = isShown(object.userData);
    });
  }

  function drawTank(camera, { scale, shift } = AS_IT_IS) {
    uMirrorScale.value.fromArray(scale);
    uMirrorShift.value.fromArray(shift);
    flip(scale !== AS_IT_IS.scale);
    renderer.render(tank, camera);
    flip(false);
  }

  function drawMirrors(camera, face, eye) {
    for (const name of face.mirrors) {
      const mirror = FACES.find((each) => each.name === name);
      // From beside the tank one does not see the inner side of the nearest pane.
      if (alongNormal(mirror, eye) >= mirror.at) continue;
      const nearest = mirror.at - reachOf(mirror, face, eye);
      const axis = mirror.normal.findIndex(Boolean);
      const [side, sign] = mirror.normal[axis] > 0 ? ['max', 1] : ['min', -1];
      showOnly(({ box, isFine }) => {
        const reach = box[side].getComponent(axis) * sign;
        return reach > nearest && !isFine;
      });
      drawTank(camera, mirrorIn(mirror));
    }
    showOnly(() => true);
  }

  return {
    draw(camera) {
      renderer.clear();
      renderer.render(room, camera);

      const eye = camera.position.toArray();
      const faces = facesTowards(eye);
      if (faces.length === 0) {
        // In the water there is no pane to look through.
        openFace(0);
        uFace.value.set(0, 0, 0, 0);
        drawTank(camera);
      }
      for (const face of faces) {
        openFace(FACES.indexOf(face) + 1);
        uFace.value.set(...face.normal, face.at);
        drawTank(camera);
        drawMirrors(camera, face, eye);
      }
      renderer.render(glass, camera);
    },
  };
}
