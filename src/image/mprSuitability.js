import {Vector3D} from '../math/vector.js';

/**
 * @import {Image} from './image.js';
 * @import {MprSuitabilityResult} from './types.js';
 */

/**
 * Relative tolerance (fraction of the mean slice spacing) used when
 * comparing slice spacings and the in-plane drift of slice origins.
 *
 * @type {number}
 */
const RELATIVE_TOLERANCE = 0.05;

/**
 * Check if an image is suitable for multi-planar reformation (MPR):
 * flags not enough slices, inconsistent slice spacing, and gantry tilt
 * (a drift of consecutive slice origins in the row/column plane, not
 * aligned with the slice normal).
 *
 * @param {Image} image The image to check.
 * @returns {MprSuitabilityResult} The result, `suitable: true` if none
 *   of the checks failed.
 */
export function checkMprSuitability(image) {
  const geometry = image.getGeometry();
  const size = geometry.getSize();

  // need more than one slice along the (native) z dimension to scroll
  if (!size.moreThanOne(2)) {
    return {
      suitable: false,
      reason: 'size',
      message: 'Not enough slices for MPR (needs more than one).'
    };
  }

  const origins = geometry.getOrigins();
  if (origins.length < 2) {
    return {suitable: true};
  }

  // slice normal: third column of the orientation matrix (the cross
  // product of the row and column directions, a unit vector)
  const orientation = geometry.getOrientation();
  const normal = new Vector3D(
    orientation.get(0, 2), orientation.get(1, 2), orientation.get(2, 2));

  const spacings = [];
  const inPlaneDrifts = [];
  for (let i = 1; i < origins.length; ++i) {
    const diff = origins[i].minus(origins[i - 1]);
    spacings.push(diff.norm());
    // drift of the diff vector perpendicular to the slice normal (the
    // norm of its cross product with the unit normal): ~0 for a stack
    // with no gantry tilt, whatever its orientation (axis aligned or
    // oblique)
    inPlaneDrifts.push(diff.crossProduct(normal).norm());
  }

  const meanSpacing =
    spacings.reduce((a, b) => a + b, 0) / spacings.length;

  if (!meanSpacing) {
    return {
      suitable: false,
      reason: 'spacing',
      message: 'Zero or inconsistent slice spacing.'
    };
  }

  // gantry tilt: in-plane drift not negligible compared to the spacing
  const maxDrift = Math.max(...inPlaneDrifts);
  if (maxDrift > RELATIVE_TOLERANCE * meanSpacing) {
    return {
      suitable: false,
      reason: 'tilt',
      message: 'Detected gantry tilt (slice origins drift in-plane).'
    };
  }

  // spacing consistency: all spacings close to the mean
  const maxSpacingDeviation = Math.max(
    ...spacings.map(spacing => Math.abs(spacing - meanSpacing)));
  if (maxSpacingDeviation > RELATIVE_TOLERANCE * meanSpacing) {
    return {
      suitable: false,
      reason: 'spacing',
      message: 'Inconsistent slice spacing.'
    };
  }

  return {suitable: true};
}
