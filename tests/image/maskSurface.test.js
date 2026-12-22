import {describe, test, assert} from 'vitest';
import {
  getSegmentSurfaceMeshes,
  isManifoldMesh,
  labelComponents
} from '../../src/image/maskSurface.js';
import {Geometry} from '../../src/image/geometry.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Point3D} from '../../src/math/point.js';
import {Matrix33} from '../../src/math/matrix.js';

/**
 * @file Tests for the production of surface meshes from masks.
 */

/**
 * Get a geometry.
 *
 * @param {number[]} dims The dimensions.
 * @param {number[]} [spacing] The spacing.
 * @param {Matrix33} [orientation] The orientation.
 * @returns {Geometry} The geometry.
 */
function getGeometry(dims, spacing = [1, 1, 1], orientation) {
  const origins = [];
  for (let k = 0; k < dims[2]; ++k) {
    origins.push(new Point3D(0, 0, k * spacing[2]));
  }
  return new Geometry(
    origins, new Size(dims), new Spacing(spacing), orientation);
}

/**
 * Get slice buffers from a list of voxels.
 *
 * @param {number[]} dims The dimensions.
 * @param {number[][]} voxels The voxel indices.
 * @returns {Record<number, Uint8Array>} The slice buffers.
 */
function getSliceBuffers(dims, voxels) {
  const buffers = {};
  for (const [i, j, k] of voxels) {
    if (typeof buffers[k] === 'undefined') {
      buffers[k] = new Uint8Array(dims[0] * dims[1]);
    }
    buffers[k][j * dims[0] + i] = 1;
  }
  return buffers;
}

/**
 * Get the signed volume of a mesh: positive if the triangles are
 * counter clockwise seen from the outside.
 *
 * @param {object} mesh The mesh.
 * @returns {number} The signed volume.
 */
function getSignedVolume(mesh) {
  const p = mesh.points;
  const t = mesh.triangles;
  let volume = 0;
  for (let i = 0; i < t.length; i += 3) {
    const a = (t[i] - 1) * 3;
    const b = (t[i + 1] - 1) * 3;
    const c = (t[i + 2] - 1) * 3;
    volume += (
      p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) -
      p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) +
      p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c])
    ) / 6;
  }
  return volume;
}

