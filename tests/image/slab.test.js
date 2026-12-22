import {describe, test, assert} from 'vitest';
import {Point3D} from '../../src/math/point.js';
import {Index} from '../../src/math/index.js';
import {getIdentityMat33} from '../../src/math/matrix.js';
import {getMatrixFromName} from '../../src/math/orientation.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Geometry} from '../../src/image/geometry.js';
import {Image} from '../../src/image/image.js';
import {
  getIteratorValues,
  getSlabIterator
} from '../../src/image/iterator.js';
import {
  getActualSlabThickness,
  getMinimumSlabThickness,
  getSlabExtremumIndex,
  getSlabHalfExtent,
  getSlabMeanWeights,
  getSlabRange,
  getSlabSamplePositions,
  getSlabSourceSlice,
  interpolateSlabValue,
  projectSlabValue,
  reduceSlabValues
} from '../../src/image/slab.js';
import {custom} from '../../src/app/custom.js';

/**
 * @file Tests for the 'image/slab.js' file.
 */

/**
 * Build a small synthetic 5 slice, 2x2 monochrome image with a constant
 * value per slice (10, 20, 30, 40, 50), 1mm slice spacing along z.
 *
 * @returns {Image} The test image.
 */
function getSlabTestImage() {
  const imgSize0 = new Size([2, 2, 1]);
  const imgSpacing0 = new Spacing([1, 1, 1]);
  const imgOrigin0 = new Point3D(0, 0, 0);
  const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
  imgGeometry0.appendOrigin(new Point3D(0, 0, 1), 1);
  imgGeometry0.appendOrigin(new Point3D(0, 0, 2), 2);
  imgGeometry0.appendOrigin(new Point3D(0, 0, 3), 3);
  imgGeometry0.appendOrigin(new Point3D(0, 0, 4), 4);
  /* eslint-disable @stylistic/js/list-style */
  const buffer0 = [
    10, 10, 10, 10,
    20, 20, 20, 20,
    30, 30, 30, 30,
    40, 40, 40, 40,
    50, 50, 50, 50
  ];
  /* eslint-enable @stylistic/js/list-style */
  const image0 = new Image(imgGeometry0, buffer0);
  image0.setMeta({BitsStored: 8});
  return image0;
}

/**
 * Get the slice values of the slice 100, 5mm slab, 1mm spacing example.
 *
 * @returns {object} The values indexed by slice.
 */
function getExampleSliceValues() {
  return {
    97: 10,
    98: 20,
    99: 30,
    100: 40,
    101: 50,
    102: 60,
    103: 100
  };
}

