// external
import Konva from 'konva';

import {
  CrosshairDragTargetType,
  ReferenceLineAxis,
  getHalfExtentFromDraggedScrollValue,
  getReferenceLineAxis,
  getSlabEdgeScrollValues
} from './crosshairGeometry.js';
import {
  DEFAULT_SLAB_OPEN_MODE,
  SlabProjectionModes,
  getActualSlabThickness
} from '../image/slab.js';

/**
 * @import {LayerGroup} from './layerGroup.js';
 * @import {ViewLayer} from './viewLayer.js';
 * @import {ViewController} from '../app/viewController.js';
 * @import {Point2D} from '../math/point.js';
 * @import {CrosshairOptions} from './types.js';
 */

/**
 * Default crosshair colour: a single colour for both reference lines and
 * for the slab edges, band and handles (no per-plane colours). An
 * embedding application can set its own, see {@link CrosshairOptions}.
 *
 * @type {string}
 */
export const defaultCrosshairColor = '#FF7C1E';

const HANDLE_SIZE = 8;
const HANDLE_HIT_SIZE = 12;
// at the minimum thickness, each handle position gets a pair of
// squares, one on each side of the reference line, their centres this
// far from it
const HANDLE_PAIR_OFFSET = 5;
// centre ring: hollow, 1px stroke
const CENTER_RING_RADIUS = 4;
const BAND_OPACITY = 0.12;
// each dashed edge line gets two handles, symmetric about the line's
// middle and inset from the panel border by this fraction of the
// line's length (two handles per edge, not one tracking the
// crosshair's own position)
const HANDLE_INSET_FRACTION = 0.2;
// Konva dash patterns (1px strokes): the reference lines are dotted,
// the slab edges dashed
const REFERENCE_LINE_DASH = [1, 2];
const SLAB_EDGE_DASH = [4, 4];

/**
 * Konva hit function: a filled HANDLE_HIT_SIZE square centred on a
 * HANDLE_SIZE rectangle shape.
 *
 * @param {Konva.Context} context The hit canvas context.
 * @param {Konva.Shape} shape The shape.
 */
function squareHitFunc(context, shape) {
  const margin = (HANDLE_HIT_SIZE - HANDLE_SIZE) / 2;
  context.beginPath();
  context.rect(-margin, -margin, HANDLE_HIT_SIZE, HANDLE_HIT_SIZE);
  context.closePath();
  context.fillShape(shape);
}

/**
 * Konva hit function: a filled HANDLE_HIT_SIZE diameter disc centred on
 * a circle shape.
 *
 * @param {Konva.Context} context The hit canvas context.
 * @param {Konva.Shape} shape The shape.
 */
function discHitFunc(context, shape) {
  context.beginPath();
  context.arc(0, 0, HANDLE_HIT_SIZE / 2, 0, Math.PI * 2, false);
  context.closePath();
  context.fillShape(shape);
}

/**
 * Clip slab edge scroll values to the volume, as the projection is
 * (see `getSlabRange` in `image/slab.js`): from the first slice (0) to
 * the last one (dimSize - 1).
 *
 * @param {number} start The start scroll value.
 * @param {number} end The end scroll value.
 * @param {number} dimSize The number of slices along the normal.
 * @returns {{start: number, end: number}} The clipped values.
 */
export function clipSlabEdgeScrollValues(start, end, dimSize) {
  const min = 0;
  const max = dimSize - 1;
  return {
    start: Math.min(max, Math.max(min, start)),
    end: Math.min(max, Math.max(min, end))
  };
}

/**
 * Get the data ids a layer group shows for crosshair linking purposes:
 * the ones of its base and slab layers.
 *
 * @param {LayerGroup} layerGroup The layer group.
 * @returns {string[]} The data ids.
 */
function getCrosshairDataIds(layerGroup) {
  const res = [];
  const base = layerGroup.getBaseViewLayer();
  if (typeof base !== 'undefined') {
    res.push(base.getDataId());
  }
  const slab = layerGroup.getSlabViewLayer();
  if (typeof slab !== 'undefined' && !res.includes(slab.getDataId())) {
    res.push(slab.getDataId());
  }
  return res;
}

