// @vitest-environment jsdom
import {describe, test, assert, vi, afterEach} from 'vitest';
import {LayerGroup} from '../../src/gui/layerGroup.js';
import {View} from '../../src/image/view.js';
import {Image} from '../../src/image/image.js';
import {Geometry} from '../../src/image/geometry.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Point, Point3D, Point2D} from '../../src/math/point.js';
import {Index} from '../../src/math/index.js';
import {getIdentityMat33} from '../../src/math/matrix.js';
import {
  getMatrixFromName,
  getViewOrientation
} from '../../src/math/orientation.js';
import {
  defaultCrosshairColor,
  applyCrosshairCentreDrag,
  applyCrosshairSlabDrag,
  clipSlabEdgeScrollValues,
  getCrosshairLinks
} from '../../src/gui/crosshairLayer.js';
import Konva from 'konva';

/**
 * @file Tests for the 'gui/crosshairLayer.js' file.
 */

/**
 * Counter for unique axial container div ids.
 */
let axialDivCount = 0;

/**
 * Build a real axial layer group over a small synthetic 5 slice,
 * 4x4 monochrome image.
 *
 * @param {number} [px] The container size in pixels (defaults to 4,
 *   ie 1px per voxel).
 * @returns {{layerGroup: LayerGroup, image: Image, div: HTMLElement}}
 *   The layer group, its (shared) image and its container div.
 */
function getAxialLayerGroup(px = 4) {
  const imgSize0 = new Size([4, 4, 1]);
  const imgSpacing0 = new Spacing([1, 1, 1]);
  const imgOrigin0 = new Point3D(0, 0, 0);
  const geometry = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
  for (let k = 1; k < 5; ++k) {
    geometry.appendOrigin(new Point3D(0, 0, k), k);
  }
  const buffer = new Array(4 * 4 * 5).fill(0);
  const image = new Image(geometry, buffer);
  image.setMeta({BitsStored: 8});
  const view = new View(image);
  view.setOrientation(getIdentityMat33());
  // off-centre on purpose: a regression test relies on the handles not
  // landing on the container's geometric middle by coincidence
  view.setCurrentIndex(new Index([2, 3, 2]), true);

  const div = document.createElement('div');
  div.id = `axial${axialDivCount++}`;
  document.body.appendChild(div);
  Object.defineProperty(div, 'offsetWidth', {value: px, configurable: true});
  Object.defineProperty(div, 'offsetHeight', {value: px, configurable: true});

  const layerGroup = new LayerGroup(div);
  const viewLayer = layerGroup.addViewLayer();
  vi.spyOn(viewLayer, 'draw').mockImplementation(() => {});
  viewLayer.setView(view, 'data0');
  viewLayer.initialise({x: 4, y: 4}, {x: 1, y: 1}, 1);
  viewLayer.fitToContainer({x: px, y: px}, px / 4, {x: 0, y: 0});

  return {layerGroup, image, div};
}

/**
 * Build a mock sagittal layer group over the given (shared) image: a
 * lightweight ViewController-like mock, following the style already
 * used for binder tests in 'tests/gui/layerGroup.test.js'.
 *
 * @param {Image} image The (shared) image.
 * @param {number} centreScrollValue The sagittal view's current
 *   (native x) scroll index.
 * @param {number} slabHalfExtent The sagittal view's slab half extent.
 * @param {boolean} [canProject] Can the view be slab projected
 *   (defaults to true).
 * @returns {object} The mock layer group.
 */
function getMockSagittalLayerGroup(
  image, centreScrollValue, slabHalfExtent, canProject = true) {
  const orientation = getMatrixFromName('sagittal');
  const geometry = image.getGeometry();
  const vc = {
    getSlabSpacing: () => 1,
    getSlabHalfExtent: () => slabHalfExtent,
    isSlabProjection: () => slabHalfExtent > 0,
    canProjectSlab: () => ({canProject, reason: undefined}),
    getIndexFromPosition: (point) => geometry.worldToIndex(point),
    getPointFromPosition: (point) => geometry.worldToPoint(point),
    slabProjectionMode: 'none',
    slabThickness: 0,
    getSlabProjectionMode() {
      return this.slabProjectionMode;
    },
    setSlabProjectionMode(mode) {
      this.slabProjectionMode = mode;
    },
    setSlabThickness(thickness) {
      this.slabThickness = thickness;
    },
    getOrientation: () => orientation,
    getScrollDimIndex: () => orientation.getThirdColMajorDirection(),
    getMaxSlabThickness: () => geometry.getSize().get(
      orientation.getThirdColMajorDirection()),
    getImageSize: () => geometry.getSize(orientation),
    getCurrentPosition: () => geometry.indexToWorld(
      new Index([centreScrollValue, 2, 2])),
    getCurrentIndexScrollValue: () => centreScrollValue,
    getPlanePositionFromPosition: (point) => {
      // sagittal plane coordinates: (y, z) of the world position
      const index = geometry.worldToIndex(point);
      return new Point2D(index.get(1), index.get(2));
    },
    getPositionFromPlanePoint: (point2D, k) => geometry.indexToWorld(
      new Index([
        typeof k === 'undefined' ? centreScrollValue : k,
        point2D.getX(),
        point2D.getY()
      ]))
  };
  const vl = {
    getViewController: () => vc,
    getDataId: () => 'data0'
  };
  return Object.assign(new EventTarget(), {
    getBaseViewLayer: () => vl,
    getSlabViewLayer: () => vl,
    getSlabViewLayers: () => [vl]
  });
}

/**
 * Build a synthetic 5 slice, 4x4 monochrome image (1mm spacing by
 * default).
 *
 * @param {number} [spacingX] The x spacing, in mm.
 * @param {number} [originX] The x origin, in mm.
 * @returns {Image} The image.
 */
