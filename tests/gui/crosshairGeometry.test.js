// @vitest-environment jsdom
import {describe, test, assert} from 'vitest';
import {getIdentityMat33} from '../../src/math/matrix.js';
import {getMatrixFromName} from '../../src/math/orientation.js';
import {
  getHalfExtentFromDraggedScrollValue,
  getReferenceLineAxis,
  getSlabEdgeScrollValues
} from '../../src/gui/crosshairGeometry.js';

/**
 * @file Tests for the 'gui/crosshairGeometry.js' file.
 */

describe('gui', () => {

  /**
   * Tests for {@link getReferenceLineAxis}.
   */
  test('getReferenceLineAxis', () => {
    const axial = getIdentityMat33();
    const coronal = getMatrixFromName('coronal');
    const sagittal = getMatrixFromName('sagittal');

    // the sagittal plane (normal along native x) is a vertical
    // reference line on the axial view
    assert.equal(getReferenceLineAxis(axial, sagittal), 'vertical');
    // the coronal plane (normal along native y) is a horizontal
    // reference line on the axial view
    assert.equal(getReferenceLineAxis(axial, coronal), 'horizontal');
    // on the coronal view, the sagittal plane is still vertical and
    // the axial plane is horizontal
    assert.equal(getReferenceLineAxis(coronal, sagittal), 'vertical');
    assert.equal(getReferenceLineAxis(coronal, axial), 'horizontal');
    // same plane: no meaningful intersection line
    assert.isUndefined(getReferenceLineAxis(axial, axial));
    assert.isUndefined(getReferenceLineAxis(undefined, undefined));
  });

  /**
   * Tests for {@link getSlabEdgeScrollValues}.
   */
  test('getSlabEdgeScrollValues', () => {
    // +/-thickness/2: halfway between slices or on slices
    assert.deepEqual(
      getSlabEdgeScrollValues(10, 2.5), {start: 7.5, end: 12.5});
    assert.deepEqual(
      getSlabEdgeScrollValues(10, 2), {start: 8, end: 12});
    // not projecting: on the reference line
    assert.deepEqual(
      getSlabEdgeScrollValues(5, 0), {start: 5, end: 5});
  });

  /**
   * Tests for {@link getHalfExtentFromDraggedScrollValue}, the inverse
   * of {@link getSlabEdgeScrollValues}.
   */
  test('getHalfExtentFromDraggedScrollValue', () => {
    const centre = 10;
    for (const halfExtent of [0, 1, 1.5, 2, 2.5, 5]) {
      const edges = getSlabEdgeScrollValues(centre, halfExtent);
      assert.equal(
        getHalfExtentFromDraggedScrollValue(edges.start, centre),
        halfExtent, `start edge, half extent ${halfExtent}`);
      assert.equal(
        getHalfExtentFromDraggedScrollValue(edges.end, centre),
        halfExtent, `end edge, half extent ${halfExtent}`);
    }
    // steps of half a slice
    assert.equal(getHalfExtentFromDraggedScrollValue(12.2, centre), 2);
    assert.equal(getHalfExtentFromDraggedScrollValue(12.3, centre), 2.5);
    // up to half a slice (one slice spacing thick): a plain slice
    assert.equal(getHalfExtentFromDraggedScrollValue(10.5, centre), 0);
    assert.equal(getHalfExtentFromDraggedScrollValue(10, centre), 0);
  });

});
