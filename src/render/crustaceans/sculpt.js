/**
 * A sculpting kit for the jointed animals.
 *
 * A crustacean is a suit of stiff armour pieces that turn on joints. Here every
 * piece is a tube modelled along the +Z axis of the bone that carries it, and
 * all the pieces of one animal end up in a single skinned mesh, so the whole
 * animal costs two draw calls however many joints it has.
 */

import * as THREE from 'three';
import { TAU, lerp } from '../../util/math.js';

const SOLID = 0;
const GLASS = 1;

/** `count + 1` evenly spaced values from `from` to `to`. */
export function spread(count, from = 0, to = 1) {
  const values = [];
  for (let i = 0; i <= count; i++) values.push(lerp(from, to, i / count));
  return values;
}

/** `count` angles evenly round a full turn, starting at the top. */
export function around(count) {
  return spread(count, 0, TAU).slice(0, count);
}

/**
 * A curve through `[t, value]` points, eased between them. Used for the
 * outlines of body parts: how thick a leg is along its length, and so on.
 */
export function profile(points) {
  return (t) => {
    if (t <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      const [t1, value1] = points[i];
      if (t > t1) continue;
      const [t0, value0] = points[i - 1];
      const s = (t - t0) / (t1 - t0);
      return lerp(value0, value1, s * s * (3 - 2 * s));
    }
    return points[points.length - 1][1];
  };
}

/** A smooth hump: 1 at `centre`, fading to 0 at `width` away from it. */
export function hump(t, centre, width) {
  const x = Math.abs(t - centre) / width;
  return x >= 1 ? 0 : (1 - x * x) ** 2;
}

/**
 * Starts a sculpture. Add bones and pieces, then `build` the mesh.
 *
 * Bones are plain `THREE.Bone`s. Each keeps its resting turn in
 * `userData.rest`, which `turnJoint` in joints.js poses it from.
 */
