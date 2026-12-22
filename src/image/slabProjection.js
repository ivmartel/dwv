import {Index} from '../math/index.js';
import {
  SlabProjectionModes,
  getSlabIntegralWeights,
  getSlabRange
} from './slab.js';

/**
 * @import {Image} from './image.js';
 * @import {Matrix33} from '../math/matrix.js';
 * @import {SlabProjectionMode} from './types.js';
 */

/**
 * Reduction operations used to combine the slices of a slab.
 *
 * @type {Readonly<{max: number, min: number, sum: number}>}
 */
const ReduceOp = Object.freeze({
  max: 0,
  min: 1,
  sum: 2
});

/**
 * Weight correction under which a Mean slice weight is considered
 * unchanged (absorbs floating point errors of the integral weights).
 *
 * @type {number}
 */
const WEIGHT_EPSILON = 1e-12;

/**
 * Get the memory layout of a slice in a given view orientation: its
 * output order (same as {@link getSliceIterator}) as an inner and an
 * outer loop over the image buffer, and the stride along the plane
 * normal (from one slice to the next).
 *
 * The buffer offset of output pixel `outer * innerCount + inner`, in
 * the slice starting at `start`, is
 * `start + outer * outerStride + inner * innerStride`.
 *
 * @param {Image} image The image.
 * @param {Index} index The current index.
 * @param {Matrix33} [viewOrientation] The view orientation.
 * @returns {object} The layout: `start`, `normalAxis`, `normalStride`,
 *   `normalSize`, `innerCount`, `innerStride`, `outerCount`,
 *   `outerStride`.
 */
export function getSliceLayout(image, index, viewOrientation) {
  const size = image.getGeometry().getSize();
  const ncols = size.get(0);
  const nrows = size.get(1);
  const nslices = size.get(2);
  const sliceSize = size.getDimSize(2);

  let normalAxis = 2;
  let colAxis = 0;
  if (typeof viewOrientation !== 'undefined' && viewOrientation) {
    normalAxis = viewOrientation.getThirdColMajorDirection();
    colAxis = viewOrientation.getColAbsMax(0).index;
  }

  // zero-ify the non normal 3D index values (keep 4D and above)
  const posValues = index.getValues();
  const startValues = posValues.map(function (element, i) {
    return (i === normalAxis || i > 2) ? element : 0;
  });
  const start = size.indexToOffset(new Index(startValues));

  // same cases as getSliceIterator
  let inner;
  let outer;
  if (normalAxis === 2) {
    if (colAxis === 0) {
      // xyz
      inner = [ncols, 1];
      outer = [nrows, ncols];
    } else {
      // yxz
      inner = [nrows, ncols];
      outer = [ncols, 1];
    }
  } else if (normalAxis === 0) {
    if (colAxis === 1) {
      // yzx
      inner = [nrows, ncols];
      outer = [nslices, sliceSize];
    } else {
      // zyx
      inner = [nslices, sliceSize];
      outer = [nrows, ncols];
    }
  } else if (normalAxis === 1) {
    if (colAxis === 0) {
      // xzy
      inner = [ncols, 1];
      outer = [nslices, sliceSize];
    } else {
      // zxy
      inner = [nslices, sliceSize];
      outer = [ncols, 1];
    }
  } else {
    throw new Error(`Unknown direction: ${normalAxis}`);
  }

  return {
    start,
    normalAxis,
    normalStride: size.getDimSize(normalAxis),
    normalSize: size.get(normalAxis),
    centre: posValues[normalAxis],
    innerCount: inner[0],
    innerStride: inner[1],
    outerCount: outer[0],
    outerStride: outer[1]
  };
}

/**
 * Max reduction, slices contiguous in memory (normal stride of 1): the
 * inner loop goes along the slices of each output pixel.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array|Int32Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 */
function maxPixelMajor(buffer, out, start, count, layout) {
  const {innerCount, innerStride, outerCount, outerStride} = layout;
  let o = 0;
  for (let b = 0; b < outerCount; ++b) {
    let off = start + b * outerStride;
    for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
      let acc = buffer[off];
      const end = off + count;
      for (let i = off + 1; i < end; ++i) {
        const v = buffer[i];
        if (v > acc) {
          acc = v;
        }
      }
      out[o] = acc;
    }
  }
}

/**
 * Min reduction, slices contiguous in memory, see {@link maxPixelMajor}.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array|Int32Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 */
