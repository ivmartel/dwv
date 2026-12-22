import {describe, test, assert} from 'vitest';
import {Point3D} from '../../src/math/point.js';
import {Index} from '../../src/math/index.js';
import {Matrix33} from '../../src/math/matrix.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Geometry} from '../../src/image/geometry.js';
import {Image} from '../../src/image/image.js';
import {RescaleSlopeAndIntercept} from '../../src/image/rsi.js';
import {
  getIteratorValues,
  getSliceIterator,
  getSlabIterator
} from '../../src/image/iterator.js';
import {
  getSliceLayout,
  projectSlab
} from '../../src/image/slabProjection.js';
import {getSlabRange, projectSlabValue} from '../../src/image/slab.js';

/**
 * @file Tests for the 'image/slabProjection.js' file.
 */

/**
 * Reference slab projection: one {@link getSliceIterator} per slice the
 * slab touches, each output pixel projected on its own with the scalar
 * {@link projectSlabValue} (interpolated edges, weighted mean).
 *
 * @param {Image} image The image.
 * @param {Index} index The current index.
 * @param {boolean} isRescaled Flag for rescaled values.
 * @param {Matrix33} viewOrientation The view orientation.
 * @param {number} halfExtent The half extent, in slices.
 * @param {string} mode The projection mode.
 * @returns {number[]} The projected values.
 */
function referenceProjection(
  image, index, isRescaled, viewOrientation, halfExtent, mode) {
  const size = image.getGeometry().getSize();
  const dirMax2Index = viewOrientation.getColAbsMax(2).index;
  const posValues = index.getValues();
  const range = getSlabRange(
    posValues[dirMax2Index], halfExtent, size.get(dirMax2Index));
  const slices = new Map();
  for (let k = Math.floor(range.start); k <= Math.ceil(range.end); ++k) {
    const sliceValues = posValues.slice();
    sliceValues[dirMax2Index] = k;
    slices.set(k, getIteratorValues(getSliceIterator(
      image, new Index(sliceValues), isRescaled, viewOrientation)));
  }
  const length = slices.values().next().value.length;
  const res = [];
  for (let i = 0; i < length; ++i) {
    res.push(projectSlabValue(mode, range, (k) => slices.get(k)[i]));
  }
  return res;
}

/**
 * Check that two lists of values are equal, up to floating point
 * precision (the projection and the reference do not sum in the same
 * order).
 *
 * @param {ArrayLike<number>} actual The actual values.
 * @param {number[]} expected The expected values.
 * @param {string} msg The message.
 */
function assertValuesClose(actual, expected, msg) {
  assert.equal(actual.length, expected.length, msg);
  for (let i = 0; i < expected.length; ++i) {
    const tolerance = 1e-9 * Math.max(1, Math.abs(expected[i]));
    assert.ok(Math.abs(actual[i] - expected[i]) <= tolerance,
      `${msg} [${i}]: ${actual[i]} != ${expected[i]}`);
  }
}

/**
 * Get a view orientation matrix from its column, row and normal axes.
 *
 * @param {number[]} axes The image axes of the view column, row and
 *   normal directions, for ex [0, 2, 1] for coronal (xzy).
 * @returns {Matrix33} The matrix.
 */
function getOrientation(axes) {
  const values = new Array(9).fill(0);
  for (let j = 0; j < 3; ++j) {
    values[axes[j] * 3 + j] = 1;
  }
  return new Matrix33(values);
}

const orientations = {
  xyz: [0, 1, 2],
  yxz: [1, 0, 2],
  yzx: [1, 2, 0],
  zyx: [2, 1, 0],
  xzy: [0, 2, 1],
  zxy: [2, 0, 1]
};

/**
 * Build a synthetic, non cubic, pseudo random monochrome image.
 *
 * @param {number[]} dims The x, y, z sizes.
 * @param {number} [nVolumes] The number of volumes (4D if > 1).
 * @returns {Image} The image.
 */