function getImage(spacingX = 1, originX = 0) {
  const geometry = new Geometry(
    [new Point3D(originX, 0, 0)], new Size([4, 4, 1]),
    new Spacing([spacingX, 1, 1]));
  for (let k = 1; k < 5; ++k) {
    geometry.appendOrigin(new Point3D(originX, 0, k), k);
  }
  const image = new Image(geometry, new Array(4 * 4 * 5).fill(0),
    ['0', '1', '2', '3', '4']);
  image.setMeta({BitsStored: 8});
  return image;
}

/**
 * Build a real, empty, layer group in a square container.
 *
 * @param {string} id The container div id.
 * @param {number} px The container size in pixels.
 * @returns {LayerGroup} The layer group.
 */
function getEmptyLayerGroup(id, px) {
  const div = document.createElement('div');
  div.id = id;
  document.body.appendChild(div);
  Object.defineProperty(div, 'offsetWidth', {value: px, configurable: true});
  Object.defineProperty(div, 'offsetHeight', {value: px, configurable: true});
  return new LayerGroup(div);
}

/**
 * Add a real view layer to a layer group, at index [2, 3, 2].
 *
 * @param {LayerGroup} layerGroup The layer group.
 * @param {Image} image The image.
 * @param {string} orientationName The view orientation name.
 * @param {string} dataId The data id.
 * @param {number} px The container size in pixels.
 * @returns {ViewLayer} The view layer.
 */
function addViewLayer(layerGroup, image, orientationName, dataId, px) {
  // same view orientation as the stage controller (an axis permutation)
  const orientation = getViewOrientation(
    image.getGeometry().getOrientation(), getMatrixFromName(orientationName));
  const view = new View(image);
  view.setOrientation(orientation);
  view.setCurrentIndex(new Index([2, 3, 2]), true);
  const viewLayer = layerGroup.addViewLayer();
  vi.spyOn(viewLayer, 'draw').mockImplementation(() => {});
  viewLayer.setView(view, dataId);
  const geometry = image.getGeometry();
  const size2D = geometry.getSize(orientation).get2D();
  const spacing2D = geometry.getSpacing(orientation).get2D();
  viewLayer.initialise(size2D, spacing2D, 1);
  const maxWorld = Math.max(
    size2D.x * spacing2D.x, size2D.y * spacing2D.y);
  viewLayer.fitToContainer({x: px, y: px}, px / maxWorld, {x: 0, y: 0});
  return viewLayer;
}

/**
 * Get the display point of an axial index (x, 1, 2).
 *
 * @param {LayerGroup} axial The axial layer group.
 * @param {Image} image The image.
 * @param {number} i The x index (can be fractional).
 * @param {number} [j] The y index.
 * @returns {Point2D} The display point.
 */
function getAxialDisplay(axial, image, i, j = 1) {
  const layer = axial.getBaseViewLayer();
  const vc = layer.getViewController();
  const pos = image.getGeometry().indexToWorld(new Index([i, j, 2]));
  return layer.planePosToDisplay(vc.getPlanePositionFromPosition(pos));
}

/**
 * Get the display x of an axial x index, possibly outside of the
 * canvas: extrapolated from the display of indices 0 and 1 (the
 * mapping is affine).
 *
 * @param {LayerGroup} axial The axial layer group.
 * @param {Image} image The image.
 * @param {number} i The x index (can be fractional or out of range).
 * @returns {number} The display x.
 */
function getAxialDisplayX(axial, image, i) {
  const x0 = getAxialDisplay(axial, image, 0).getX();
  const x1 = getAxialDisplay(axial, image, 1).getX();
  return x0 + i * (x1 - x0);
}

/**
 * Get the Konva layer of a layer group's interactive crosshair, found
 * through the DOM: the crosshair Konva stage lives in a div appended to
 * the layer group's container div.
 *
 * @param {LayerGroup} layerGroup The layer group.
 * @returns {Konva.Layer|undefined} The crosshair Konva layer.
 */
function getCrosshairKonvaLayer(layerGroup) {
  const div = document.getElementById(layerGroup.getDivId());
  const stage = Konva.stages.find(
    (item) => item.container().parentElement === div);
  return stage?.getLayers()[0];
}

/**
 * Get the slab handle shapes of a crosshair layer.
 *
 * @param {LayerGroup} layerGroup The layer group.
 * @returns {Konva.Shape[]} The handle shapes.
 */
function getSlabHandles(layerGroup) {
  return getCrosshairKonvaLayer(layerGroup).getChildren()
    .filter((shape) => shape.getAttr('dragTarget')?.type === 'slab');
}

/**
 * Get the centre of a Konva rectangle.
 *
 * @param {Konva.Shape} shape The shape.
 * @returns {Point2D} The centre.
 */
function getRectCentre(shape) {
  return new Point2D(
    shape.x() + shape.width() / 2, shape.y() + shape.height() / 2);
}

