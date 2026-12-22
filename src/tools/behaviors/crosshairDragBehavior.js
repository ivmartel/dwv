import {DragBehavior} from './dragBehavior.js';
import {
  applyCrosshairCentreDrag,
  applyCrosshairSlabDrag
} from '../../gui/crosshairLayer.js';
import {CrosshairDragTargetType} from '../../gui/crosshairGeometry.js';

/**
 * @import {Point2D} from '../../math/point.js';
 * @import {LayerGroup} from '../../gui/layerGroup.js';
 * @import {DragStep} from './dragBehavior.js';
 */

/**
 * Drag behavior for the interactive crosshair's centre and slab
 * handles. Not tied to a particular tool: {@link LayerGroupPointer}
 * checks it before the active tool's own drag behavior, so a crosshair
 * handle or centre takes priority within its hit area, whatever tool is
 * selected.
 */
export class CrosshairDragBehavior extends DragBehavior {

  /**
   * The hit drag target, set in {@link canStart}.
   *
   * @type {object|undefined}
   */
  #target;

  /**
   * Check if a crosshair centre or handle is under the pointer.
   *
   * @param {Point2D} point The pointer position.
   * @param {LayerGroup} layerGroup The layer group under the pointer.
   * @returns {boolean} True if a drag may begin.
   */
  canStart(point, layerGroup) {
    const target = layerGroup?.getCrosshairDragTarget?.(point);
    if (typeof target === 'undefined') {
      return false;
    }
    this.#target = target;
    return true;
  }

  /**
   * Apply a drag step: move the position of this view and of the
   * linked ones (centre) or change the slab thickness of the linked
   * view the handle belongs to (slab handle).
   *
   * @param {DragStep} _drag Unused, {@link prevPoint} already holds the
   *   current pointer position.
   * @param {LayerGroup} layerGroup The layer group under the pointer.
   */
  onDrag(_drag, layerGroup) {
    const target = this.#target;
    if (typeof target === 'undefined') {
      return;
    }
    const baseLayer = layerGroup.getSlabViewLayer();
    if (typeof baseLayer === 'undefined') {
      return;
    }
    const thisVC = baseLayer.getViewController();
    if (target.type === CrosshairDragTargetType.centre) {
      applyCrosshairCentreDrag(thisVC, baseLayer, this.prevPoint,
        layerGroup.getCrosshairLinkedGroups());
    } else if (target.type === CrosshairDragTargetType.slab) {
      applyCrosshairSlabDrag(
        thisVC, baseLayer, target.layerGroup, this.prevPoint);
    }
  }

  /**
   * Clear the drag anchors and the hit target.
   */
  reset() {
    super.reset();
    this.#target = undefined;
  }

}