function getRandomImage(dims, nVolumes = 1) {
  const volumeIds = [];
  for (let v = 0; v < nVolumes; ++v) {
    volumeIds.push({id: {
      source: 'DiffusionBValue',
      value: v * 100,
      tagKey: '00189087',
      unit: 'unit.smm2'
    }});
  }
  const geometry = new Geometry(
    [new Point3D(0, 0, 0)], new Size([dims[0], dims[1], 1]),
    new Spacing([1, 1, 1]), undefined,
    nVolumes > 1 ? volumeIds[0] : undefined);
  for (let k = 1; k < dims[2]; ++k) {
    geometry.appendOrigin(new Point3D(0, 0, k), k,
      nVolumes > 1 ? volumeIds[0].id.value : undefined);
  }
  for (let v = 1; v < nVolumes; ++v) {
    geometry.appendFrame(new Point3D(0, 0, 0), volumeIds[v]);
    for (let k = 1; k < dims[2]; ++k) {
      geometry.appendOrigin(new Point3D(0, 0, k), k, volumeIds[v].id.value);
    }
  }
  const length = dims[0] * dims[1] * dims[2] * nVolumes;
  const buffer = new Int16Array(length);
  // simple deterministic pseudo random generator
  let seed = 12345;
  for (let i = 0; i < length; ++i) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    buffer[i] = (seed % 2001) - 1000;
  }
  const image = new Image(geometry, buffer);
  image.setMeta({BitsStored: 16});
  return image;
}

/**
 * Check projectSlab (and getSlabIterator) against the reference for
 * every mode, orientation and a set of centre positions and half
 * extents (edges on slices, halfway between slices and at other
 * fractions).
 *
 * @param {Image} image The image.
 * @param {boolean} isRescaled Flag for rescaled values.
 * @param {number[]} [extra] The index values above 3D.
 */
function checkAgainstReference(image, isRescaled, extra = []) {
  const size = image.getGeometry().getSize();
  for (const [name, axes] of Object.entries(orientations)) {
    const orientation = getOrientation(axes);
    const normalSize = size.get(axes[2]);
    for (const mode of ['mip', 'minip', 'mean']) {
      // centred, clipped at the first and last slice, full volume
      const centres = [0, Math.floor(normalSize / 2), normalSize - 1];
      for (const centre of centres) {
        for (const halfExtent of [1, 1.5, 2, 2.5, 0.75, 1.3, normalSize]) {
          const values = [1, 2, 1, ...extra];
          values[axes[2]] = centre;
          const index = new Index(values);
          const expected = referenceProjection(
            image, index, isRescaled, orientation, halfExtent, mode);
          const msg = `${name} ${mode} centre ${centre} ` +
            `half extent ${halfExtent} rescaled ${isRescaled} ` +
            `extra ${extra}`;
          const actual = projectSlab(
            image, index, isRescaled, orientation, halfExtent, mode);
          assertValuesClose(actual, expected, msg);
          const iterValues = getIteratorValues(getSlabIterator(
            image, index, isRescaled, orientation, halfExtent, mode));
          assertValuesClose(iterValues, expected, `iterator ${msg}`);
        }
      }
    }
  }
}