/**
 * Get the crosshair links of a list of layer groups: for each one
 * showing an interactive crosshair, the other such groups it is linked
 * to (whose reference lines and slab handles it shows, and that its
 * centre drag moves).
 *
 * By default two groups are linked if their base or slab layers show
 * the same data (same data id): different series in the same stage
 * (for ex a 3x3 MPR of three series) are not linked. Explicit link
 * sets override this rule. A group with no view layer is never linked.
 *
 * @param {LayerGroup[]} layerGroups The layer groups.
 * @param {string[][]} [linkSets] Optional explicit link sets: each one a
 *   list of layer group div ids linked together; a group in no set is
 *   not linked.
 * @returns {Map<LayerGroup, LayerGroup[]>} The linked groups of each
 *   group showing an interactive crosshair.
 */
export function getCrosshairLinks(layerGroups, linkSets) {
  // a group showing no data (for ex being emptied or removed) is not
  // linked, so that it and its siblings release their links
  const interactive = layerGroups.filter(function (group) {
    return typeof group !== 'undefined' &&
      group.getShowCrosshair() &&
      group.getCrosshairInteractive() &&
      group.getNumberOfViewLayers() !== 0;
  });
  const res = new Map();
  for (const group of interactive) {
    let linked;
    if (typeof linkSets !== 'undefined') {
      const id = group.getDivId();
      const sets = linkSets.filter((set) => set.includes(id));
      linked = interactive.filter((other) => other !== group &&
        sets.some((set) => set.includes(other.getDivId())));
    } else {
      const dataIds = getCrosshairDataIds(group);
      linked = interactive.filter((other) => other !== group &&
        getCrosshairDataIds(other).some((id) => dataIds.includes(id)));
    }
    res.set(group, linked);
  }
  return res;
}

/**
 * Interactive crosshair overlay layer.
 *
 * Shows, for each linked layer group, a coloured reference line where
 * its plane intersects this one, with draggable handles to change the
 * slab thickness of that group's slab layer (see
 * {@link LayerGroup#getSlabViewLayer}), when it supports slab
 * projection. At the minimum thickness the handles are pairs of
 * squares, one on each side of the reference line; when the linked
 * view is showing a slab projection, the reference line also gets
 * dashed edges and a translucent band, clipped to the volume. Dragging
 * the crosshair's own centre (a hollow ring) moves the position in this
 * view and in the linked ones.
 *
 * Not an `EventTarget`: drags act directly on the relevant
 * `ViewController`(s), there is nothing to listen to here.
 */
export class CrosshairLayer {

  /**
   * The layer group's container div.
   *
   * @type {HTMLElement}
   */
  #containerDiv;

  /**
   * The owning layer group.
   *
   * @type {LayerGroup}
   */
  #layerGroup;

  /**
   * This layer's own div.
   *
   * @type {HTMLDivElement}
   */
  #crosshairDiv;

  /**
   * Konva stage.
   *
   * @type {Konva.Stage}
   */
  #konvaStage;

  /**
   * Konva layer.
   *
   * @type {Konva.Layer}
   */
  #konvaLayer;

  /**
   * The other layer groups linked to this one for crosshair purposes.
   *
   * @type {LayerGroup[]}
   */
  #linkedLayerGroups = [];

  /**
   * Crosshair colour, used for every reference line and for the slab
   * edges, band and handles.
   *
   * @type {string}
   */
  #color = defaultCrosshairColor;

  /**
   * Centre ring colour, undefined to use the crosshair colour.
   *
   * @type {string|undefined}
   */
  #centerColor;

  /**
   * Flag set when the shapes changed since the hit graph was last
   * drawn: the drawing is batched (deferred to the next frame), the hit
   * graph is redrawn on demand before a hit test.
   *
   * @type {boolean}
   */
  #isHitDirty = false;

