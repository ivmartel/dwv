import {custom} from '../app/custom.js';
import {Index} from '../math/index.js';

/**
 * @import {SlabProjectionMode, SlabRange} from './types.js';
 * @import {Image} from './image.js';
 */

/**
 * Slab projection modes.
 *
 * @type {Readonly<{
 *   none: SlabProjectionMode,
 *   mip: SlabProjectionMode,
 *   minip: SlabProjectionMode,
 *   mean: SlabProjectionMode
 * }>}
 */
export const SlabProjectionModes = Object.freeze({
  none: 'none',
  mip: 'mip',
  minip: 'minip',
  mean: 'mean'
});

/**
 * Projection mode given to a view with no projection mode ('none') when
 * a slab is opened on it, for ex by dragging a crosshair slab handle,
 * otherwise the slab would not show.
 *
 * @type {SlabProjectionMode}
 */
export const DEFAULT_SLAB_OPEN_MODE = SlabProjectionModes.mip;

/**
 * Step, in slices, of a slab half extent: the slab edges fall on, or
 * halfway between, slices, so that the slab thickness is a multiple of
 * the slice spacing.
 *
 * @type {number}
 */
export const SLAB_HALF_EXTENT_STEP = 0.5;

/**
 * Check if the input is a supported slab projection mode.
 *
 * @param {*} mode The mode to check.
 * @returns {boolean} True if supported.
 */
export function isSlabProjectionMode(mode) {
  return Object.values(SlabProjectionModes).includes(mode);
}

/**
 * Tolerance, in slices, under which a slab position is considered to
 * be on a slice (absorbs floating point errors).
 *
 * @type {number}
 */
const SLICE_TOLERANCE = 1e-6;

/**
 * Snap a position, in slices, to the nearest multiple of a step if it
 * is within {@link SLICE_TOLERANCE} of it.
 *
 * @param {number} position The position, in slices.
 * @param {number} [step] The step, in slices, defaults to 1 (snap to
 *   slices).
 * @returns {number} The (possibly snapped) position.
 */
function snapToSlice(position, step = 1) {
  const rounded = Math.round(position / step) * step;
  return Math.abs(position - rounded) < SLICE_TOLERANCE
    ? rounded : position;
}

/**
 * Get the slab half extent: the distance, in (fractional) slices, from
 * the centre slice to each slab edge, for a wanted slab thickness:
 * `thickness / (2 * spacing)`. For ex 2.5 for a 5mm slab with a 1mm
 * spacing: the slab goes from 2.5 slices before the centre slice to
 * 2.5 slices after it.
 *
 * A thickness up to one slice spacing gives 0: a plain, single slice
 * (the default minimum thickness rule).
 *
 * @param {number} thicknessMm The wanted slab thickness, in mm.
 * @param {number} spacingMm The slice spacing along the plane normal, in
 *   mm (derived from the image geometry, not the SliceThickness tag).
 * @returns {number} The half extent, in slices, >= 0 (0 means a plain,
 *   single slice).
 */
export function getSlabHalfExtent(thicknessMm, spacingMm) {
  if (!spacingMm || spacingMm <= 0 ||
    !thicknessMm || thicknessMm <= spacingMm) {
    return 0;
  }
  // snap to half slices: the edges then fall exactly on, or halfway
  // between, slices
  return snapToSlice(thicknessMm / (2 * spacingMm), SLAB_HALF_EXTENT_STEP);
}

/**
 * Get the actual slab thickness, in mm, used for a given half extent:
 * the wanted thickness when projecting, one slice spacing (a plain
 * slice) otherwise.
 *
 * @param {number} halfExtent The half extent, in slices, see
 *   {@link getSlabHalfExtent}.
 * @param {number} spacingMm The slice spacing along the plane normal,
 *   in mm.
 * @returns {number} The actual thickness, in mm.
 */
export function getActualSlabThickness(halfExtent, spacingMm) {
  if (!halfExtent || halfExtent <= 0) {
    return spacingMm;
  }
  return 2 * halfExtent * spacingMm;
}

/**
 * Get the range of a slab centred on a slice, clipped to the volume:
 * the data only exists from the first slice (0) to the last one
 * (`dimSize - 1`), the slab is not extended on the opposite side.
 *
 * @param {number} centre The centre slice index.
 * @param {number} halfExtent The half extent, in slices.
 * @param {number} dimSize The number of slices along the plane normal.
 * @returns {SlabRange} The slab range.
 */
export function getSlabRange(centre, halfExtent, dimSize) {
  return {
    start: snapToSlice(Math.max(0, centre - halfExtent)),
    end: snapToSlice(Math.min(dimSize - 1, centre + halfExtent))
  };
}

/**
 * Get the sample positions, in slices, used by a MIP or MinIP slab
 * projection: the slab edges (that can fall between two slices) and
 * every slice in between. For ex, for a [97.5, 102.5] range:
 * 97.5, 98, 99, 100, 101, 102 and 102.5.
 *
 * @param {SlabRange} range The slab range.
 * @returns {number[]} The positions, in increasing order.
 */
