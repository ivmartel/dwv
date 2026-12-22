import {describe, test, assert} from 'vitest';
import {Point3D} from '../../src/math/point.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Geometry} from '../../src/image/geometry.js';
import {Image} from '../../src/image/image.js';
import {Matrix33} from '../../src/math/matrix.js';
import {checkMprSuitability} from '../../src/image/mprSuitability.js';

/**
 * @file Tests for the 'image/mprSuitability.js' file.
 */

/**
 * Build a test image from a list of slice origins.
 *
 * @param {Point3D[]} origins The slice origins.
 * @param {Matrix33} [orientation] The image orientation, defaults to
 *   the identity (axial).
 * @returns {Image} The test image.
 */
function getTestImage(origins, orientation) {
  const imgSize0 = new Size([2, 2, origins.length]);
  const imgSpacing0 = new Spacing([1, 1, 1]);
  const imgGeometry0 = new Geometry(
    origins, imgSize0, imgSpacing0, orientation);
  const buffer0 = new Array(2 * 2 * origins.length).fill(0);
  return new Image(imgGeometry0, buffer0);
}

describe('image', () => {

  /**
   * Tests for {@link checkMprSuitability} on a well formed series.
   */
  test('checkMprSuitability on a regular series', () => {
    const origins = [];
    for (let i = 0; i < 5; ++i) {
      origins.push(new Point3D(0, 0, i));
    }
    const image0 = getTestImage(origins);
    const result = checkMprSuitability(image0);
    assert.equal(result.suitable, true);
    assert.isUndefined(result.reason);
  });

  /**
   * Tests for {@link checkMprSuitability} with not enough slices.
   */
  test('checkMprSuitability flags not enough slices', () => {
    const origins = [new Point3D(0, 0, 0)];
    const image0 = getTestImage(origins);
    const result = checkMprSuitability(image0);
    assert.equal(result.suitable, false);
    assert.equal(result.reason, 'size');
  });

  /**
   * Tests for {@link checkMprSuitability} with inconsistent spacing.
   */
  test('checkMprSuitability flags inconsistent spacing', () => {
    // regular up to index 2, then a jump to 5 and 6
    const origins = [
      new Point3D(0, 0, 0),
      new Point3D(0, 0, 1),
      new Point3D(0, 0, 2),
      new Point3D(0, 0, 5),
      new Point3D(0, 0, 6)
    ];
    const image0 = getTestImage(origins);
    const result = checkMprSuitability(image0);
    assert.equal(result.suitable, false);
    assert.equal(result.reason, 'spacing');
  });

  /**
   * Tests for {@link checkMprSuitability} with a gantry tilt.
   */
  test('checkMprSuitability flags gantry tilt', () => {
    // origins drift along x (in-plane, row direction) while z
    // increases regularly: a lateral shear, ie a gantry tilt
    const origins = [];
    for (let i = 0; i < 5; ++i) {
      origins.push(new Point3D(i * 0.3, 0, i));
    }
    const image0 = getTestImage(origins);
    const result = checkMprSuitability(image0);
    assert.equal(result.suitable, false);
    assert.equal(result.reason, 'tilt');
  });


  /**
   * Get an oblique orientation: rotated by 30 degrees around the x axis
   * (row direction (1, 0, 0), column direction (0, cos, sin), normal
   * (0, -sin, cos)).
   *
   * @returns {{orientation: Matrix33, normal: number[]}} The orientation
   *   and its slice normal.
   */
  function getObliqueOrientation() {
    const cos = Math.cos(Math.PI / 6);
    const sin = Math.sin(Math.PI / 6);
    /* eslint-disable @stylistic/js/list-style */
    const orientation = new Matrix33([
      1, 0, 0,
      0, cos, -sin,
      0, sin, cos
    ]);
    /* eslint-enable @stylistic/js/list-style */
    return {orientation, normal: [0, -sin, cos]};
  }

  /**
   * Tests for {@link checkMprSuitability} on an oblique series with no
   * gantry tilt: the slice origins follow the (oblique) slice normal.
   */
  test('checkMprSuitability on an oblique series without tilt', () => {
    const {orientation, normal} = getObliqueOrientation();
    const origins = [];
    for (let i = 0; i < 5; ++i) {
      origins.push(new Point3D(
        i * normal[0], i * normal[1], i * normal[2]));
    }
    const image0 = getTestImage(origins, orientation);
    const result = checkMprSuitability(image0);
    assert.equal(result.suitable, true);
    assert.isUndefined(result.reason);
  });

  /**
   * Tests for {@link checkMprSuitability} on an oblique series with a
   * gantry tilt: the slice origins also drift along the row direction.
   */
  test('checkMprSuitability flags gantry tilt on an oblique series',
    () => {
      const {orientation, normal} = getObliqueOrientation();
      const origins = [];
      for (let i = 0; i < 5; ++i) {
        origins.push(new Point3D(
          i * (normal[0] + 0.3), i * normal[1], i * normal[2]));
      }
      const image0 = getTestImage(origins, orientation);
      const result = checkMprSuitability(image0);
      assert.equal(result.suitable, false);
      assert.equal(result.reason, 'tilt');
    }
  );

});