export function createSculpture() {
  const bones = [];
  const positions = [];
  const normals = [];
  const colors = [];
  const thinOffsets = [];
  const skinIndices = [];
  const skinWeights = [];
  const faces = [[], []];

  const toRest = new THREE.Matrix4();
  const mirrorX = new THREE.Matrix4().makeScale(-1, 1, 1);
  const centre = new THREE.Vector3();
  const point = new THREE.Vector3();
  const offset = new THREE.Vector2();
  const color = new THREE.Color();
  const edgeA = new THREE.Vector3();
  const edgeB = new THREE.Vector3();
  const corner = new THREE.Vector3();
  const binding = { bone: null, next: null, blend: 0 };

  /**
   * Adds a joint.
   *
   * @param {THREE.Bone|null} parent  the bone it hangs from; null for the first bone
   * @param {number[]} at    its place in the parent's space
   * @param {number[]} turn  its resting turn as XYZ Euler angles
   */
  function bone(parent, at = [0, 0, 0], turn = [0, 0, 0]) {
    const joint = new THREE.Bone();
    joint.position.fromArray(at);
    joint.rotation.fromArray(turn);
    joint.userData.rest = joint.quaternion.clone();
    joint.userData.index = bones.length;
    bones.push(joint);
    if (parent) parent.add(joint);
    return joint;
  }

  /**
   * Adds a tube: rings of points threaded on a spine.
   *
   * @param {THREE.Bone} carrier  the bone the piece is modelled on and moves with
   * @param {object} shape
   * @param {number[]} shape.stations  where the rings sit, as values of `t`; they must run toward +Z
   * @param {number[]} shape.angles    where the points of a ring sit: radians from +Y toward +X
   * @param {Function} shape.section   `(t, angle, offset)` sets the point's offset from the ring's centre
   * @param {Function} [shape.spine]   `(t, centre)` sets the ring's centre; default: `t` along +Z
   * @param {Function} shape.paint     `(t, angle, color)` sets the colour; may return an opacity
   * @param {boolean} [shape.glass]    see-through chitin, drawn after the solid parts
   * @param {boolean} [shape.thin]     a part so thin that it must be kept visible from afar
   * @param {boolean} [shape.mirror]   build the mirror image across the bone's YZ plane
   * @param {THREE.Matrix4} [shape.frame]  extra placement of the piece on its bone
   * @param {Function} [shape.skin]    `(t, binding)` binds a ring to other bones, for bendy parts
   */
  function tube(carrier, shape) {
    const { stations, angles, section, paint } = shape;
    const { spine, frame, skin, glass = false, thin = false, mirror = false } = shape;

    carrier.updateWorldMatrix(true, false);
    toRest.copy(carrier.matrixWorld);
    if (mirror) toRest.multiply(mirrorX);
    if (frame) toRest.multiply(frame);

    const first = positions.length / 3;
    const columns = angles.length;
    for (const t of stations) {
      if (spine) spine(t, centre.set(0, 0, 0));
      else centre.set(0, 0, t);

      binding.bone = carrier;
      binding.next = null;
      binding.blend = 0;
      if (skin) skin(t, binding);

      for (const angle of angles) {
        section(t, angle, offset.set(0, 0));
        point.set(centre.x + offset.x, centre.y + offset.y, centre.z).applyMatrix4(toRest);
        positions.push(point.x, point.y, point.z);
        normals.push(0, 0, 0);

        const opacity = paint(t, angle, color.setRGB(1, 1, 1)) ?? 1;
        colors.push(color.r, color.g, color.b, opacity);

        if (thin) {
          corner.copy(centre).applyMatrix4(toRest);
          thinOffsets.push(point.x - corner.x, point.y - corner.y, point.z - corner.z);
        } else {
          thinOffsets.push(0, 0, 0);
        }

        const nextIndex = binding.next ? binding.next.userData.index : 0;
        skinIndices.push(binding.bone.userData.index, nextIndex, 0, 0);
        skinWeights.push(1 - binding.blend, binding.blend, 0, 0);
      }
    }

    // Two triangles per patch of the grid; a mirrored piece is wound the other way.
    const list = faces[glass ? GLASS : SOLID];
    const start = list.length;
    for (let ring = 0; ring < stations.length - 1; ring++) {
      for (let column = 0; column < columns; column++) {
        const a = first + ring * columns + column;
        const b = a + columns;
        const c = first + ring * columns + ((column + 1) % columns);
        const d = c + columns;
        if (mirror) list.push(a, c, b, b, c, d);
        else list.push(a, b, c, b, d, c);
      }
    }
    smoothNormals(list, start, first, stations.length * columns);
  }

  /** Gives every vertex of a new piece the average normal of the faces round it. */
  function smoothNormals(list, start, first, count) {
    for (let i = start; i < list.length; i += 3) {
      corner.fromArray(positions, list[i] * 3);
      edgeA.fromArray(positions, list[i + 1] * 3).sub(corner);
      edgeB.fromArray(positions, list[i + 2] * 3).sub(corner);
      edgeA.cross(edgeB);
      for (let k = 0; k < 3; k++) {
        const n = list[i + k] * 3;
        normals[n] += edgeA.x;
        normals[n + 1] += edgeA.y;
        normals[n + 2] += edgeA.z;
      }
    }
    for (let i = first; i < first + count; i++) {
      corner.fromArray(normals, i * 3);
      if (corner.lengthSq() < 1e-20) corner.set(0, 1, 0);
      corner.normalize().toArray(normals, i * 3);
    }
  }

  /**
   * Finishes the sculpture.
   *
   * @param {THREE.Material} solid  material of the opaque pieces
   * @param {THREE.Material} [glass]  material of the see-through pieces
   * @returns {THREE.SkinnedMesh} bound to the bones; add it and the first bone to the same parent
   */
  function build(solid, glass) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
    geometry.setAttribute('thinOffset', new THREE.Float32BufferAttribute(thinOffsets, 3));
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));

    const hasGlass = glass && faces[GLASS].length > 0;
    geometry.setIndex(hasGlass ? faces[SOLID].concat(faces[GLASS]) : faces[SOLID]);
    if (hasGlass) {
      geometry.addGroup(0, faces[SOLID].length, SOLID);
      geometry.addGroup(faces[SOLID].length, faces[GLASS].length, GLASS);
    }

    const mesh = new THREE.SkinnedMesh(geometry, hasGlass ? [solid, glass] : solid);
    bones[0].updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    // The bones carry the animal about, so the mesh's own bounds mean nothing.
    mesh.frustumCulled = false;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  return { bone, tube, build };
}