function minPixelMajor(buffer, out, start, count, layout) {
  const {innerCount, innerStride, outerCount, outerStride} = layout;
  let o = 0;
  for (let b = 0; b < outerCount; ++b) {
    let off = start + b * outerStride;
    for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
      let acc = buffer[off];
      const end = off + count;
      for (let i = off + 1; i < end; ++i) {
        const v = buffer[i];
        if (v < acc) {
          acc = v;
        }
      }
      out[o] = acc;
    }
  }
}

/**
 * Sum reduction, slices contiguous in memory, see {@link maxPixelMajor}.
 * The sum is done in the slice order.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 */
function sumPixelMajor(buffer, out, start, count, layout) {
  const {innerCount, innerStride, outerCount, outerStride} = layout;
  let o = 0;
  for (let b = 0; b < outerCount; ++b) {
    let off = start + b * outerStride;
    for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
      let acc = buffer[off];
      const end = off + count;
      for (let i = off + 1; i < end; ++i) {
        acc += buffer[i];
      }
      out[o] = acc;
    }
  }
}

/**
 * Copy one slice into the output (first slice of a slice-major
 * reduction).
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array|Int32Array} out The output.
 * @param {number} start The slice start offset.
 * @param {object} layout The slice layout.
 */
function copySlice(buffer, out, start, layout) {
  const {innerCount, innerStride, outerCount, outerStride} = layout;
  let o = 0;
  for (let b = 0; b < outerCount; ++b) {
    let off = start + b * outerStride;
    if (innerStride === 1) {
      for (let a = 0; a < innerCount; ++a) {
        out[o++] = buffer[off++];
      }
    } else {
      for (let a = 0; a < innerCount; ++a, off += innerStride) {
        out[o++] = buffer[off];
      }
    }
  }
}

/**
 * Max reduction, one slice after the other (four at a time) into the
 * output, which already holds the first slice.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array|Int32Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 */
function maxSliceMajor(buffer, out, start, count, layout) {
  const {normalStride, innerCount, innerStride, outerCount, outerStride} =
    layout;
  const d1 = normalStride;
  const d2 = 2 * normalStride;
  const d3 = 3 * normalStride;
  let s = 1;
  for (; s + 3 < count; s += 4) {
    let o = 0;
    for (let b = 0; b < outerCount; ++b) {
      let off = start + s * normalStride + b * outerStride;
      for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
        let acc = out[o];
        const v0 = buffer[off];
        const v1 = buffer[off + d1];
        const v2 = buffer[off + d2];
        const v3 = buffer[off + d3];
        if (v0 > acc) {
          acc = v0;
        }
        if (v1 > acc) {
          acc = v1;
        }
        if (v2 > acc) {
          acc = v2;
        }
        if (v3 > acc) {
          acc = v3;
        }
        out[o] = acc;
      }
    }
  }
  for (; s < count; ++s) {
    let o = 0;
    for (let b = 0; b < outerCount; ++b) {
      let off = start + s * normalStride + b * outerStride;
      for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
        const v = buffer[off];
        if (v > out[o]) {
          out[o] = v;
        }
      }
    }
  }
}

/**
 * Min reduction, slice-major, see {@link maxSliceMajor}.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array|Int32Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 */
function minSliceMajor(buffer, out, start, count, layout) {
  const {normalStride, innerCount, innerStride, outerCount, outerStride} =
    layout;
  const d1 = normalStride;
  const d2 = 2 * normalStride;
  const d3 = 3 * normalStride;
  let s = 1;
  for (; s + 3 < count; s += 4) {
    let o = 0;
    for (let b = 0; b < outerCount; ++b) {
      let off = start + s * normalStride + b * outerStride;
      for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
        let acc = out[o];
        const v0 = buffer[off];
        const v1 = buffer[off + d1];
        const v2 = buffer[off + d2];
        const v3 = buffer[off + d3];
        if (v0 < acc) {
          acc = v0;
        }
        if (v1 < acc) {
          acc = v1;
        }
        if (v2 < acc) {
          acc = v2;
        }
        if (v3 < acc) {
          acc = v3;
        }
        out[o] = acc;
      }
    }
  }
  for (; s < count; ++s) {
    let o = 0;
    for (let b = 0; b < outerCount; ++b) {
      let off = start + s * normalStride + b * outerStride;
      for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
        const v = buffer[off];
        if (v < out[o]) {
          out[o] = v;
        }
      }
    }
  }
}