export function getSlabSamplePositions(range) {
  const positions = [range.start];
  for (let k = Math.floor(range.start) + 1; k < range.end; ++k) {
    positions.push(k);
  }
  if (range.end !== range.start) {
    positions.push(range.end);
  }
  return positions;
}

/**
 * Get the value at a (fractional) slice position, linearly interpolated
 * between its two neighbouring slices: for ex 50% of slice 97 and 50%
 * of slice 98 at position 97.5.
 *
 * @param {Function} getSliceValue The function returning the value of
 *   a slice, called with an integer slice index.
 * @param {number} position The position, in slices.
 * @returns {number} The interpolated value.
 */
export function interpolateSlabValue(getSliceValue, position) {
  const k = Math.floor(position);
  const t = position - k;
  const v0 = getSliceValue(k);
  if (t === 0) {
    return v0;
  }
  return v0 + t * (getSliceValue(k + 1) - v0);
}

/**
 * Get the weights of the slices of a Mean slab projection, not
 * normalised: the integral, over the slab range, of the values
 * linearly interpolated between the slices. Their sum is the slab
 * length (`end - start`), or 1 for a single slice range.
 *
 * @param {SlabRange} range The slab range.
 * @returns {Array<{slice: number, weight: number}>} The weights, by
 *   increasing slice index.
 */
export function getSlabIntegralWeights(range) {
  const {start, end} = range;
  if (end <= start) {
    return [{slice: Math.round(start), weight: 1}];
  }
  const weights = new Map();
  const add = function (slice, weight) {
    weights.set(slice, (weights.get(slice) ?? 0) + weight);
  };
  // each [k, k + 1] segment within the slab: the interpolated value is
  // (1 - u) * value(k) + u * value(k + 1), integrated over its [a, b]
  // part inside the slab (u from a to b)
  for (let k = Math.floor(start); k < end; ++k) {
    const a = Math.max(start, k) - k;
    const b = Math.min(end, k + 1) - k;
    if (b <= a) {
      continue;
    }
    const halfSquares = (b * b - a * a) / 2;
    add(k, (b - a) - halfSquares);
    add(k + 1, halfSquares);
  }
  return Array.from(weights, function ([slice, weight]) {
    return {slice, weight};
  });
}

/**
 * Get the weights of the slices of a Mean slab projection: the mean of
 * the values linearly interpolated between the slices over the slab
 * range, each slice weighted by the part of the slab it covers. The
 * weights sum to 1.
 *
 * For ex, for a [97.5, 102.5] range (5 slices long): 1/8 for slice 97,
 * 7/8 for slice 98, 1 for slices 99 to 101, 7/8 for slice 102 and 1/8
 * for slice 103, all divided by 5.
 *
 * @param {SlabRange} range The slab range.
 * @returns {Array<{slice: number, weight: number}>} The weights, by
 *   increasing slice index.
 */
export function getSlabMeanWeights(range) {
  const weights = getSlabIntegralWeights(range);
  const length = range.end > range.start ? range.end - range.start : 1;
  return weights.map(function (item) {
    return {slice: item.slice, weight: item.weight / length};
  });
}

/**
 * Get the slab projected value of a single point: MIP or MinIP over the
 * interpolated sample positions (see {@link getSlabSamplePositions}),
 * or the mean weighted by {@link getSlabMeanWeights}.
 *
 * @param {SlabProjectionMode} mode The projection mode ('mip', 'minip'
 *   or 'mean').
 * @param {SlabRange} range The slab range.
 * @param {Function} getSliceValue The function returning the value of
 *   a slice, called with an integer slice index.
 * @returns {number} The projected value.
 */
export function projectSlabValue(mode, range, getSliceValue) {
  if (mode === SlabProjectionModes.mean) {
    let sum = 0;
    for (const {slice, weight} of getSlabMeanWeights(range)) {
      sum += weight * getSliceValue(slice);
    }
    return sum;
  }
  const values = getSlabSamplePositions(range).map(function (position) {
    return interpolateSlabValue(getSliceValue, position);
  });
  return reduceSlabValues(mode, values);
}

/**
 * Get the slab range around an index and a function returning the
 * rescaled value of a slice at the same in-plane position.
 *
 * @param {Image} image The image.
 * @param {number[]} posValues The index values.
 * @param {number} dimIndex The index of the slab (plane normal)
 *   dimension.
 * @param {number} halfExtent The slab half extent, in slices.
 * @returns {{range: SlabRange, getSliceValue: Function}} The slab
 *   range and the slice value function (called with a slice index).
 */