  /**
   * @param {HTMLElement} containerDiv The layer group's container div.
   * @param {LayerGroup} layerGroup The owning layer group.
   */
  constructor(containerDiv, layerGroup) {
    this.#containerDiv = containerDiv;
    this.#layerGroup = layerGroup;
  }

  /**
   * Initialise the layer: create its div and Konva stage.
   *
   * @param {CrosshairOptions} [options] Options: the crosshair colour
   *   and the centre ring colour (defaults to the crosshair colour).
   */
  initialise(options) {
    if (typeof options?.color !== 'undefined') {
      this.#color = options.color;
    }
    this.#centerColor = options?.centerColor;

    const doc = this.#containerDiv.ownerDocument;
    this.#crosshairDiv = doc.createElement('div');
    this.#crosshairDiv.className = 'crosshairLayer';
    // let snapshot tools (html2canvas, or apps compositing the layer
    // group canvases) skip the crosshair
    this.#crosshairDiv.setAttribute('data-html2canvas-ignore', 'true');
    // overlay the full container; pointer-events none so clicks pass
    // through to the real view/draw layer below (hit-testing for the
    // centre/handles is done programmatically via getDragTarget, not
    // via native DOM events on this div)
    this.#crosshairDiv.style.position = 'absolute';
    this.#crosshairDiv.style.top = '0';
    this.#crosshairDiv.style.left = '0';
    this.#crosshairDiv.style.pointerEvents = 'none';
    this.#containerDiv.appendChild(this.#crosshairDiv);

    // listening must stay true (the default): Konva.Layer#getIntersection
    // only allocates its hit canvas while isListening() is true, which is
    // ancestor-aware, so a non-listening stage would keep every layer's
    // hit canvas released and getDragTarget would never find a handle
    this.#konvaStage = new Konva.Stage({
      container: this.#crosshairDiv,
      width: this.#containerDiv.offsetWidth,
      height: this.#containerDiv.offsetHeight
    });
    // avoid an unwanted scrollbar, same as DrawLayer
    this.#konvaStage.getContent().setAttribute('style', '');
    this.#konvaLayer = new Konva.Layer();
    this.#konvaStage.add(this.#konvaLayer);
  }

  /**
   * Remove this layer's div from the DOM and destroy its Konva stage.
   */
  removeFromDOM() {
    this.#konvaStage?.destroy();
    this.#konvaStage = undefined;
    this.#konvaLayer = undefined;
    this.#crosshairDiv?.remove();
    this.#crosshairDiv = undefined;
  }

  /**
   * Get the underlying Konva layer.
   *
   * @returns {Konva.Layer} The layer.
   */
  getKonvaLayer() {
    return this.#konvaLayer;
  }

  /**
   * Set the crosshair and centre ring colours, and redraw once.
   *
   * @param {string} [color] The crosshair colour, undefined for the
   *   default.
   * @param {string} [centerColor] The centre ring colour, undefined to
   *   use the crosshair colour.
   */
  setColors(color, centerColor) {
    this.#color = typeof color !== 'undefined'
      ? color : defaultCrosshairColor;
    this.#centerColor = centerColor;
    this.update();
  }

  /**
   * Get the other layer groups linked to this one for crosshair
   * purposes.
   *
   * @returns {LayerGroup[]} The linked layer groups.
   */
  getLinkedLayerGroups() {
    return this.#linkedLayerGroups;
  }

  /**
   * Set the other layer groups linked to this one for crosshair
   * purposes, and redraw.
   *
   * @param {LayerGroup[]} layerGroups The linked layer groups.
   */
  setLinkedLayerGroups(layerGroups) {
    this.#linkedLayerGroups = layerGroups;
    this.update();
  }

  /**
   * Hit test the crosshair's centre or one of its slab handles.
   *
   * @param {Point2D} displayPoint The display point to test.
   * @returns {object|undefined} A drag target descriptor
   *   (`{type: 'centre'}` or `{type: 'slab', layerGroup, axis, side}`,
   *   see {@link CrosshairDragTargetType}, side being -1 or 1 for the
   *   two squares of a minimum thickness pair, 0 otherwise), or
   *   undefined if the point does not hit anything.
   */
  getDragTarget(displayPoint) {
    if (typeof this.#konvaLayer === 'undefined') {
      return undefined;
    }
    // the batched draw may not have happened yet
    if (this.#isHitDirty) {
      this.#konvaLayer.drawHit();
      this.#isHitDirty = false;
    }
    const shape = this.#konvaLayer.getIntersection({
      x: displayPoint.getX(),
      y: displayPoint.getY()
    });
    if (shape === null) {
      return undefined;
    }
    return shape.getAttr('dragTarget');
  }

  /**
   * Recompute and redraw the crosshair's reference lines, slab edges
   * and handles.
   */
  update() {
    if (typeof this.#konvaLayer === 'undefined') {
      return;
    }
    this.#konvaLayer.destroyChildren();
    this.#konvaStage.width(this.#containerDiv.offsetWidth);
    this.#konvaStage.height(this.#containerDiv.offsetHeight);

    const baseLayer = this.#layerGroup.getSlabViewLayer();
    if (typeof baseLayer === 'undefined') {
      return;
    }
    const thisVC = baseLayer.getViewController();

    // display coordinate of each drawn reference line, by axis: the
    // centre ring is drawn where they cross
    /** @type {{[key: string]: number}} */
    const lineCoords = {};
    for (const linkedGroup of this.#linkedLayerGroups) {
      const linkedSlabLayer = linkedGroup.getSlabViewLayer();
      if (typeof linkedSlabLayer === 'undefined') {
        continue;
      }
      const linkedVC = linkedSlabLayer.getViewController();
      const axis = getReferenceLineAxis(
        thisVC.getOrientation(), linkedVC.getOrientation());
      if (typeof axis === 'undefined') {
        continue;
      }
      const coord = this.#drawReferenceLine(
        thisVC, baseLayer, linkedGroup, linkedVC, axis);
      if (typeof coord !== 'undefined') {
        lineCoords[axis] = coord;
      }
    }

    this.#drawCentreHandle(thisVC, baseLayer, lineCoords);

    // batched: several updates in the same frame (for ex the position
    // changes of the linked views during a centre drag) draw once
    this.#isHitDirty = true;
    this.#konvaLayer.batchDraw();
  }

  /**
   * Get the display coordinate, across a reference line, of a slice of
   * a linked view.
   *
   * @param {ViewController} thisVC This view's controller.
   * @param {ViewLayer} baseLayer This view's slab layer.
   * @param {ViewController} linkedVC The linked view's slab layer
   *   controller.
   * @param {string} axis 'vertical' or 'horizontal'.
   * @param {number} scrollValue The linked view's scroll (index) value.
   * @returns {number|undefined} The display x (vertical line) or y
   *   (horizontal line), undefined if outside of the canvas.
   */
  #getSliceDisplayCoord(thisVC, baseLayer, linkedVC, axis, scrollValue) {
    const currentPlanePoint = linkedVC.getPlanePositionFromPosition(
      linkedVC.getCurrentPosition());
    const worldPos = linkedVC.getPositionFromPlanePoint(
      currentPlanePoint, scrollValue);
    const planePoint = thisVC.getPlanePositionFromPosition(worldPos);
    const displayPoint = baseLayer.planePosToDisplay(planePoint);
    return axis === ReferenceLineAxis.vertical
      ? displayPoint.getX() : displayPoint.getY();
  }

  /**
   * Draw one linked view's reference line (and, if it is projecting,
   * its slab edges, band and handles). The line is drawn at the linked
   * view's current slice, the one it shows and its slab is centred on,
   * not at its current position: that position can be anywhere within
   * the slice (for ex after a centre drag), which would leave the line
   * off its slab edges and handles by up to half a slice.
   *
   * @param {ViewController} thisVC This view's controller.
   * @param {ViewLayer} baseLayer This view's slab layer.
   * @param {LayerGroup} linkedGroup The linked layer group.
   * @param {ViewController} linkedVC The linked view's slab layer
   *   controller.
   * @param {string} axis 'vertical' or 'horizontal'.
   * @returns {number|undefined} The line display coordinate, undefined
   *   if it is outside of the canvas.
   */
  #drawReferenceLine(thisVC, baseLayer, linkedGroup, linkedVC, axis) {
    const coord = this.#getSliceDisplayCoord(thisVC, baseLayer, linkedVC,
      axis, linkedVC.getCurrentIndexScrollValue());
    if (typeof coord === 'undefined') {
      return undefined;
    }

    const width = this.#containerDiv.offsetWidth;
    const height = this.#containerDiv.offsetHeight;

    this.#konvaLayer.add(new Konva.Line({
      points: axis === ReferenceLineAxis.vertical
        ? [coord, 0, coord, height] : [0, coord, width, coord],
      stroke: this.#color,
      strokeWidth: 1,
      dash: REFERENCE_LINE_DASH,
      listening: false
    }));

    if (linkedVC.canProjectSlab().canProject) {
      this.#drawSlabEdges(thisVC, baseLayer, linkedGroup, linkedVC, axis);
    }
    return coord;
  }

  /**
   * Draw a linked view's slab edges, band and handles. When the view is
   * not projecting, only the handles are drawn, as pairs on either side
   * of its reference line, so that the user can drag them to open a
   * slab. The edges and band are clipped to the volume.
   *
   * @param {ViewController} thisVC This view's controller.
   * @param {ViewLayer} baseLayer This view's slab layer.
   * @param {LayerGroup} linkedGroup The linked layer group.
   * @param {ViewController} linkedVC The linked view's slab layer
   *   controller.
   * @param {string} axis 'vertical' or 'horizontal'.
   */
  #drawSlabEdges(thisVC, baseLayer, linkedGroup, linkedVC, axis) {
    const halfExtent = linkedVC.getSlabHalfExtent();
    const isProjecting = halfExtent > 0;
    const centreScrollValue = linkedVC.getCurrentIndexScrollValue();
    // not projecting: the edges sit on the reference line
    let {start, end} = isProjecting
      ? getSlabEdgeScrollValues(centreScrollValue, halfExtent)
      : {start: centreScrollValue, end: centreScrollValue};
    // clip the drawing to the volume (the projection is clipped too),
    // the drag logic is unchanged (symmetric)
    const dimSize = linkedVC.getImageSize().get(2);
    if (isProjecting) {
      ({start, end} = clipSlabEdgeScrollValues(start, end, dimSize));
    }
    const getDisplayCoord = (scrollValue) => this.#getSliceDisplayCoord(
      thisVC, baseLayer, linkedVC, axis, scrollValue);
    // the display coordinate is affine in the scroll value: extrapolate
    // it from the reference line and a neighbour slice, so that edges
    // outside of the canvas (planePosToDisplay gives undefined) can
    // still be drawn (clipped by the canvas)
    const lineCoord = getDisplayCoord(centreScrollValue);
    if (typeof lineCoord === 'undefined') {
      return;
    }
    let getCoord = (/** @type {number} */ _scrollValue) => lineCoord;
    if (isProjecting) {
      const neighbour = centreScrollValue + 1 < dimSize
        ? centreScrollValue + 1 : centreScrollValue - 1;
      const neighbourCoord = getDisplayCoord(neighbour);
      if (typeof neighbourCoord === 'undefined') {
        return;
      }
      const perSlice = (neighbourCoord - lineCoord) /
        (neighbour - centreScrollValue);
      getCoord = (scrollValue) =>
        lineCoord + (scrollValue - centreScrollValue) * perSlice;
    }

    const startCoord = getCoord(start);
    const endCoord = getCoord(end);

    const width = this.#containerDiv.offsetWidth;
    const height = this.#containerDiv.offsetHeight;
    const color = this.#color;
    const lo = Math.min(startCoord, endCoord);
    const hi = Math.max(startCoord, endCoord);

    // translucent band
    if (isProjecting) {
      const isVertical = axis === ReferenceLineAxis.vertical;
      this.#konvaLayer.add(new Konva.Rect(isVertical ? {
        x: lo,
        y: 0,
        width: hi - lo,
        height,
        fill: color,
        opacity: BAND_OPACITY,
        listening: false
      } : {
        x: 0,
        y: lo,
        width,
        height: hi - lo,
        fill: color,
        opacity: BAND_OPACITY,
        listening: false
      }));
    }

    // handle positions along the line: symmetric about its middle,
    // inset from the panel border (not tracking the crosshair's own
    // position)
    const lineLength = axis === ReferenceLineAxis.vertical ? height : width;
    const insets = [
      lineLength * HANDLE_INSET_FRACTION,
      lineLength * (1 - HANDLE_INSET_FRACTION)
    ];
    // projecting: one handle at each end of each dashed edge;
    // minimum thickness: a pair of handles, one on each side of the
    // reference line (no dashed edge, the line is already there)
    const handleOffsets = isProjecting
      ? [{coord: lo, side: 0}, {coord: hi, side: 0}]
      : [
        {coord: lo - HANDLE_PAIR_OFFSET, side: -1},
        {coord: lo + HANDLE_PAIR_OFFSET, side: 1}
      ];
    if (isProjecting) {
      for (const coord of [lo, hi]) {
        this.#konvaLayer.add(new Konva.Line({
          points: axis === ReferenceLineAxis.vertical
            ? [coord, 0, coord, height] : [0, coord, width, coord],
          stroke: color,
          strokeWidth: 1,
          dash: SLAB_EDGE_DASH,
          listening: false
        }));
      }
    }
    for (const {coord, side} of handleOffsets) {
      for (const inset of insets) {
        const handleX = axis === ReferenceLineAxis.vertical ? coord : inset;
        const handleY = axis === ReferenceLineAxis.vertical ? inset : coord;
        const handle = new Konva.Rect({
          x: handleX - HANDLE_SIZE / 2,
          y: handleY - HANDLE_SIZE / 2,
          width: HANDLE_SIZE,
          height: HANDLE_SIZE,
          fill: color,
          listening: true,
          // exact 12px hit square centred on the handle
          hitFunc: squareHitFunc
        });
        handle.setAttr('dragTarget', {
          type: CrosshairDragTargetType.slab,
          layerGroup: linkedGroup,
          axis,
          side
        });
        this.#konvaLayer.add(handle);
      }
    }
  }

  /**
   * Draw the crosshair's centre handle, a hollow ring where the
   * reference lines cross, with a filled 12px hit disc. Along an axis
   * with no reference line, the ring is at this view's own position.
   *
   * @param {ViewController} thisVC This view's controller.
   * @param {ViewLayer} baseLayer This view's slab layer.
   * @param {{[key: string]: number}} lineCoords The display coordinate
   *   of the drawn reference lines, by axis ('vertical' gives x,
   *   'horizontal' gives y).
   */
  #drawCentreHandle(thisVC, baseLayer, lineCoords) {
    const planePoint = thisVC.getPlanePositionFromPosition(
      thisVC.getCurrentPosition());
    const displayPoint = baseLayer.planePosToDisplay(planePoint);
    const x = lineCoords[ReferenceLineAxis.vertical] ?? displayPoint.getX();
    const y = lineCoords[ReferenceLineAxis.horizontal] ??
      displayPoint.getY();
    if (typeof x === 'undefined' || typeof y === 'undefined') {
      return;
    }
    const handle = new Konva.Circle({
      x,
      y,
      radius: CENTER_RING_RADIUS,
      stroke: typeof this.#centerColor !== 'undefined'
        ? this.#centerColor : this.#color,
      strokeWidth: 1,
      listening: true,
      // the ring has no fill: hit test a filled disc instead
      hitFunc: discHitFunc
    });
    handle.setAttr('dragTarget', {type: CrosshairDragTargetType.centre});
    this.#konvaLayer.add(handle);
  }

}