/**
 * Sum reduction, slice-major, see {@link maxSliceMajor}. The sum is
 * done in the slice order (`((a + b) + c) + d`).
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 */
function sumSliceMajor(buffer, out, start, count, layout) {
  const {normalStride, innerCount, innerStride, outerCount, outerStride} =
    layout;
  const d1 = normalStride;
  const d2 = 2 * normalStride;
  const d3 = 3 * normalStride;
  let s = 1;
  for (; s + 3 < count; s += 4) {
    let o = 0;
    for (let b = 0; b < outerCount; ++b) {
      let off = start + s * normalStride + b * outerStride;
      for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
        out[o] = out[o] + buffer[off] + buffer[off + d1] +
          buffer[off + d2] + buffer[off + d3];
      }
    }
  }
  for (; s < count; ++s) {
    let o = 0;
    for (let b = 0; b < outerCount; ++b) {
      let off = start + s * normalStride + b * outerStride;
      for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
        out[o] += buffer[off];
      }
    }
  }
}

/**
 * Reduce with a per-voxel rescale (non constant rescale slope and
 * intercept): generic, one voxel at a time, the slices of a pixel in
 * order.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {Float64Array} out The output.
 * @param {number} start The first slice start offset.
 * @param {number} count The number of slices.
 * @param {object} layout The slice layout.
 * @param {number} op The reduction, see {@link ReduceOp}.
 * @param {Function} rescale The rescale function, called with the
 *   voxel value and its buffer offset.
 */
function reduceRescaled(buffer, out, start, count, layout, op, rescale) {
  const {normalStride, innerCount, innerStride, outerCount, outerStride} =
    layout;
  let o = 0;
  for (let b = 0; b < outerCount; ++b) {
    let off = start + b * outerStride;
    for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
      let acc = rescale(buffer[off], off);
      for (let s = 1; s < count; ++s) {
        const so = off + s * normalStride;
        const v = rescale(buffer[so], so);
        if (op === ReduceOp.max) {
          if (v > acc) {
            acc = v;
          }
        } else if (op === ReduceOp.min) {
          if (v < acc) {
            acc = v;
          }
        } else {
          acc += v;
        }
      }
      out[o] = acc;
    }
  }
}

/**
 * Check if a buffer is an integer typed array whose values fit in an
 * Int32Array (to use it as a max/min accumulator).
 *
 * @param {ArrayLike<number>} buffer The buffer.
 * @returns {boolean} True if Int32Array compatible.
 */
function isInt32Compatible(buffer) {
  return buffer instanceof Int8Array ||
    buffer instanceof Uint8Array ||
    buffer instanceof Uint8ClampedArray ||
    buffer instanceof Int16Array ||
    buffer instanceof Uint16Array ||
    buffer instanceof Int32Array;
}

/**
 * Reduce the slices of a slab into one output slice, reading the image
 * buffer directly (no per-pixel iterator).
 *
 * Loop order: when the slices are contiguous in memory (normal stride
 * of 1, sagittal), the inner loop goes along the slices of each output
 * pixel; otherwise the slices are reduced one after the other (four at
 * a time) into the output. The sum of a Mean projection is done in
 * the slice order, as the reference per-slice implementation.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {object} layout The slice layout, see {@link getSliceLayout}.
 * @param {number} first The first slab slice offset (from the layout
 *   start, in slices).
 * @param {number} count The number of slices.
 * @param {number} op The reduction, see {@link ReduceOp}.
 * @param {Function} [rescale] Optional per voxel rescale function,
 *   called with the voxel value and its buffer offset.
 * @returns {Float64Array} The reduced values.
 */