export function getSlabSampler(image, posValues, dimIndex, halfExtent) {
  const dimSize = image.getGeometry().getSize().get(dimIndex);
  const range = getSlabRange(posValues[dimIndex], halfExtent, dimSize);
  const getSliceValue = function (k) {
    const sliceValues = posValues.slice();
    sliceValues[dimIndex] = k;
    return image.getRescaledValueAtIndex(new Index(sliceValues));
  };
  return {range, getSliceValue};
}

/**
 * Get the slab projected rescaled value of an image at an index: the
 * value shown by a view using the input projection mode and half
 * extent (the plain rescaled value when the half extent is 0 or the
 * mode is 'none').
 *
 * @param {Image} image The image.
 * @param {Index} index The index, its value along `dimIndex` is the
 *   slab centre.
 * @param {SlabProjectionMode} mode The projection mode.
 * @param {number} halfExtent The slab half extent, in slices.
 * @param {number} dimIndex The index of the slab (plane normal)
 *   dimension.
 * @returns {number|undefined} The value, or undefined if out of bounds
 *   or the image cannot be quantified.
 */
export function getProjectedValueAtIndex(
  image, index, mode, halfExtent, dimIndex) {
  if (!image.canQuantify() ||
    !image.getGeometry().isIndexInBounds(index)) {
    return undefined;
  }
  if (halfExtent === 0 || mode === SlabProjectionModes.none) {
    return image.getRescaledValueAtIndex(index);
  }
  const {range, getSliceValue} = getSlabSampler(
    image, index.getValues(), dimIndex, halfExtent);
  return projectSlabValue(mode, range, getSliceValue);
}

/**
 * Get the source slice of a MIP or MinIP slab projection: the slice of
 * the extremum sample. A sample between two slices (an interpolated
 * slab edge) gives its nearest slice, the one inside the slab when it
 * is exactly halfway.
 *
 * @param {SlabProjectionMode} mode The projection mode ('mip' or
 *   'minip').
 * @param {SlabRange} range The slab range.
 * @param {Function} getSliceValue The function returning the value of
 *   a slice, called with an integer slice index.
 * @returns {number} The source slice index.
 */
export function getSlabSourceSlice(mode, range, getSliceValue) {
  const positions = getSlabSamplePositions(range);
  const values = positions.map(function (position) {
    return interpolateSlabValue(getSliceValue, position);
  });
  const position = positions[getSlabExtremumIndex(mode, values)];
  const k = Math.floor(position);
  const t = position - k;
  if (t < 0.5) {
    return k;
  } else if (t > 0.5) {
    return k + 1;
  }
  // halfway: the slice towards the slab centre
  return position < (range.start + range.end) / 2 ? k + 1 : k;
}

/**
 * Get the minimum slab thickness, in mm: the `custom.minimumSlabThickness`
 * override if set, otherwise one slice spacing along the normal (the
 * default rule, equivalent to a plain slice).
 *
 * @param {number} spacingMm The slice spacing along the plane normal,
 *   in mm.
 * @returns {number} The minimum thickness, in mm.
 */
export function getMinimumSlabThickness(spacingMm) {
  if (typeof custom.minimumSlabThickness !== 'undefined') {
    return custom.minimumSlabThickness;
  }
  return spacingMm;
}

/**
 * Reduce a list of values according to a MIP or MinIP slab projection
 * mode (a Mean projection uses weights instead, see
 * {@link getSlabMeanWeights}).
 *
 * @param {SlabProjectionMode} mode The projection mode ('mip' or
 *   'minip').
 * @param {number[]} values The values to reduce.
 * @returns {number} The reduced value.
 * @throws {Error} For another mode.
 */
export function reduceSlabValues(mode, values) {
  if (mode === SlabProjectionModes.mip) {
    let max = values[0];
    for (let i = 1; i < values.length; ++i) {
      if (values[i] > max) {
        max = values[i];
      }
    }
    return max;
  } else if (mode === SlabProjectionModes.minip) {
    let min = values[0];
    for (let i = 1; i < values.length; ++i) {
      if (values[i] < min) {
        min = values[i];
      }
    }
    return min;
  }
  throw new Error(`Unknown slab projection mode: ${mode}`);
}

/**
 * Get the index, within a list of values, of the extremum used by a
 * MIP ('mip', the maximum) or MinIP ('minip', the minimum) projection.
 * Not meaningful for 'mean' (there is no single source slice).
 *
 * @param {SlabProjectionMode} mode The projection mode ('mip' or 'minip').
 * @param {number[]} values The values to search.
 * @returns {number} The index of the extremum value.
 */
export function getSlabExtremumIndex(mode, values) {
  const isMip = mode === SlabProjectionModes.mip;
  const isMinip = mode === SlabProjectionModes.minip;
  let extremumIndex = 0;
  for (let i = 1; i < values.length; ++i) {
    if (isMip && values[i] > values[extremumIndex]) {
      extremumIndex = i;
    } else if (isMinip && values[i] < values[extremumIndex]) {
      extremumIndex = i;
    }
  }
  return extremumIndex;
}