describe('image', () => {

  /**
   * Tests for {@link getSliceLayout}: same output order as
   * {@link getSliceIterator}.
   */
  test('getSliceLayout matches getSliceIterator order', () => {
    const image = getRandomImage([5, 4, 6]);
    const buffer = image.getBuffer();
    for (const [name, axes] of Object.entries(orientations)) {
      const orientation = getOrientation(axes);
      const values = [1, 2, 3];
      const index = new Index(values);
      const layout = getSliceLayout(image, index, orientation);
      const fromLayout = [];
      for (let b = 0; b < layout.outerCount; ++b) {
        for (let a = 0; a < layout.innerCount; ++a) {
          fromLayout.push(buffer[layout.start +
            b * layout.outerStride + a * layout.innerStride]);
        }
      }
      const expected = getIteratorValues(
        getSliceIterator(image, index, false, orientation));
      assert.deepEqual(fromLayout, expected, name);
    }
  });

  /**
   * Tests for {@link projectSlab} against the per pixel reference.
   */
  test('projectSlab equals the reference, raw values', () => {
    const image = getRandomImage([5, 4, 6]);
    checkAgainstReference(image, false);
    // rescaled flag with an identity rsi
    checkAgainstReference(image, true);
  });

  test('projectSlab equals the reference, constant rsi', () => {
    // positive slope, non integer
    const image = getRandomImage([5, 4, 6]);
    image.setRescaleSlopeAndIntercept(
      new RescaleSlopeAndIntercept(0.37, -12.5));
    checkAgainstReference(image, true);
    checkAgainstReference(image, false);
    // negative slope: max and min swap
    const image2 = getRandomImage([4, 3, 7]);
    image2.setRescaleSlopeAndIntercept(
      new RescaleSlopeAndIntercept(-1.3, 7));
    checkAgainstReference(image2, true);
  });

  test('projectSlab equals the reference, non constant rsi', () => {
    const image = getRandomImage([4, 5, 6]);
    for (let k = 0; k < 6; ++k) {
      image.setRescaleSlopeAndIntercept(
        new RescaleSlopeAndIntercept(0.5 + k * 0.25, k - 3), k);
    }
    assert.ok(!image.isConstantRSI());
    checkAgainstReference(image, true);
  });

  /**
   * Tests for {@link projectSlab} on 4D data.
   */
  test('projectSlab equals the reference, 4D', () => {
    const image = getRandomImage([4, 3, 5], 3);
    assert.equal(image.getGeometry().getSize().length(), 4);
    for (let v = 0; v < 3; ++v) {
      checkAgainstReference(image, false, [v]);
    }
    // the volumes differ: the projection follows the volume
    const orientation = getOrientation(orientations.xyz);
    const p0 = projectSlab(
      image, new Index([0, 0, 2, 0]), false, orientation, 1, 'mip');
    const p1 = projectSlab(
      image, new Index([0, 0, 2, 1]), false, orientation, 1, 'mip');
    assert.notDeepEqual(Array.from(p0), Array.from(p1));
  });

  /**
   * Tests for {@link projectSlab} interpolated edges: slice 2 of a
   * slice-constant image, 5 slices thick (+/-2.5 slices).
   */
  test('projectSlab interpolated edges', () => {
    const geometry = new Geometry(
      [new Point3D(0, 0, 0)], new Size([1, 1, 1]), new Spacing([1, 1, 1]));
    for (let k = 1; k < 7; ++k) {
      geometry.appendOrigin(new Point3D(0, 0, k), k);
    }
    // slices 0 to 6, the centre (3) slab goes from 0.5 to 5.5
    const image = new Image(geometry, new Int16Array(
      [10, 20, 30, 40, 50, 60, 100]));
    image.setMeta({BitsStored: 16});
    const orientation = getOrientation(orientations.xyz);
    const index = new Index([0, 0, 3]);
    // MIP: the 5.5 edge, 50% of 60 and 50% of 100
    assert.deepEqual(Array.from(
      projectSlab(image, index, false, orientation, 2.5, 'mip')), [80]);
    // MinIP: the 0.5 edge, 50% of 10 and 50% of 20
    assert.deepEqual(Array.from(
      projectSlab(image, index, false, orientation, 2.5, 'minip')), [15]);
    // Mean: (10/8 + 20*7/8 + 30 + 40 + 50 + 60*7/8 + 100/8) / 5
    assertValuesClose(
      projectSlab(image, index, false, orientation, 2.5, 'mean'),
      [40.75], 'mean');
    // edges on slices (4 slices thick, +/-2): only slices 1 to 5 for
    // MIP, half weights for slices 1 and 5 for the mean
    assert.deepEqual(Array.from(
      projectSlab(image, index, false, orientation, 2, 'mip')), [60]);
    assertValuesClose(
      projectSlab(image, index, false, orientation, 2, 'mean'),
      [(10 + 30 + 40 + 50 + 30) / 4], 'mean on slices');
  });

  test('projectSlab half extent 0 is a plain slice', () => {
    const image = getRandomImage([5, 4, 6]);
    const orientation = getOrientation(orientations.zxy);
    const index = new Index([1, 2, 3]);
    const expected = getIteratorValues(
      getSliceIterator(image, index, false, orientation));
    const actual = projectSlab(image, index, false, orientation, 0, 'none');
    assert.deepEqual(Array.from(actual), expected);
  });

});