function reduceSlices(buffer, layout, first, count, op, rescale) {
  const start = layout.start + first * layout.normalStride;
  const length = layout.innerCount * layout.outerCount;
  const out = new Float64Array(length);

  if (typeof rescale !== 'undefined') {
    reduceRescaled(buffer, out, start, count, layout, op, rescale);
    return out;
  }

  if (layout.normalStride === 1) {
    if (op === ReduceOp.max) {
      maxPixelMajor(buffer, out, start, count, layout);
    } else if (op === ReduceOp.min) {
      minPixelMajor(buffer, out, start, count, layout);
    } else {
      sumPixelMajor(buffer, out, start, count, layout);
    }
    return out;
  }

  if (op === ReduceOp.sum) {
    copySlice(buffer, out, start, layout);
    sumSliceMajor(buffer, out, start, count, layout);
    return out;
  }

  // max/min: integer accumulator when possible (faster), the values
  // are the same
  const acc = isInt32Compatible(buffer) ? new Int32Array(length) : out;
  copySlice(buffer, acc, start, layout);
  if (op === ReduceOp.max) {
    maxSliceMajor(buffer, acc, start, count, layout);
  } else {
    minSliceMajor(buffer, acc, start, count, layout);
  }
  if (acc !== out) {
    out.set(acc);
  }
  return out;
}

/**
 * Read one slice, in the output order (see {@link getSliceLayout}).
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {object} layout The slice layout.
 * @param {number} sliceOffset The slice offset from the layout start,
 *   in slices.
 * @param {Function} [rescale] Optional per voxel rescale function,
 *   called with the voxel value and its buffer offset.
 * @returns {Float64Array} The slice values.
 */
function readSlice(buffer, layout, sliceOffset, rescale) {
  const {innerCount, innerStride, outerCount, outerStride} = layout;
  const start = layout.start + sliceOffset * layout.normalStride;
  const out = new Float64Array(innerCount * outerCount);
  if (typeof rescale === 'undefined') {
    copySlice(buffer, out, start, layout);
    return out;
  }
  let o = 0;
  for (let b = 0; b < outerCount; ++b) {
    let off = start + b * outerStride;
    for (let a = 0; a < innerCount; ++a, ++o, off += innerStride) {
      out[o] = rescale(buffer[off], off);
    }
  }
  return out;
}

/**
 * Combine the values interpolated at a slab edge that falls between two
 * slices into a max or min reduction.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {object} layout The slice layout.
 * @param {Float64Array} out The reduction output.
 * @param {number} position The edge position, in slices (not an
 *   integer).
 * @param {number} op The reduction: {@link ReduceOp} max or min.
 * @param {Function} [rescale] Optional per voxel rescale function.
 */
function combineEdge(buffer, layout, out, position, op, rescale) {
  const k = Math.floor(position);
  const t = position - k;
  const before = readSlice(buffer, layout, k - layout.centre, rescale);
  const after = readSlice(buffer, layout, k + 1 - layout.centre, rescale);
  for (let i = 0; i < out.length; ++i) {
    // same formula as interpolateSlabValue
    const v = before[i] + t * (after[i] - before[i]);
    if (op === ReduceOp.max ? v > out[i] : v < out[i]) {
      out[i] = v;
    }
  }
}

/**
 * Add a slice, multiplied by a coefficient, to a sum.
 *
 * @param {ArrayLike<number>} buffer The image buffer.
 * @param {object} layout The slice layout.
 * @param {Float64Array} out The sum.
 * @param {number} slice The slice index.
 * @param {number} coefficient The coefficient.
 * @param {Function} [rescale] Optional per voxel rescale function.
 */
function addScaledSlice(buffer, layout, out, slice, coefficient, rescale) {
  const values = readSlice(buffer, layout, slice - layout.centre, rescale);
  for (let i = 0; i < out.length; ++i) {
    out[i] += coefficient * values[i];
  }
}

/**
 * Compute a slab projection (MIP, MinIP or Mean) of the slab around the
 * given index, as a flat typed array in the same order as the values of
 * {@link getSliceIterator}.
 *
 * The slab goes from `centre - halfExtent` to `centre + halfExtent`
 * (in slices, see {@link getSlabRange}), clipped to the volume. An edge
 * that falls between two slices is linearly interpolated between them
 * (for ex 50% of slice 97 and 50% of slice 98 at 97.5):
 *
 * - MIP / MinIP: max / min of the interpolated edge values and of every
 *   slice in between (see {@link getSlabSamplePositions});
 * - Mean: mean of the interpolated values over the slab, each slice
 *   weighted by the part of the slab it covers (see
 *   {@link getSlabMeanWeights}), computed in floating point.
 *
 * Only supports single component (monochrome) images.
 *
 * @param {Image} image The image to project.
 * @param {Index} index The current index (its 4D and above values select
 *   the volume).
 * @param {boolean} isRescaled Flag for rescaled values.
 * @param {Matrix33|undefined} viewOrientation The view orientation
 *   (undefined is the image (axial) one).
 * @param {number} halfExtent The distance, in (fractional) slices, from
 *   the current slice to each slab edge, see {@link getSlabHalfExtent}
 *   (0 gives a plain slice).
 * @param {SlabProjectionMode} mode The projection mode: 'mip', 'minip'
 *   or 'mean'.
 * @returns {Float64Array} The projected values.
 */