/**
 * Apply a drag of the crosshair's centre: move the position of this
 * view and of the linked layer groups (no position binder needed;
 * linked groups show the same data, see
 * {@link StageController#setCrosshairLinkedGroups}).
 *
 * @param {ViewController} thisVC This view's controller.
 * @param {ViewLayer} baseLayer This view's (slab) layer.
 * @param {Point2D} displayPoint The new display point.
 * @param {LayerGroup[]} [linkedGroups] The linked layer groups.
 */
export function applyCrosshairCentreDrag(
  thisVC, baseLayer, displayPoint, linkedGroups) {
  const planePoint = baseLayer.displayToPlanePos(displayPoint);
  const worldPosition = thisVC.getPositionFromPlanePoint(planePoint);
  thisVC.setCurrentPosition(worldPosition);
  if (typeof linkedGroups === 'undefined') {
    return;
  }
  for (const group of linkedGroups) {
    const vc = group.getSlabViewLayer()?.getViewController();
    if (typeof vc === 'undefined') {
      continue;
    }
    // skip unchanged positions (for ex already set by a position
    // binder): avoids redundant events and redraws
    const index = vc.getIndexFromPosition(worldPosition);
    const current = vc.getCurrentIndex();
    if (typeof current !== 'undefined' && current.canCompare(index) &&
      current.compare(index).length === 0) {
      continue;
    }
    vc.setCurrentPosition(worldPosition);
  }
}