describe('image', () => {

  describe('maskSurface', () => {

    test('getSegmentSurfaceMeshes: single voxel', () => {
      const dims = [3, 3, 3];
      const meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[1, 1, 1]]), getGeometry(dims));
      assert.equal(meshes.length, 1, 'one mesh');
      const mesh = meshes[0];
      // octahedron: one point per voxel face, 8 triangles
      assert.equal(mesh.points.length, 18, '6 points');
      assert.equal(mesh.triangles.length, 24, '8 triangles');
      assert.isTrue(mesh.manifold, 'manifold');
      // 1-based indices
      assert.equal(Math.min(...mesh.triangles), 1, 'min index');
      assert.equal(Math.max(...mesh.triangles), 6, 'max index');
      // points on the voxel faces
      const expected = [
        [0.5, 1, 1],
        [1.5, 1, 1],
        [1, 0.5, 1],
        [1, 1.5, 1],
        [1, 1, 0.5],
        [1, 1, 1.5]
      ];
      const points = [];
      for (let i = 0; i < mesh.points.length; i += 3) {
        points.push(Array.from(mesh.points.subarray(i, i + 3)));
      }
      for (const point of expected) {
        assert.isTrue(
          points.some((p) => p.every((v, d) => v === point[d])),
          `has point ${point}`);
      }
      // outward triangles: positive volume, 1/6 of the voxel
      assert.closeTo(getSignedVolume(mesh), 1 / 6, 1e-6, 'volume');
    });

    test('getSegmentSurfaceMeshes: voxel at the volume border', () => {
      // padding closes the surface
      const dims = [2, 2, 2];
      const meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[0, 0, 0]]), getGeometry(dims));
      assert.equal(meshes.length, 1, 'one mesh');
      assert.isTrue(meshes[0].manifold, 'manifold');
      assert.closeTo(getSignedVolume(meshes[0]), 1 / 6, 1e-6, 'volume');
    });

    test('getSegmentSurfaceMeshes: 2x2x2 cube', () => {
      const dims = [4, 4, 4];
      const voxels = [];
      for (let k = 1; k < 3; ++k) {
        for (let j = 1; j < 3; ++j) {
          for (let i = 1; i < 3; ++i) {
            voxels.push([i, j, k]);
          }
        }
      }
      const meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, voxels), getGeometry(dims));
      assert.equal(meshes.length, 1, 'one mesh');
      // one point per outside voxel face
      assert.equal(meshes[0].points.length / 3, 24, '24 points');
      assert.isTrue(meshes[0].manifold, 'manifold');
      assert.isAbove(getSignedVolume(meshes[0]), 0, 'outward');
    });

    test('getSegmentSurfaceMeshes: spacing and orientation', () => {
      const dims = [3, 3, 3];
      const spacing = [0.5, 2, 3];
      const meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[1, 1, 1]]), getGeometry(dims, spacing));
      const voxelVolume = spacing[0] * spacing[1] * spacing[2];
      assert.closeTo(
        getSignedVolume(meshes[0]), voxelVolume / 6, 1e-5, 'volume');
      // world x of the voxel x faces
      const xs = [];
      for (let i = 0; i < meshes[0].points.length; i += 3) {
        xs.push(meshes[0].points[i]);
      }
      assert.closeTo(Math.min(...xs), 0.25, 1e-6, 'min x');
      assert.closeTo(Math.max(...xs), 0.75, 1e-6, 'max x');

      // negative determinant orientation: still outward
      const flipped = getGeometry(
        dims, [1, 1, 1], new Matrix33([1, 0, 0, 0, 1, 0, 0, 0, -1]));
      const flippedMeshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[1, 1, 1]]), flipped);
      assert.closeTo(
        getSignedVolume(flippedMeshes[0]), 1 / 6, 1e-6, 'flipped volume');
    });

    test('getSegmentSurfaceMeshes: uneven slice spacing', () => {
      // slices at z = 0, 1, 3, 6 (mean spacing 2)
      const dims = [3, 3, 4];
      const zs = [0, 1, 3, 6];
      const geometry = new Geometry(
        zs.map((z) => new Point3D(0, 0, z)), new Size(dims),
        new Spacing([1, 1, 2]));
      const meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[1, 1, 2]]), geometry);
      assert.equal(meshes.length, 1, 'one mesh');
      const z = meshes[0].points.filter((_v, i) => i % 3 === 2);
      // between the slice origins: (1 + 3) / 2 and (3 + 6) / 2
      assert.closeTo(Math.min(...z), 2, 1e-6, 'min z');
      assert.closeTo(Math.max(...z), 4.5, 1e-6, 'max z');
      assert.isTrue(z.some((v) => Math.abs(v - 3) < 1e-6),
        'slice origin z');
      assert.isTrue(getSignedVolume(meshes[0]) > 0, 'outward');
      // border slice: extrapolated with the last step
      const last = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[1, 1, 3]]), geometry);
      const lastZ = last[0].points.filter((_v, i) => i % 3 === 2);
      assert.closeTo(Math.max(...lastZ), 7.5, 1e-6, 'extrapolated z');
    });

    test('getSegmentSurfaceMeshes: tilted slices', () => {
      // slice origins shifted along y (gantry tilt)
      const dims = [3, 3, 3];
      const geometry = new Geometry(
        [0, 1, 2].map((k) => new Point3D(0, k * 0.5, k)), new Size(dims),
        new Spacing([1, 1, 1]));
      const meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[1, 1, 2]]), geometry);
      const p = meshes[0].points;
      // point on slice 2 at (1.5, 1, 2): y = 1 + 2 * 0.5
      let found = false;
      for (let i = 0; i < p.length; i += 3) {
        if (Math.abs(p[i] - 1.5) < 1e-6 && Math.abs(p[i + 1] - 2) < 1e-6 &&
          Math.abs(p[i + 2] - 2) < 1e-6) {
          found = true;
        }
      }
      assert.isTrue(found, 'tilted point');
    });

    test('getSegmentSurfaceMeshes: connected components', () => {
      const dims = [6, 3, 3];
      // separate blobs
      let meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[0, 1, 1], [4, 1, 1]]), getGeometry(dims));
      assert.equal(meshes.length, 2, 'two blobs: two meshes');
      assert.deepEqual(meshes[0].sliceRange, [1, 1], 'blob slice range');
      // corner contact: one 26-connected component, with two shells
      meshes = getSegmentSurfaceMeshes(
        getSliceBuffers(dims, [[0, 0, 0], [1, 1, 1]]), getGeometry(dims));
      assert.equal(meshes.length, 1, 'corner contact: one mesh');
      assert.isTrue(meshes[0].manifold, 'corner contact: manifold');
      assert.deepEqual(meshes[0].sliceRange, [0, 1],
        'corner contact: slice range');
      // no voxel
      meshes = getSegmentSurfaceMeshes({}, getGeometry(dims));
      assert.equal(meshes.length, 0, 'no voxel: no mesh');
    });

    test('getSegmentSurfaceMeshes: random masks', () => {
      // deterministic pseudo random generator
      let seed = 12345;
      const random = () => {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        return seed / 2147483648;
      };
      const dims = [6, 6, 6];
      for (let r = 0; r < 50; ++r) {
        const voxels = [];
        for (let k = 0; k < dims[2]; ++k) {
          for (let j = 0; j < dims[1]; ++j) {
            for (let i = 0; i < dims[0]; ++i) {
              if (random() < 0.45) {
                voxels.push([i, j, k]);
              }
            }
          }
        }
        const meshes = getSegmentSurfaceMeshes(
          getSliceBuffers(dims, voxels), getGeometry(dims));
        for (const mesh of meshes) {
          assert.isTrue(mesh.manifold, `mask ${r}: manifold`);
          assert.isAbove(getSignedVolume(mesh), 0, `mask ${r}: outward`);
        }
      }
    });

    test('labelComponents', () => {
      const dims = [3, 3, 1];
      // rows: 101, 001, 010
      const mask = Uint8Array.from('101001010', Number);
      const {labels, boxes} = labelComponents(mask, dims);
      assert.equal(boxes.length, 2, 'two components');
      assert.equal(labels[0], 1, 'first label');
      assert.equal(labels[2], 2, 'second label');
      assert.equal(labels[5], 2, 'side neighbour');
      assert.equal(labels[7], 2, 'diagonal neighbour');
      assert.deepEqual(boxes[1].min, [1, 0, 0], 'second box min');
      assert.deepEqual(boxes[1].max, [2, 2, 0], 'second box max');
    });

    test('isManifoldMesh', () => {
      // tetrahedron
      const tetrahedron = [1, 3, 2, 1, 2, 4, 1, 4, 3, 2, 3, 4];
      assert.isTrue(isManifoldMesh(tetrahedron), 'tetrahedron');
      // open: one triangle missing
      assert.isFalse(
        isManifoldMesh(tetrahedron.slice(0, 9)), 'open tetrahedron');
      // two tetrahedra sharing a point
      const shared = tetrahedron.concat(
        [1, 6, 5, 1, 5, 7, 1, 7, 6, 5, 6, 7]);
      assert.isFalse(isManifoldMesh(shared), 'shared point');
      assert.isFalse(isManifoldMesh([]), 'empty');
    });

  });

});