export function projectSlab(
  image, index, isRescaled, viewOrientation, halfExtent, mode) {
  if (image.getNumberOfComponents() !== 1) {
    throw new Error(
      'Slab projection only supports single component images');
  }
  let op;
  if (mode === SlabProjectionModes.mip) {
    op = ReduceOp.max;
  } else if (mode === SlabProjectionModes.minip) {
    op = ReduceOp.min;
  } else if (mode === SlabProjectionModes.mean) {
    op = ReduceOp.sum;
  } else if (halfExtent > 0) {
    throw new Error(`Unknown slab projection mode: ${mode}`);
  } else {
    op = ReduceOp.max;
  }
  if (!halfExtent || halfExtent < 0) {
    halfExtent = 0;
  }

  const layout = getSliceLayout(image, index, viewOrientation);
  // the slab range, clipped to the volume, and the whole slices in it
  // (at least the centre one)
  const range = getSlabRange(layout.centre, halfExtent, layout.normalSize);
  const first = Math.ceil(range.start);
  const last = Math.floor(range.end);
  const count = last - first + 1;

  const buffer = image.getBuffer();
  const rescaled = isRescaled && !image.isIdentityRSI();

  // the reduction works on: the raw values (no rescale), the raw values
  // rescaled at the end (constant rsi: the rescale is linear, so it
  // commutes with the interpolation, with the weighted mean, whose
  // weights sum to 1, and, swapping max and min for a negative slope,
  // with the max/min), or the rescaled values (non constant rsi, per
  // voxel rescale function)
  let reduceOp = op;
  let rescale;
  let finalRsi;
  if (rescaled) {
    if (image.isConstantRSI()) {
      const rsi = image.getRescaleSlopeAndIntercept();
      const slope = rsi.getSlope();
      const intercept = rsi.getIntercept();
      if (slope < 0 && op !== ReduceOp.sum) {
        reduceOp = op === ReduceOp.max ? ReduceOp.min : ReduceOp.max;
      }
      finalRsi = {slope, intercept};
    } else {
      // non constant rsi: one rsi per (secondary offset) slice
      const size = image.getGeometry().getSize();
      const sliceSize = size.getDimSize(2);
      const rsiCache = new Map();
      rescale = function (value, offset) {
        const secondary = Math.floor(offset / sliceSize);
        let rsi = rsiCache.get(secondary);
        if (typeof rsi === 'undefined') {
          rsi = image.getRescaleSlopeAndIntercept(
            size.offsetToIndex(secondary * sliceSize));
          rsiCache.set(secondary, rsi);
        }
        return rsi.apply(value);
      };
    }
  }

  // reduce the whole slices
  const out = reduceSlices(
    buffer, layout, first - layout.centre, count, reduceOp, rescale);

  if (op === ReduceOp.sum) {
    // mean: the sum gives a weight of 1 to each whole slice, correct it
    // to the interpolated weights (only the slices next to the edges
    // differ) then divide by the slab length
    for (const {slice, weight} of getSlabIntegralWeights(range)) {
      const inSum = slice >= first && slice <= last ? 1 : 0;
      const correction = weight - inSum;
      if (Math.abs(correction) > WEIGHT_EPSILON) {
        addScaledSlice(buffer, layout, out, slice, correction, rescale);
      }
    }
    const length = range.end > range.start ? range.end - range.start : 1;
    for (let i = 0; i < out.length; ++i) {
      out[i] /= length;
    }
  } else {
    // max/min: add the edges that fall between two slices
    for (const position of [range.start, range.end]) {
      if (!Number.isInteger(position)) {
        combineEdge(buffer, layout, out, position, reduceOp, rescale);
      }
    }
  }

  if (typeof finalRsi !== 'undefined') {
    for (let i = 0; i < out.length; ++i) {
      out[i] = out[i] * finalRsi.slope + finalRsi.intercept;
    }
  }
  return out;
}