describe('gui', () => {

  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  /**
   * Tests for the interactive crosshair's reference line and slab
   * handles.
   */
  test('CrosshairLayer draws a reference line and slab handles', () => {
    const {layerGroup: axial, image} = getAxialLayerGroup();

    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);

    // cannot project (for ex a mask): only a reference line and the
    // centre handle
    const sagittalNoProject = getMockSagittalLayerGroup(image, 2, 0, false);
    axial.setCrosshairLinkedGroups([sagittalNoProject]);

    assert.isDefined(getCrosshairKonvaLayer(axial));
    const children = getCrosshairKonvaLayer(axial).getChildren();
    assert.equal(children.length, 2, 'line + centre handle, no slab');

    // not projecting: line + 2 pairs of slab handles, one square on
    // each side of the line (no band, no dashed edge) + centre handle
    const sagittalNoSlab = getMockSagittalLayerGroup(image, 2, 0);
    axial.setCrosshairLinkedGroups([sagittalNoSlab]);
    const children1 = getCrosshairKonvaLayer(axial).getChildren();
    assert.equal(children1.length, 6,
      'line + 2 pairs of handles + centre handle');
    const handlesOnLine = children1.filter(
      (shape) => shape.getAttr('dragTarget')?.type === 'slab');
    assert.equal(handlesOnLine.length, 4);

    // now projecting: line + band + 2 dashed edges + 2 handles per
    // edge (4 total) + centre handle
    const sagittalSlab = getMockSagittalLayerGroup(image, 2, 1);
    axial.setCrosshairLinkedGroups([sagittalSlab]);
    const children2 = getCrosshairKonvaLayer(axial).getChildren();
    assert.equal(children2.length, 9,
      'line + band + 2 dashed edges + 4 handles + centre handle');

    // exactly one centre handle and four slab handles, each carrying
    // the expected drag target metadata
    const dragTargets = children2
      .map((shape) => shape.getAttr('dragTarget'))
      .filter((target) => typeof target !== 'undefined');
    assert.equal(
      dragTargets.filter((target) => target.type === 'centre').length, 1);
    const slabTargets = dragTargets.filter(
      (target) => target.type === 'slab');
    assert.equal(slabTargets.length, 4);
    assert.ok(slabTargets.every((target) => target.axis === 'vertical'));
    assert.ok(
      slabTargets.every((target) => target.layerGroup === sagittalSlab));

    // regression test: the slab handles sit at two symmetric insets
    // from the panel's top/bottom border (here 20%/80% of the 4px
    // test container height, ie 0.8 and 3.2), two per edge line, not
    // clustered on the crosshair's own centre nor at the panel's
    // geometric middle
    const slabShapes = children2.filter(
      (shape) => shape.getAttr('dragTarget')?.type === 'slab');
    const handleYs = slabShapes
      .map((shape) => shape.y() + shape.height() / 2)
      .sort((a, b) => a - b);
    const height = 4;
    const insetLo = height * 0.2;
    const insetHi = height * 0.8;
    assert.approximately(handleYs[0], insetLo, 0.5);
    assert.approximately(handleYs[1], insetLo, 0.5);
    assert.approximately(handleYs[2], insetHi, 0.5);
    assert.approximately(handleYs[3], insetHi, 0.5);
  });

  /**
   * Tests for {@link applyCrosshairSlabDrag}: dragging a handle away
   * from the reference line of a view with no projection mode opens a
   * slab and switches it to MIP; dragging back keeps the mode.
   */
  test('applyCrosshairSlabDrag opens a MIP slab', () => {
    const {layerGroup: axial, image} = getAxialLayerGroup();
    const baseLayer = axial.getBaseViewLayer();
    const axialVC = baseLayer.getViewController();
    const sagittal = getMockSagittalLayerGroup(image, 1, 0);
    const sagittalVC = sagittal.getBaseViewLayer().getViewController();

    /**
     * Get the display point at an axial (x) index of the current row.
     *
     * @param {number} i The x index.
     * @returns {Point2D} The display point.
     */
    const getDisplayAtX = (i) => {
      const pos = image.getGeometry().indexToWorld(new Index([i, 1, 2]));
      return baseLayer.planePosToDisplay(
        axialVC.getPlanePositionFromPosition(pos));
    };

    // on the line: still a single slice, mode unchanged
    applyCrosshairSlabDrag(axialVC, baseLayer, sagittal, getDisplayAtX(1));
    assert.equal(sagittalVC.slabThickness, 0);
    assert.equal(sagittalVC.slabProjectionMode, 'none');

    // two slices away: half extent 2, 4 slices thick, MIP
    applyCrosshairSlabDrag(axialVC, baseLayer, sagittal, getDisplayAtX(3));
    assert.equal(sagittalVC.slabThickness, 4);
    assert.equal(sagittalVC.slabProjectionMode, 'mip');

    // an existing mode is kept
    sagittalVC.slabProjectionMode = 'mean';
    applyCrosshairSlabDrag(axialVC, baseLayer, sagittal, getDisplayAtX(3));
    assert.equal(sagittalVC.slabProjectionMode, 'mean');
  });

  /**
   * Get the display point of a (possibly fractional) world position
   * in a view layer.
   *
   * @param {ViewLayer} layer The view layer.
   * @param {number[]} values The world position values.
   * @returns {Point2D} The display point.
   */
  const getDisplayAt = (layer, values) => layer.planePosToDisplay(
    layer.getViewController().getPlanePositionFromPosition(
      new Point(values)));

  /**
   * Tests for {@link applyCrosshairSlabDrag} with fractional drags: the
   * dragged scroll value is not rounded to a slice, so half slice steps
   * are reachable and the drag is symmetric, on an x (sagittal) and a
   * z (axial) scroll axis.
   */
  test('applyCrosshairSlabDrag fractional drags', () => {
    const px = 100;
    const image = getImage();
    const axial = getEmptyLayerGroup('axial', px);
    const axialLayer = addViewLayer(axial, image, 'axial', 'data0', px);
    const sagittal = getEmptyLayerGroup('sagittal', px);
    const sagittalLayer =
      addViewLayer(sagittal, image, 'sagittal', 'data0', px);
    const axialVC = axialLayer.getViewController();
    const sagittalVC = sagittalLayer.getViewController();
    // current index [2, 3, 2], world = index (1mm, identity)
    const cases = [
      {offset: 0.3, thickness: 0, mode: 'none'},
      {offset: -0.3, thickness: 0, mode: 'none'},
      {offset: 1.5, thickness: 3, mode: 'mip'},
      {offset: -1.5, thickness: 3, mode: 'mip'}
    ];
    for (const {offset, thickness, mode} of cases) {
      // x scroll axis: drag on the axial view, sagittal slab
      sagittalVC.setSlabThickness(1);
      sagittalVC.setSlabProjectionMode('none');
      applyCrosshairSlabDrag(axialVC, axialLayer, sagittal,
        getDisplayAt(axialLayer, [2 + offset, 1, 2]));
      assert.approximately(sagittalVC.getSlabThickness(), thickness, 1e-6,
        `x ${offset}`);
      assert.equal(sagittalVC.getSlabProjectionMode(), mode, `x ${offset}`);

      // z scroll axis: drag on the sagittal view, axial slab
      axialVC.setSlabThickness(1);
      axialVC.setSlabProjectionMode('none');
      applyCrosshairSlabDrag(sagittalVC, sagittalLayer, axial,
        getDisplayAt(sagittalLayer, [2, 1, 2 + offset]));
      assert.approximately(axialVC.getSlabThickness(), thickness, 1e-6,
        `z ${offset}`);
      assert.equal(axialVC.getSlabProjectionMode(), mode, `z ${offset}`);
    }
  });

  /**
   * Tests for {@link CrosshairLayer#getDragTarget}, hit-testing the
   * centre handle.
   */
  test('CrosshairLayer getDragTarget finds the centre handle', () => {
    const {layerGroup: axial, image} = getAxialLayerGroup();
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);
    const sagittalSlab = getMockSagittalLayerGroup(image, 2, 1);
    axial.setCrosshairLinkedGroups([sagittalSlab]);

    const axialVC = axial.getBaseViewLayer().getViewController();
    const baseLayer = axial.getBaseViewLayer();

    // centre handle: at the axial view's own current position
    const centrePlanePoint = axialVC.getPlanePositionFromPosition(
      axialVC.getCurrentPosition());
    const centreDisplay = baseLayer.planePosToDisplay(centrePlanePoint);
    const centreShape = getCrosshairKonvaLayer(axial).getChildren()
      .find((shape) => shape.getAttr('dragTarget')?.type === 'centre');
    assert.isDefined(centreShape);
    // the handle is centred on the display point (within rounding)
    assert.approximately(centreShape.x(), centreDisplay.getX(), 1);
    assert.approximately(centreShape.y(), centreDisplay.getY(), 1);

    // getDragTarget actually finds it via Konva's hit canvas: this is
    // a regression test for the Konva.Stage listening flag, which, if
    // left at false, keeps every layer's hit canvas released (0x0) and
    // getIntersection always returns null (see Konva.Layer#isListening,
    // ancestor aware)
    const hitTarget = axial.getCrosshairDragTarget(centreDisplay);
    assert.equal(hitTarget?.type, 'centre');
  });

  /**
   * Tests that the crosshair overlay never blocks DOM pointer events
   * meant for the view/draw layer below it (a regression test: without
   * `pointer-events: none` the overlay div would swallow every click
   * and dwv's tools/crosshair hit-testing, which both rely on the real
   * event reaching the actual layer, would stop working entirely).
   */
  test('CrosshairLayer overlay div has pointer-events none', () => {
    const {layerGroup: axial, div} = getAxialLayerGroup();
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);

    const crosshairDiv = div.querySelector('.crosshairLayer');
    assert.isDefined(crosshairDiv);
    assert.equal(crosshairDiv.style.pointerEvents, 'none');
  });

  /**
   * Tests that switching to the interactive crosshair while the legacy
   * static one is already shown removes the legacy `<hr>` elements (a
   * regression test: without this, the legacy lines stay frozen in the
   * DOM, out of sync, while only the interactive layer keeps updating).
   */
  test('setCrosshairInteractive removes stale legacy crosshair lines',
    () => {
      const {layerGroup: axial, div} = getAxialLayerGroup();
      // legacy crosshair first
      axial.setShowCrosshair(true);
      assert.isAbove(div.querySelectorAll('hr').length, 0,
        'legacy crosshair lines are shown');

      // switch to interactive: the legacy lines must be removed
      axial.setCrosshairInteractive(true);
      assert.equal(div.querySelectorAll('hr').length, 0,
        'legacy crosshair lines are removed');
      assert.isDefined(div.querySelector('.crosshairLayer'));

      // switch back to legacy: the interactive layer must be removed
      axial.setCrosshairInteractive(false);
      assert.isNull(div.querySelector('.crosshairLayer'));
      assert.isAbove(div.querySelectorAll('hr').length, 0,
        'legacy crosshair lines are shown again');
    }
  );

  /**
   * Tests that the crosshair uses a single colour for the reference
   * line, the slab edges, the band and the slab handles (no per-plane
   * colours), the default one or the one passed as option.
   */
  test('CrosshairLayer uses a single colour', () => {
    const {layerGroup: axial, image} = getAxialLayerGroup();
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);
    axial.setCrosshairLinkedGroups(
      [getMockSagittalLayerGroup(image, 2, 1)]);

    /**
     * Get the colours of the non centre shapes: line strokes, band
     * and handle fills.
     *
     * @returns {string[]} The distinct colours.
     */
    const getColors = () => {
      const shapes = getCrosshairKonvaLayer(axial)
        .getChildren()
        .filter((shape) => shape.getAttr('dragTarget')?.type !== 'centre');
      const colors = shapes.map((shape) => shape.stroke() ?? shape.fill());
      return [...new Set(colors)];
    };

    assert.deepEqual(getColors(), [defaultCrosshairColor]);

    // custom colour: applied to everything
    axial.setCrosshairInteractive(true, {color: '#00ff00'});
    assert.deepEqual(getColors(), ['#00ff00']);
  });

  /**
   * Tests for the minimum thickness handle pairs: one square on each
   * side of the reference line, both drag targets.
   */
  test('CrosshairLayer minimum thickness handle pairs', () => {
    const px = 100;
    const {layerGroup: axial, image} = getAxialLayerGroup(px);
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);
    const sagittal = getMockSagittalLayerGroup(image, 2, 0);
    axial.setCrosshairLinkedGroups([sagittal]);

    const lineX = getAxialDisplay(axial, image, 2).getX();
    const handles = getSlabHandles(axial);
    assert.equal(handles.length, 4, 'two pairs');
    for (const handle of handles) {
      assert.equal(handle.width(), 8);
      const centre = getRectCentre(handle);
      const target = handle.getAttr('dragTarget');
      assert.equal(Math.abs(centre.getX() - lineX), 5,
        'square centre 5px off the line');
      assert.equal(Math.sign(centre.getX() - lineX), target.side,
        'side matches');
      // both squares of a pair are drag targets
      const hit = axial.getCrosshairDragTarget(centre);
      assert.equal(hit?.type, 'slab');
      assert.equal(hit?.side, target.side);
      assert.equal(hit?.layerGroup, sagittal);
    }
    assert.equal(handles.filter(
      (h) => h.getAttr('dragTarget').side === -1).length, 2);
  });

  /**
   * Tests for the 12px slab handle hit area.
   */
  test('CrosshairLayer slab handle 12px hit area', () => {
    const px = 100;
    const {layerGroup: axial, image} = getAxialLayerGroup(px);
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);
    // projecting: one handle at each end of each edge
    axial.setCrosshairLinkedGroups([getMockSagittalLayerGroup(image, 2, 1)]);
    const handles = getSlabHandles(axial);
    assert.equal(handles.length, 4);
    // the top handle of the left edge
    const handle = handles.reduce((a, b) =>
      (a.x() + a.y() <= b.x() + b.y() ? a : b));
    const centre = getRectCentre(handle);
    for (const [dx, dy] of [[5, 0], [-5, 0], [0, 5], [0, -5], [5, 5]]) {
      const hit = axial.getCrosshairDragTarget(
        new Point2D(centre.getX() + dx, centre.getY() + dy));
      assert.equal(hit?.type, 'slab', `hit at ${dx},${dy}`);
    }
    for (const [dx, dy] of [[-7, 0], [0, -7], [0, 7]]) {
      const hit = axial.getCrosshairDragTarget(
        new Point2D(centre.getX() + dx, centre.getY() + dy));
      assert.isUndefined(hit, `no hit at ${dx},${dy}`);
    }
  });

  /**
   * Tests for the centre ring: hollow, 1px stroke, configurable colour,
   * hittable inside and around it.
   */
  test('CrosshairLayer centre ring', () => {
    const px = 100;
    const {layerGroup: axial} = getAxialLayerGroup(px);
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);

    const getRing = () => getCrosshairKonvaLayer(axial).getChildren()
      .find((shape) => shape.getAttr('dragTarget')?.type === 'centre');
    let ring = getRing();
    assert.equal(ring.radius(), 4);
    assert.isUndefined(ring.fill(), 'hollow');
    assert.equal(ring.strokeWidth(), 1);
    assert.equal(ring.stroke(), defaultCrosshairColor);

    // hit in the hollow centre and 5px off it, not 7px off
    const x = ring.x();
    const y = ring.y();
    for (const [dx, dy] of [[0, 0], [1, 1], [5, 0], [0, -5], [-3, 3]]) {
      assert.equal(axial.getCrosshairDragTarget(
        new Point2D(x + dx, y + dy))?.type, 'centre', `hit at ${dx},${dy}`);
    }
    assert.isUndefined(axial.getCrosshairDragTarget(new Point2D(x + 7, y)));

    // configurable colour, defaults to the crosshair colour
    axial.setCrosshairInteractive(true, {color: '#00ff00'});
    ring = getRing();
    assert.equal(ring.stroke(), '#00ff00');
    axial.setCrosshairInteractive(true, {centerColor: '#d3d3d3'});
    ring = getRing();
    assert.equal(ring.stroke(), '#d3d3d3');
  });

  /**
   * Tests that the Konva stage is destroyed with the crosshair layer.
   */
  test('CrosshairLayer destroys its Konva stage', () => {
    const {layerGroup: axial} = getAxialLayerGroup();
    const baseline = Konva.stages.length;
    for (let i = 0; i < 10; ++i) {
      axial.setCrosshairInteractive(true);
      axial.setShowCrosshair(true);
      assert.equal(Konva.stages.length, baseline + 1);
      if (i % 2 === 0) {
        axial.setShowCrosshair(false);
      } else {
        axial.setCrosshairInteractive(false);
        axial.setShowCrosshair(false);
      }
      assert.equal(Konva.stages.length, baseline, `toggle ${i}`);
    }
  });

  /**
   * Tests for the slab band and edges clipped to the volume.
   */
  test('CrosshairLayer clips the slab band to the volume', () => {
    // clipped to the first (0) and last (3) slices, as the projection
    assert.deepEqual(clipSlabEdgeScrollValues(-2.5, 2.5, 4),
      {start: 0, end: 2.5});
    assert.deepEqual(clipSlabEdgeScrollValues(0.5, 5.5, 4),
      {start: 0.5, end: 3});

    const px = 100;
    const {layerGroup: axial, image} = getAxialLayerGroup(px);
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);

    /**
     * Get the band's [start, end] display x.
     *
     * @returns {number[]} The band limits.
     */
    const getBand = () => {
      const band = getCrosshairKonvaLayer(axial).getChildren()
        .find((shape) => shape.getClassName() === 'Rect' &&
          typeof shape.getAttr('dragTarget') === 'undefined');
      return [band.x(), band.x() + band.width()];
    };

    // first slice, half extent 2.5: -2.5..2.5 clipped to 0..2.5
    axial.setCrosshairLinkedGroups(
      [getMockSagittalLayerGroup(image, 0, 2.5)]);
    let band = getBand();
    assert.approximately(band[0], getAxialDisplayX(axial, image, 0),
      1e-6, 'clipped at the first slice');
    assert.approximately(band[1], getAxialDisplayX(axial, image, 2.5),
      1e-6);

    // last slice, half extent 2.5: 0.5..5.5 clipped to 0.5..3
    axial.setCrosshairLinkedGroups(
      [getMockSagittalLayerGroup(image, 3, 2.5)]);
    band = getBand();
    assert.approximately(band[0], getAxialDisplayX(axial, image, 0.5),
      1e-6);
    assert.approximately(band[1], getAxialDisplayX(axial, image, 3),
      1e-6, 'clipped at the last slice');
    // the drag is still symmetric, whatever the clipping: two slices
    // from the centre (3) gives a half extent of 2, ie 4 slices thick
    const sagittal = getMockSagittalLayerGroup(image, 3, 2.5);
    const axialLayer = axial.getBaseViewLayer();
    applyCrosshairSlabDrag(axialLayer.getViewController(), axialLayer,
      sagittal, getAxialDisplay(axial, image, 1));
    assert.equal(sagittal.getBaseViewLayer().getViewController()
      .slabThickness, 4, 'half extent from the drag, not the clipping');
  });

  /**
   * Tests that the crosshair div can be excluded from snapshots.
   */
  test('CrosshairLayer div is marked for snapshot exclusion', () => {
    const {layerGroup: axial, div} = getAxialLayerGroup();
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);
    const crosshairDiv = div.querySelector('.crosshairLayer');
    assert.equal(crosshairDiv.getAttribute('data-html2canvas-ignore'),
      'true');
    // the documented selector skips its canvas
    const canvases = div.querySelectorAll(
      ':scope canvas:not(.crosshairLayer canvas)');
    for (const canvas of canvases) {
      assert.isNull(canvas.closest('.crosshairLayer'));
    }
    assert.isAbove(crosshairDiv.querySelectorAll('canvas').length, 0);
  });

  /**
   * Tests for the slab layer of a fused (two layer) group: the overlay
   * by default, all layers with 'include underlay', or an explicit one.
   */
  test('Fused group slab layer', () => {
    const px = 100;
    const image = getImage();
    const axial = getEmptyLayerGroup('axial', px);
    const axialLayer = addViewLayer(axial, image, 'axial', 'ct', px);
    const axialVC = axialLayer.getViewController();

    const sagittal = getEmptyLayerGroup('sagittal', px);
    const ctLayer = addViewLayer(sagittal, image, 'sagittal', 'ct', px);
    const petLayer = addViewLayer(sagittal, getImage(), 'sagittal', 'pet', px);
    const ctVC = ctLayer.getViewController();
    const petVC = petLayer.getViewController();

    // default: the top-most projectable layer, the overlay
    assert.equal(sagittal.getSlabViewLayer(), petLayer);
    assert.deepEqual(sagittal.getSlabViewLayers(), [petLayer]);
    assert.isUndefined(sagittal.getSlabLayerIndex());

    // one slice away from the sagittal x=2: half extent 1, 2 slices
    applyCrosshairSlabDrag(axialVC, axialLayer, sagittal,
      getAxialDisplay(axial, image, 3));
    assert.equal(petVC.getSlabThickness(), 2, 'overlay slab');
    assert.equal(petVC.getSlabProjectionMode(), 'mip');
    assert.equal(ctVC.getSlabThickness(), 0, 'underlay unchanged');
    assert.equal(ctVC.getSlabProjectionMode(), 'none');

    // include underlay: both
    sagittal.setSlabIncludeUnderlay(true);
    assert.isTrue(sagittal.getSlabIncludeUnderlay());
    assert.deepEqual(sagittal.getSlabViewLayers(), [petLayer, ctLayer]);
    // two slices away (x=0): half extent 2, 4 slices
    applyCrosshairSlabDrag(axialVC, axialLayer, sagittal,
      getAxialDisplay(axial, image, 0));
    assert.equal(petVC.getSlabThickness(), 4);
    assert.equal(ctVC.getSlabThickness(), 4, 'underlay included');
    assert.equal(ctVC.getSlabProjectionMode(), 'mip');

    // explicit slab layer: the base
    sagittal.setSlabIncludeUnderlay(false);
    sagittal.setSlabLayerIndex(0);
    assert.equal(sagittal.getSlabViewLayer(), ctLayer);
    applyCrosshairSlabDrag(axialVC, axialLayer, sagittal,
      getAxialDisplay(axial, image, 3));
    assert.equal(ctVC.getSlabThickness(), 2);
    assert.equal(petVC.getSlabThickness(), 4, 'overlay unchanged');

    // the crosshair edges follow the slab layer: the overlay's
    sagittal.setSlabLayerIndex(undefined);
    axial.setCrosshairInteractive(true);
    axial.setShowCrosshair(true);
    axial.setCrosshairLinkedGroups([sagittal]);
    petVC.setSlabThickness(1);
    // overlay at minimum thickness: handle pairs, even though the
    // underlay projects
    assert.equal(getSlabHandles(axial).length, 4);
    assert.ok(getSlabHandles(axial).every(
      (h) => h.getAttr('dragTarget').side !== 0));
  });

  /**
   * Tests for {@link applyCrosshairSlabDrag} closing a slab with
   * 'include underlay' and an underlay with a finer spacing than the
   * slab layer: the underlay goes back to a plain slice too.
   */
  test('applyCrosshairSlabDrag closes the underlay slab', () => {
    const px = 100;
    const image = getImage();
    const axial = getEmptyLayerGroup('axial', px);
    const axialLayer = addViewLayer(axial, image, 'axial', 'ct', px);
    const axialVC = axialLayer.getViewController();

    // CT 1mm x spacing, PET 2mm: both at world x=2 (index 2)
    const sagittal = getEmptyLayerGroup('sagittal', px);
    const ctLayer = addViewLayer(sagittal, image, 'sagittal', 'ct', px);
    const petLayer =
      addViewLayer(sagittal, getImage(2, -2), 'sagittal', 'pet', px);
    const ctVC = ctLayer.getViewController();
    const petVC = petLayer.getViewController();
    sagittal.setSlabIncludeUnderlay(true);

    // open: world x=0, one PET slice away, 4mm
    applyCrosshairSlabDrag(axialVC, axialLayer, sagittal,
      getAxialDisplay(axial, image, 0));
    assert.isTrue(petVC.isSlabProjection(), 'PET open');
    assert.isTrue(ctVC.isSlabProjection(), 'CT open');

    // close: back on the line
    applyCrosshairSlabDrag(axialVC, axialLayer, sagittal,
      getAxialDisplay(axial, image, 2));
    assert.equal(petVC.getSlabThickness(), 0);
    assert.equal(ctVC.getSlabThickness(), 0);
    assert.isFalse(petVC.isSlabProjection(), 'PET closed');
    assert.isFalse(ctVC.isSlabProjection(), 'CT closed');
  });

  /**
   * Tests for the crosshair links: same data links, different data
   * does not, explicit sets override.
   */
  test('getCrosshairLinks',
    () => {
      const px = 20;
      const image0 = getImage();
      const image1 = getImage();
      const groups = [];
      for (const [id, orientation, dataId, image] of [
        ['g0', 'axial', 'data0', image0],
        ['g1', 'sagittal', 'data0', image0],
        ['g2', 'coronal', 'data0', image0],
        ['g3', 'axial', 'data1', image1],
        ['g4', 'sagittal', 'data1', image1]
      ]) {
        const group = getEmptyLayerGroup(id, px);
        addViewLayer(group, image, orientation, dataId, px);
        group.setCrosshairInteractive(true);
        group.setShowCrosshair(true);
        groups.push(group);
      }
      const [g0, g1, g2, g3, g4] = groups;
      // a group without an interactive crosshair is not linked
      const g5 = getEmptyLayerGroup('g5', px);
      addViewLayer(g5, image0, 'axial', 'data0', px);

      let links = getCrosshairLinks([...groups, g5]);
      assert.deepEqual(links.get(g0), [g1, g2], 'same series linked');
      assert.deepEqual(links.get(g1), [g0, g2]);
      assert.deepEqual(links.get(g3), [g4], 'other series apart');
      assert.deepEqual(links.get(g4), [g3]);
      assert.isFalse(links.has(g5));

      // a fused group links through its overlay (slab layer) data
      addViewLayer(g3, image0, 'axial', 'data0', px);
      links = getCrosshairLinks(groups);
      assert.deepEqual(links.get(g3), [g0, g1, g2, g4]);

      // explicit sets
      links = getCrosshairLinks(groups, [['g0', 'g3'], ['g1', 'g2']]);
      assert.deepEqual(links.get(g0), [g3]);
      assert.deepEqual(links.get(g1), [g2]);
      assert.deepEqual(links.get(g4), [], 'in no set');
    }
  );

  /**
   * Tests that an emptied layer group (for ex removed from the stage)
   * releases its interactive crosshair and its links, even when an
   * explicit link set still names it.
   */
  test('LayerGroup empty releases the crosshair links', () => {
    const px = 20;
    const image = getImage();
    const g0 = getEmptyLayerGroup('g0', px);
    addViewLayer(g0, image, 'axial', 'data0', px);
    const g1 = getEmptyLayerGroup('g1', px);
    addViewLayer(g1, image, 'sagittal', 'data0', px);
    const baseline = Konva.stages.length;
    for (const group of [g0, g1]) {
      group.setCrosshairInteractive(true);
      group.setShowCrosshair(true);
    }
    const linkSets = [['g0', 'g1']];
    let links = getCrosshairLinks([g0, g1], linkSets);
    g0.setCrosshairLinkedGroups(links.get(g0));
    g1.setCrosshairLinkedGroups(links.get(g1));
    assert.deepEqual(links.get(g0), [g1]);
    assert.equal(Konva.stages.length, baseline + 2);

    g1.empty();
    // its Konva stage and div are gone
    assert.isUndefined(getCrosshairKonvaLayer(g1));
    assert.equal(Konva.stages.length, baseline + 1);
    // it is no longer linked, even if named in a link set
    links = getCrosshairLinks([g0, g1], linkSets);
    assert.deepEqual(links.get(g0), [], 'sibling drops the empty group');
    assert.isFalse(links.has(g1), 'empty group not linked');
    // and it no longer listens to its former sibling
    g0.dispatchEvent(new CustomEvent('positionchange'));
    assert.isNull(document.getElementById('g1').querySelector(
      '.crosshairLayer'), 'no listener left');
  });

  /**
   * Tests that a slab layer change fires an event so that the links,
   * which depend on the slab layer data, are recomputed and the
   * linked crosshairs redrawn.
   */
  test('LayerGroup setSlabLayerIndex triggers a relink', () => {
    const px = 20;
    // fused group: ct base, pet overlay (the default slab layer)
    const fused = getEmptyLayerGroup('fused', px);
    addViewLayer(fused, getImage(), 'axial', 'ct', px);
    addViewLayer(fused, getImage(), 'axial', 'pet', px);
    // pet only group
    const pet = getEmptyLayerGroup('pet', px);
    addViewLayer(pet, getImage(), 'sagittal', 'pet', px);
    const groups = [fused, pet];
    for (const group of groups) {
      group.setCrosshairInteractive(true);
      group.setShowCrosshair(true);
    }
    // relink as the stage controller does
    const relink = () => {
      const links = getCrosshairLinks(groups);
      for (const group of groups) {
        group.setCrosshairLinkedGroups(links.get(group) ?? []);
      }
    };
    const onSlabLayerChange = vi.fn(relink);
    fused.addEventListener('slablayerchange', onSlabLayerChange);
    relink();
    assert.deepEqual(fused.getCrosshairLinkedGroups(), [pet],
      'linked through the overlay');
    const getLines = () => getCrosshairKonvaLayer(pet).getChildren()
      .filter((shape) => shape instanceof Konva.Line);
    assert.isAbove(getLines().length, 0, 'sibling shows the line');

    // slab layer set to the ct base: no more shared data
    fused.setSlabLayerIndex(0);
    assert.equal(onSlabLayerChange.mock.calls.length, 1);
    assert.deepEqual(fused.getCrosshairLinkedGroups(), [], 'unlinked');
    assert.deepEqual(pet.getCrosshairLinkedGroups(), []);
    assert.equal(getLines().length, 0, 'sibling redrawn');

    // back to automatic: linked again
    fused.setSlabLayerIndex(undefined);
    assert.equal(onSlabLayerChange.mock.calls.length, 2);
    assert.deepEqual(pet.getCrosshairLinkedGroups(), [fused], 'relinked');
    assert.isAbove(getLines().length, 0, 'sibling redrawn again');
  });

  /**
   * Tests that the centre drag moves the linked planes without any
   * position binder.
   */
  test('applyCrosshairCentreDrag moves the linked planes', () => {
    const px = 100;
    const image = getImage();
    const axial = getEmptyLayerGroup('axial', px);
    const axialLayer = addViewLayer(axial, image, 'axial', 'data0', px);
    const sagittal = getEmptyLayerGroup('sagittal', px);
    addViewLayer(sagittal, image, 'sagittal', 'data0', px);
    const coronal = getEmptyLayerGroup('coronal', px);
    addViewLayer(coronal, image, 'coronal', 'data0', px);
    const sagVC = sagittal.getBaseViewLayer().getViewController();
    const corVC = coronal.getBaseViewLayer().getViewController();
    assert.deepEqual(sagVC.getCurrentIndex().getValues(), [2, 3, 2]);

    const listener = vi.fn();
    sagittal.addEventListener('positionchange', listener);

    // drag the axial centre to (1, 0): no binder anywhere
    applyCrosshairCentreDrag(axialLayer.getViewController(), axialLayer,
      getAxialDisplay(axial, image, 1, 0), [sagittal, coronal]);
    assert.deepEqual(sagVC.getCurrentIndex().getValues(), [1, 0, 2]);
    assert.deepEqual(corVC.getCurrentIndex().getValues(), [1, 0, 2]);
    assert.equal(listener.mock.calls.length, 1);

    // same position again: the linked views are not set again
    applyCrosshairCentreDrag(axialLayer.getViewController(), axialLayer,
      getAxialDisplay(axial, image, 1, 0), [sagittal, coronal]);
    assert.equal(listener.mock.calls.length, 1, 'no redundant event');
  });

  /**
   * Tests that the reference line, its slab handles and the centre ring
   * are drawn at the displayed slice of the linked view, also when its
   * position is between two slice centres (for ex after a centre drag
   * in a view with thick slices).
   */
  test('CrosshairLayer reference line at the displayed slice', () => {
    const px = 100;
    // 4x4x5 image with 5mm thick slices
    const geometry = new Geometry(
      [new Point3D(0, 0, 0)], new Size([4, 4, 1]), new Spacing([1, 1, 5]));
    for (let k = 1; k < 5; ++k) {
      geometry.appendOrigin(new Point3D(0, 0, 5 * k), k);
    }
    const image = new Image(geometry, new Array(4 * 4 * 5).fill(0),
      ['0', '1', '2', '3', '4']);
    image.setMeta({BitsStored: 8});

    const axial = getEmptyLayerGroup('axial', px);
    addViewLayer(axial, image, 'axial', 'data0', px);
    const coronal = getEmptyLayerGroup('coronal', px);
    const coronalLayer = addViewLayer(coronal, image, 'coronal', 'data0', px);
    const axialVC = axial.getBaseViewLayer().getViewController();
    const coronalVC = coronalLayer.getViewController();

    // axial position between the slices 1 (z=5) and 2 (z=10): the
    // axial view shows the slice 1
    axialVC.setCurrentPosition(new Point([2, 3, 7]));
    assert.equal(axialVC.getCurrentIndexScrollValue(), 1);

    coronal.setCrosshairInteractive(true);
    coronal.setShowCrosshair(true);
    coronal.setCrosshairLinkedGroups([axial]);

    // display y of the slice 1 centre in the coronal view
    const sliceCentre = image.getGeometry().indexToWorld(
      new Index([2, 3, 1]));
    const expectedY = coronalLayer.planePosToDisplay(
      coronalVC.getPlanePositionFromPosition(sliceCentre)).getY();
    // display y of the raw position, which must not be used
    const rawY = coronalLayer.planePosToDisplay(
      coronalVC.getPlanePositionFromPosition(
        new Point([2, 3, 7]))).getY();
    assert.isAbove(Math.abs(rawY - expectedY), 1, 'test precondition');

    const children = getCrosshairKonvaLayer(coronal).getChildren();
    // horizontal reference line
    const line = children.find((shape) => {
      if (shape.getClassName() !== 'Line' ||
        shape.getAttr('dragTarget')) {
        return false;
      }
      const points = shape.points();
      return points.length === 4 && points[1] === points[3];
    });
    assert.isDefined(line, 'horizontal reference line');
    assert.approximately(line.points()[1], expectedY, 1e-6, 'line y');

    // the handle pairs are centred on the line
    const handleYs = getSlabHandles(coronal)
      .filter((shape) => shape.getAttr('dragTarget').axis === 'horizontal')
      .map((shape) => getRectCentre(shape).getY());
    assert.equal(handleYs.length, 4);
    const handlesMid = (Math.min(...handleYs) + Math.max(...handleYs)) / 2;
    assert.approximately(handlesMid, expectedY, 1e-6, 'handles mid y');

    // the centre ring is on the line
    const ring = children.find(
      (shape) => shape.getAttr('dragTarget')?.type === 'centre');
    assert.approximately(ring.y(), expectedY, 1e-6, 'ring y');
  });

});