describe('image', () => {

  /**
   * Tests for {@link getSlabHalfExtent}.
   */
  test('getSlabHalfExtent', () => {
    // no thickness: plain slice
    assert.equal(getSlabHalfExtent(0, 1), 0);
    // thickness smaller or equal to spacing: plain slice (the default
    // minimum thickness rule)
    assert.equal(getSlabHalfExtent(1, 1), 0);
    assert.equal(getSlabHalfExtent(0.5, 1), 0);
    // zero or missing spacing: plain slice (cannot divide)
    assert.equal(getSlabHalfExtent(5, 0), 0);
    assert.equal(getSlabHalfExtent(5, undefined), 0);
    // 5mm thickness, 1mm spacing -> +/-2.5 slices (edges halfway
    // between two slices)
    assert.equal(getSlabHalfExtent(5, 1), 2.5);
    // 4mm thickness, 1mm spacing -> +/-2 slices (edges on slices)
    assert.equal(getSlabHalfExtent(4, 1), 2);
    // anisotropic spacing: 10mm thickness, 3mm spacing
    assert.approximately(getSlabHalfExtent(10, 3), 10 / 6, 1e-12);
    // a spacing that is not exact in binary floating point snaps to the
    // slice (4.8 / (2 * 0.8) computes as 2.9999999999999996)
    assert.equal(getSlabHalfExtent(4.8, 0.8), 3);
    assert.equal(getSlabHalfExtent(9.6, 0.8), 6);
    // round trip with the actual thickness
    for (const halfExtent of [1, 1.5, 2, 2.5, 7, 12.5]) {
      for (const spacing of [0.3, 0.6, 0.7, 0.8, 1.2, 2.4, 3.3]) {
        assert.equal(getSlabHalfExtent(
          getActualSlabThickness(halfExtent, spacing), spacing),
        halfExtent, `${halfExtent} ${spacing}`);
      }
    }
  });

  /**
   * Tests for {@link getActualSlabThickness}.
   */
  test('getActualSlabThickness', () => {
    // plain slice: one slice spacing
    assert.equal(getActualSlabThickness(0, 1), 1);
    assert.equal(getActualSlabThickness(0, 3), 3);
    // projecting: the wanted thickness, not rounded to whole slices
    assert.equal(getActualSlabThickness(2.5, 1), 5);
    assert.equal(getActualSlabThickness(2, 1), 4);
    assert.approximately(getActualSlabThickness(10 / 6, 3), 10, 1e-12);
  });

  /**
   * Tests for {@link getSlabRange}.
   */
  test('getSlabRange', () => {
    // slice 100, 5mm slab, 1mm spacing: from 97.5 to 102.5
    assert.deepEqual(getSlabRange(100, 2.5, 200), {start: 97.5, end: 102.5});
    // clipped to the first and last slice, not shrunk on the other side
    assert.deepEqual(getSlabRange(1, 2.5, 200), {start: 0, end: 3.5});
    assert.deepEqual(getSlabRange(198, 2.5, 200), {start: 195.5, end: 199});
    // plain slice
    assert.deepEqual(getSlabRange(100, 0, 200), {start: 100, end: 100});
  });

  /**
   * Tests for {@link getSlabSamplePositions}.
   */
  test('getSlabSamplePositions', () => {
    // edges between slices: interpolated edges + the slices in between
    assert.deepEqual(getSlabSamplePositions({start: 97.5, end: 102.5}),
      [97.5, 98, 99, 100, 101, 102, 102.5]);
    // edges on slices: no duplicate
    assert.deepEqual(getSlabSamplePositions({start: 98, end: 102}),
      [98, 99, 100, 101, 102]);
    // non symmetric fractions (clipped)
    assert.deepEqual(getSlabSamplePositions({start: 0, end: 1.3}),
      [0, 1, 1.3]);
    // single slice
    assert.deepEqual(getSlabSamplePositions({start: 4, end: 4}), [4]);
  });

  /**
   * Tests for {@link interpolateSlabValue}.
   */
  test('interpolateSlabValue', () => {
    const getSliceValue = (k) => [10, 20, 30][k];
    // on a slice
    assert.equal(interpolateSlabValue(getSliceValue, 1), 20);
    // halfway: 50% of each neighbour
    assert.equal(interpolateSlabValue(getSliceValue, 0.5), 15);
    assert.equal(interpolateSlabValue(getSliceValue, 1.5), 25);
    // other fractions
    assert.approximately(
      interpolateSlabValue(getSliceValue, 1.25), 22.5, 1e-12);
  });

  /**
   * Tests for {@link getSlabMeanWeights}.
   */
  test('getSlabMeanWeights',
    () => {
      /**
       * Check weights against expected [slice, weight] pairs.
       *
       * @param {object[]} actual The weights.
       * @param {number[][]} expected The expected pairs.
       */
      const check = (actual, expected) => {
        assert.deepEqual(actual.map((item) => item.slice),
          expected.map((item) => item[0]));
        for (let i = 0; i < expected.length; ++i) {
          assert.approximately(actual[i].weight, expected[i][1], 1e-12,
            `slice ${expected[i][0]}`);
        }
      };
      // slice 100, 5mm slab: 1/8, 7/8, 1, 1, 1, 7/8, 1/8, divided by 5
      check(getSlabMeanWeights({start: 97.5, end: 102.5}), [
        [97, 0.125 / 5],
        [98, 0.875 / 5],
        [99, 1 / 5],
        [100, 1 / 5],
        [101, 1 / 5],
        [102, 0.875 / 5],
        [103, 0.125 / 5]
      ]);
      // edges on slices: half weight for the edge slices, divided by 4
      check(getSlabMeanWeights({start: 98, end: 102}), [
        [98, 0.5 / 4],
        [99, 1 / 4],
        [100, 1 / 4],
        [101, 1 / 4],
        [102, 0.5 / 4]
      ]);
      // single slice
      check(getSlabMeanWeights({start: 3, end: 3}), [[3, 1]]);
      // the weights always sum to 1
      for (const range of [
        {start: 0, end: 3.5},
        {start: 2.3, end: 7.9},
        {start: 1, end: 1.2}
      ]) {
        const sum = getSlabMeanWeights(range).reduce(
          (acc, item) => acc + item.weight, 0);
        assert.approximately(sum, 1, 1e-12);
      }
    });

  /**
   * Tests for {@link projectSlabValue}: the slice 100, 5mm slab, 1mm
   * spacing example.
   */
  test('projectSlabValue',
    () => {
      const values = getExampleSliceValues();
      const getSliceValue = (k) => values[k];
      const range = {start: 97.5, end: 102.5};
      // MIP: the 102.5 edge, 50% of 60 and 50% of 100
      assert.equal(projectSlabValue('mip', range, getSliceValue), 80);
      // MinIP: the 97.5 edge, 50% of 10 and 50% of 20
      assert.equal(projectSlabValue('minip', range, getSliceValue), 15);
      // Mean: (10/8 + 20*7/8 + 30 + 40 + 50 + 60*7/8 + 100/8) / 5
      assert.approximately(
        projectSlabValue('mean', range, getSliceValue), 40.75, 1e-12);
      // slices outside of the slab do not count for MIP
      values[103] = 60;
      assert.equal(projectSlabValue('mip', range, getSliceValue), 60);
    });

  /**
   * Tests for {@link getSlabSourceSlice}.
   */
  test('getSlabSourceSlice',
    () => {
      const values = getExampleSliceValues();
      const getSliceValue = (k) => values[k];
      const range = {start: 97.5, end: 102.5};
      // MIP on the 102.5 edge (halfway): the slice inside the slab
      assert.equal(getSlabSourceSlice('mip', range, getSliceValue), 102);
      // MinIP on the 97.5 edge (halfway): the slice inside the slab
      assert.equal(getSlabSourceSlice('minip', range, getSliceValue), 98);
      // edge nearer to the outer slice
      assert.equal(getSlabSourceSlice(
        'mip', {start: 97.5, end: 102.75}, getSliceValue), 103);
      // extremum on a slice
      values[100] = 1000;
      assert.equal(getSlabSourceSlice('mip', range, getSliceValue), 100);
    });

  /**
   * Tests for {@link getMinimumSlabThickness}.
   */
  test('getMinimumSlabThickness', () => {
    // default: one slice spacing
    assert.equal(getMinimumSlabThickness(1.5), 1.5);
    // custom override
    custom.minimumSlabThickness = 0.05;
    assert.equal(getMinimumSlabThickness(1.5), 0.05);
    custom.minimumSlabThickness = undefined;
  });

  /**
   * Tests for {@link reduceSlabValues}.
   */
  test('reduceSlabValues', () => {
    const values = [20, 30, 40];
    assert.equal(reduceSlabValues('mip', values), 40);
    assert.equal(reduceSlabValues('minip', values), 20);
    // mean uses weights, see getSlabMeanWeights
    assert.throws(() => reduceSlabValues('mean', values));
    assert.throws(() => reduceSlabValues('unknown', values));
  });

  /**
   * Tests for {@link getSlabExtremumIndex}.
   */
  test('getSlabExtremumIndex', () => {
    const values = [20, 40, 30];
    assert.equal(getSlabExtremumIndex('mip', values), 1);
    assert.equal(getSlabExtremumIndex('minip', values), 0);
  });

  /**
   * Tests for {@link getSlabIterator}.
   */
  test('getSlabIterator MIP, MinIP and Mean', () => {
    const image0 = getSlabTestImage();
    const viewOrientation = getIdentityMat33();
    const isRescaled = false;

    // centred slab, half extent 1 (from slice 1 to 3: 20, 30, 40)
    const centreIndex = new Index([0, 0, 2]);

    let iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 1, 'mip');
    let values = getIteratorValues(iter);
    assert.deepEqual(values, [40, 40, 40, 40], 'mip centred slab');

    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 1, 'minip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [20, 20, 20, 20], 'minip centred slab');

    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 1, 'mean');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [30, 30, 30, 30], 'mean centred slab');

    // full window: all 5 slices
    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 2, 'mip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [50, 50, 50, 50], 'mip full volume');

    // half extent 0: plain slice, same as getSliceIterator
    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 0, 'mip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [30, 30, 30, 30], 'half extent 0 is a slice');

    // 3mm slab: edges at 0.5 and 3.5, interpolated (15 and 45)
    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 1.5, 'mip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [45, 45, 45, 45], 'mip interpolated edge');

    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 1.5, 'minip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [15, 15, 15, 15], 'minip interpolated edge');

    // linear values: the mean is the centre value
    iter = getSlabIterator(
      image0, centreIndex, isRescaled, viewOrientation, 1.5, 'mean');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [30, 30, 30, 30], 'mean interpolated edges');
  });

  /**
   * Tests for {@link getSlabIterator} clipping at the volume boundaries.
   */
  test('getSlabIterator clipped at volume boundaries', () => {
    const image0 = getSlabTestImage();
    const viewOrientation = getIdentityMat33();
    const isRescaled = false;

    // first slice: only slices 0 and 1 are available (10, 20)
    const firstIndex = new Index([0, 0, 0]);
    let iter = getSlabIterator(
      image0, firstIndex, isRescaled, viewOrientation, 1, 'mip');
    let values = getIteratorValues(iter);
    assert.deepEqual(values, [20, 20, 20, 20], 'mip clipped at start');

    iter = getSlabIterator(
      image0, firstIndex, isRescaled, viewOrientation, 1, 'mean');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [15, 15, 15, 15], 'mean clipped at start');

    // first slice, 3mm slab: from 0 to 1.5 (edge at 1.5: 25), mean of
    // the linear values over [0, 1.5]: the value at 0.75 (17.5)
    iter = getSlabIterator(
      image0, firstIndex, isRescaled, viewOrientation, 1.5, 'mip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [25, 25, 25, 25], 'mip clipped, fractional');

    iter = getSlabIterator(
      image0, firstIndex, isRescaled, viewOrientation, 1.5, 'mean');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [17.5, 17.5, 17.5, 17.5],
      'mean clipped, fractional');

    // last slice: only slices 3 and 4 are available (40, 50)
    const lastIndex = new Index([0, 0, 4]);
    iter = getSlabIterator(
      image0, lastIndex, isRescaled, viewOrientation, 1, 'minip');
    values = getIteratorValues(iter);
    assert.deepEqual(values, [40, 40, 40, 40], 'minip clipped at end');
  });

  /**
   * Tests for {@link getSlabIterator} in a non axial orientation.
   */
  test('getSlabIterator sagittal orientation', () => {
    const image0 = getSlabTestImage();
    const viewOrientation = getMatrixFromName('sagittal');
    const isRescaled = false;
    const index0 = new Index([0, 0, 2]);

    // the test image is constant along the sagittal scroll direction
    // (the native column dimension), so a slab along it should not
    // change the result compared to a plain slice
    const plainIter = getSlabIterator(
      image0, index0, isRescaled, viewOrientation, 0, 'mean');
    const plainValues = getIteratorValues(plainIter);

    const slabIter = getSlabIterator(
      image0, index0, isRescaled, viewOrientation, 1, 'mean');
    const slabValues = getIteratorValues(slabIter);

    assert.equal(slabValues.length, 2 * 5);
    assert.deepEqual(slabValues, plainValues);
  });

  /**
   * Tests for {@link getSlabIterator} rejecting multi-component images.
   */
  test('getSlabIterator rejects multi component images', () => {
    const imgSize0 = new Size([2, 2, 1]);
    const imgSpacing0 = new Spacing([1, 1, 1]);
    const imgOrigin0 = new Point3D(0, 0, 0);
    const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
    const buffer0 = new Array(2 * 2 * 3).fill(0);
    const image0 = new Image(imgGeometry0, buffer0);
    image0.setPhotometricInterpretation('RGB');

    assert.throws(() => getSlabIterator(
      image0, new Index([0, 0, 0]), false, getIdentityMat33(), 1, 'mip'));
  });

});
