import {SLAB_HALF_EXTENT_STEP} from '../image/slab.js';

/**
 * @import {Matrix33} from '../math/matrix.js';
 */

/**
 * Display axis along which a linked view's reference line is drawn.
 *
 * @type {Readonly<{vertical: string, horizontal: string}>}
 */
export const ReferenceLineAxis = Object.freeze({
  vertical: 'vertical',
  horizontal: 'horizontal'
});

/**
 * Type of a crosshair drag target: its centre ring or a slab handle.
 *
 * @type {Readonly<{centre: string, slab: string}>}
 */
export const CrosshairDragTargetType = Object.freeze({
  centre: 'centre',
  slab: 'slab'
});

/**
 * Get the native axis (0, 1 or 2) a view orientation scrolls through
 * (its plane normal), defaulting to 2 (z) for an undefined orientation
 * (the data aquisition orientation).
 *
 * @param {Matrix33} [orientation] The view orientation.
 * @returns {number} The native axis index.
 */
export function getNormalAxis(orientation) {
  return typeof orientation !== 'undefined'
    ? orientation.getThirdColMajorDirection() : 2;
}

/**
 * Get the native axis (0, 1 or 2) a view orientation uses as its first
 * (horizontal, 'x') in-plane direction, defaulting to 0 for an
 * undefined orientation (the data aquisition orientation).
 *
 * @param {Matrix33} [orientation] The view orientation.
 * @returns {number} The native axis index.
 */
export function getHorizontalAxis(orientation) {
  return typeof orientation !== 'undefined'
    ? orientation.getColAbsMax(0).index : 0;
}

/**
 * Get the axis along which a linked view's reference line should be
 * drawn on a view with the given orientation: 'vertical' if the linked
 * view's plane normal aligns with this view's horizontal (x) direction,
 * 'horizontal' if it aligns with the vertical (y) direction, or
 * undefined if both views share the same plane normal (the same plane:
 * there is no meaningful intersection line to draw).
 *
 * Only meaningful for orthogonal views of the same image (no oblique
 * planes).
 *
 * @param {Matrix33} [thisOrientation] This view's orientation.
 * @param {Matrix33} [linkedOrientation] The linked view's orientation.
 * @returns {string|undefined} 'vertical', 'horizontal' or undefined.
 */
export function getReferenceLineAxis(thisOrientation, linkedOrientation) {
  const thisNormalAxis = getNormalAxis(thisOrientation);
  const linkedNormalAxis = getNormalAxis(linkedOrientation);
  if (linkedNormalAxis === thisNormalAxis) {
    return undefined;
  }
  const thisHorizontalAxis = getHorizontalAxis(thisOrientation);
  return linkedNormalAxis === thisHorizontalAxis
    ? ReferenceLineAxis.vertical : ReferenceLineAxis.horizontal;
}

/**
 * Get the scroll (index) values of a slab's edges, at `+/-halfExtent`
 * slices from the centre (`+/-thickness/2`).
 *
 * @param {number} centreScrollValue The slab centre's scroll value.
 * @param {number} halfExtent The slab half extent, in (fractional)
 *   slices, 0 if not projecting.
 * @returns {{start: number, end: number}} The edges' scroll values.
 */
export function getSlabEdgeScrollValues(centreScrollValue, halfExtent) {
  return {
    start: centreScrollValue - halfExtent,
    end: centreScrollValue + halfExtent
  };
}

/**
 * Get the half extent, in slices, implied by dragging a slab edge
 * handle to a given scroll value: the inverse of
 * {@link getSlabEdgeScrollValues}, in steps of half a slice (so that the
 * thickness is a multiple of the slice spacing). A half extent up to
 * half a slice (one slice spacing thick) gives 0, a plain slice.
 *
 * @param {number} draggedScrollValue The scroll value the edge was
 *   dragged to.
 * @param {number} centreScrollValue The slab centre's scroll value.
 * @returns {number} The half extent, >= 0 (0 means a plain slice).
 */
export function getHalfExtentFromDraggedScrollValue(
  draggedScrollValue, centreScrollValue) {
  const distance = Math.abs(draggedScrollValue - centreScrollValue);
  const halfExtent = Math.round(distance / SLAB_HALF_EXTENT_STEP) *
    SLAB_HALF_EXTENT_STEP;
  return halfExtent <= SLAB_HALF_EXTENT_STEP ? 0 : halfExtent;
}