/**
 * Apply a drag of a slab handle to the linked layer group it belongs
 * to: the thickness is computed from the group's slab layer (see
 * {@link LayerGroup#getSlabViewLayer}) and set on each of its
 * {@link LayerGroup#getSlabViewLayers}, 0 when the drag closes the
 * slab. If the drag opens a slab on a
 * layer with no projection mode, the layer takes the slab layer's mode,
 * MIP if it has none, otherwise the slab would not show.
 *
 * @param {ViewController} thisVC This view's controller.
 * @param {ViewLayer} baseLayer This view's (slab) layer.
 * @param {LayerGroup} linkedGroup The linked layer group the handle
 *   belongs to.
 * @param {Point2D} displayPoint The new display point.
 */
export function applyCrosshairSlabDrag(
  thisVC, baseLayer, linkedGroup, displayPoint) {
  const linkedLayers = linkedGroup.getSlabViewLayers();
  if (linkedLayers.length === 0) {
    return;
  }
  const linkedVC = linkedLayers[0].getViewController();

  const planePoint = baseLayer.displayToPlanePos(displayPoint);
  const worldPosition = thisVC.getPositionFromPlanePoint(planePoint);
  const draggedPoint = linkedVC.getPointFromPosition(worldPosition);
  const draggedScrollValue =
    draggedPoint.getValues()[linkedVC.getScrollDimIndex()];

  const centreScrollValue = linkedVC.getCurrentIndexScrollValue();
  const halfExtent = getHalfExtentFromDraggedScrollValue(
    draggedScrollValue, centreScrollValue);
  // a drag beyond the volume gives at most its full extent; a closed
  // slab is 0, not the slab layer's spacing: that spacing could still
  // be a slab on a layer with a finer one (for ex a CT under a PET)
  const thickness = halfExtent > 0
    ? Math.min(
      getActualSlabThickness(halfExtent, linkedVC.getSlabSpacing()),
      linkedVC.getMaxSlabThickness())
    : 0;
  let mode = linkedVC.getSlabProjectionMode();
  if (halfExtent > 0 && mode === SlabProjectionModes.none) {
    mode = DEFAULT_SLAB_OPEN_MODE;
  }
  for (const layer of linkedLayers) {
    const vc = layer.getViewController();
    vc.setSlabThickness(thickness);
    if (halfExtent > 0 &&
      vc.getSlabProjectionMode() === SlabProjectionModes.none) {
      vc.setSlabProjectionMode(mode);
    }
  }
}
