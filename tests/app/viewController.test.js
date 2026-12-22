import {describe, test, assert} from 'vitest';
import {Point3D, Point, Point2D} from '../../src/math/point.js';
import {Index} from '../../src/math/index.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Geometry} from '../../src/image/geometry.js';
import {Image} from '../../src/image/image.js';
import {MaskImage} from '../../src/image/maskImage.js';
import {View} from '../../src/image/view.js';
import {ViewController} from '../../src/app/viewController.js';
import {getIdentityMat33} from '../../src/math/matrix.js';
import {WindowLevel} from '../../src/image/windowLevel.js';

/**
 * @file Tests for the 'app/viewController.js' slab projection,
 *   click-to-locate and MPR suitability additions.
 */

/**
 * Build a View of a small synthetic 5 slice, 2x2 monochrome image with
 * a constant value per slice (10, 20, 30, 40, 50), 1mm slice spacing.
 *
 * @returns {View} The view.
 */
function getSlabTestView() {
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
  const image0 = new Image(
    imgGeometry0, buffer0, ['0', '1', '2', '3', '4']);
  image0.setMeta({BitsStored: 8, pixelUnit: 'HU'});
  const view0 = new View(image0);
  view0.setOrientation(getIdentityMat33());
  return view0;
}

/**
 * Build a ViewController wrapping the view of {@link getSlabTestView}.
 *
 * @returns {ViewController} The view controller.
 */
function getSlabTestViewController() {
  return new ViewController(getSlabTestView());
}

describe('app', () => {

  /**
   * Tests that {@link ViewController.unbindImageAndLayer} also stops
   * the view listening to its image.
   */
  test('ViewController unbindImageAndLayer unbinds the view', () => {
    const view0 = getSlabTestView();
    const viewController = new ViewController(view0);
    const layer = {
      onimagecontentchange: () => {},
      onimagegeometrychange: () => {},
      onimageresampled: () => {}
    };
    let unbound = false;
    const baseUnbind = view0.unbindImage.bind(view0);
    view0.unbindImage = () => {
      unbound = true;
      baseUnbind();
    };
    viewController.bindImageAndLayer(layer);
    viewController.unbindImageAndLayer(layer);
    assert.isTrue(unbound, 'view unbound');
  });

  /**
   * Tests for {@link ViewController#canProjectSlab}.
   */
  test('ViewController canProjectSlab', () => {
    const vc0 = getSlabTestViewController();
    assert.deepEqual(
      vc0.canProjectSlab(), {canProject: true, reason: undefined});

    // non monochrome image: not supported
    const imgSize1 = new Size([2, 2, 1]);
    const imgSpacing1 = new Spacing([1, 1, 1]);
    const geometry1 = new Geometry(
      [new Point3D(0, 0, 0)], imgSize1, imgSpacing1);
    const image1 = new Image(geometry1, new Array(12).fill(0));
    image1.setPhotometricInterpretation('RGB');
    const view1 = new View(image1);
    view1.setOrientation(getIdentityMat33());
    const vc1 = new ViewController(view1);
    assert.equal(vc1.canProjectSlab().canProject, false);

    // mask image: not supported
    const buffer2 = new Uint8Array(4);
    const mask2 = new MaskImage(geometry1, buffer2, ['0']);
    const view2 = new View(mask2);
    view2.setOrientation(getIdentityMat33());
    const vc2 = new ViewController(view2);
    assert.equal(vc2.canProjectSlab().canProject, false);
  });

  /**
   * Tests for the slab thickness/mode passthroughs and limits.
   */
  test('ViewController slab thickness and mode passthroughs', () => {
    const vc0 = getSlabTestViewController();

    assert.equal(vc0.getSlabProjectionMode(), 'none');
    assert.equal(vc0.getSlabThickness(), 0);
    assert.equal(vc0.isSlabProjection(), false);
    assert.equal(vc0.getMinSlabThickness(), 1);
    // 5 slices, 1mm spacing: full volume extent is 5mm
    assert.equal(vc0.getMaxSlabThickness(), 5);

    vc0.setSlabProjectionMode('mip');
    vc0.setSlabThickness(5);
    assert.equal(vc0.getSlabProjectionMode(), 'mip');
    assert.equal(vc0.getSlabThickness(), 5);
    assert.equal(vc0.isSlabProjection(), true);
    assert.equal(vc0.getActualSlabThickness(), 5);
  });

  /**
   * Tests for per view layer slab projection independence: two view
   * controllers over the same image (as two layers of a fused view
   * would be) keep their own slab state.
   */
  test('ViewController slab state is independent per view layer', () => {
    const vcBase = getSlabTestViewController();
    const vcOverlay = getSlabTestViewController();

    // project only the overlay layer
    vcOverlay.setSlabProjectionMode('mip');
    vcOverlay.setSlabThickness(3);

    assert.equal(vcBase.isSlabProjection(), false,
      'base layer is not affected');
    assert.equal(vcOverlay.isSlabProjection(), true,
      'overlay layer is projecting');

    const centreIndex = new Index([0, 0, 2]);
    assert.equal(vcBase.getProjectedValueAtIndex(centreIndex), 30);
    // 3mm slab: edge at 3.5, 50% of 40 and 50% of 50
    assert.equal(vcOverlay.getProjectedValueAtIndex(centreIndex), 45);
  });

  /**
   * Tests for {@link ViewController#resetSlab}: back to the initial
   * slab, and only the slab.
   */
  test('ViewController resetSlab', () => {
    // no initial slab: back to a plain slice
    const vc0 = getSlabTestViewController();
    vc0.setSlabProjectionMode('mip', true);
    vc0.setSlabThickness(3, true);
    assert.isTrue(vc0.isSlabProjection());
    vc0.resetSlab();
    assert.equal(vc0.getSlabProjectionMode(), 'none');
    assert.equal(vc0.getSlabThickness(), 0);
    assert.isFalse(vc0.isSlabProjection());

    // initial slab set on the view before the controller is created
    // (as from a view config): restored
    const view1 = getSlabTestView();
    view1.setSlabProjectionMode('mean', true);
    view1.setSlabThickness(3, true);
    const vc2 = new ViewController(view1);
    vc2.setSlabProjectionMode('mip', true);
    vc2.setSlabThickness(5, true);
    vc2.resetSlab();
    assert.equal(vc2.getSlabProjectionMode(), 'mean');
    assert.equal(vc2.getSlabThickness(), 3);

    // only the slab is reset: the position and window/level are kept
    const vc3 = getSlabTestViewController();
    vc3.setCurrentIndex(new Index([0, 0, 4]), true);
    vc3.setWindowLevel(new WindowLevel(12, 34));
    vc3.setSlabProjectionMode('mip', true);
    vc3.setSlabThickness(3, true);
    vc3.resetSlab();
    assert.isFalse(vc3.isSlabProjection());
    assert.deepEqual(vc3.getCurrentIndex().getValues(), [0, 0, 4]);
    assert.equal(vc3.getWindowLevel().center, 12);
    assert.equal(vc3.getWindowLevel().width, 34);
  });

  /**
   * Tests for {@link ViewController#getProjectedValueAtIndex}.
   */
  test('ViewController getProjectedValueAtIndex', () => {
    const vc0 = getSlabTestViewController();
    const centreIndex = new Index([0, 0, 2]);

    // no projection: plain value
    assert.equal(vc0.getProjectedValueAtIndex(centreIndex), 30);

    // 3mm slab, from 0.5 to 3.5: interpolated edges at 15 (50% of 10
    // and 50% of 20) and 45 (50% of 40 and 50% of 50)
    vc0.setSlabProjectionMode('mip');
    vc0.setSlabThickness(3);
    assert.equal(vc0.getProjectedValueAtIndex(centreIndex), 45);

    vc0.setSlabProjectionMode('minip');
    assert.equal(vc0.getProjectedValueAtIndex(centreIndex), 15);

    // linear values: the mean is the centre value
    vc0.setSlabProjectionMode('mean');
    assert.equal(vc0.getProjectedValueAtIndex(centreIndex), 30);

    // 4mm slab, from 0 to 4 (edges on slices)
    vc0.setSlabProjectionMode('mip');
    vc0.setSlabThickness(4);
    assert.equal(vc0.getProjectedValueAtIndex(centreIndex), 50);

    // out of bounds
    assert.isUndefined(
      vc0.getProjectedValueAtIndex(new Index([0, 0, 99])));
  });

  /**
   * Tests for the positionchange event value: the displayed one, slab
   * projected when the view is projecting.
   */
  test('ViewController positionchange value is slab projected', () => {
    const view0 = getSlabTestView();
    const vc0 = new ViewController(view0);
    const values = [];
    view0.addEventListener('positionchange', function (event) {
      values.push(event.detail.value[2]);
    });

    // no projection: plain value
    vc0.setCurrentIndex(new Index([0, 0, 2]));
    // 3mm MIP slab around slice 2: 45 (see getProjectedValueAtIndex)
    // (silent: the slab change refresh is tested separately)
    vc0.setSlabProjectionMode('mip', true);
    vc0.setSlabThickness(3, true);
    vc0.setCurrentIndex(new Index([0, 0, 1]));
    vc0.setCurrentIndex(new Index([0, 0, 2]));
    // MinIP
    vc0.setSlabProjectionMode('minip', true);
    vc0.setCurrentIndex(new Index([0, 0, 1]));

    // slice 1 MIP slab: from -0.5 clipped to 0, to 2.5 (50% of 30
    //   and 50% of 40); slice 1 MinIP: 10 (slice 0)
    assert.deepEqual(values, [30, 35, 45, 10]);
  });

  /**
   * Tests that a slab mode or thickness change refreshes the
   * positionchange value at the current position.
   */
  test('ViewController slab change refreshes the position value', () => {
    const view0 = getSlabTestView();
    const vc0 = new ViewController(view0);
    vc0.setCurrentIndex(new Index([0, 0, 2]));

    const details = [];
    view0.addEventListener('positionchange', function (event) {
      details.push(event.detail);
    });

    // silent: no refresh
    vc0.setSlabProjectionMode('mip', true);
    assert.equal(details.length, 0);

    // thickness: 3mm MIP around slice 2
    vc0.setSlabThickness(3);
    // mode: 3mm MinIP around slice 2
    vc0.setSlabProjectionMode('minip');
    // same mode: no change, no refresh
    vc0.setSlabProjectionMode('minip');
    // back to a plain slice
    vc0.setSlabProjectionMode('none');

    assert.deepEqual(details.map(function (detail) {
      return detail.value[2];
    }), [45, 15, 30]);
    // same position: no modified dimension
    for (const detail of details) {
      assert.deepEqual(detail.value[0], [0, 0, 2]);
      assert.deepEqual(detail.diffDims, []);
    }
  });

  /**
   * Tests for {@link ViewController#getSlabSourcePosition}.
   */
  test('ViewController getSlabSourcePosition', () => {
    const vc0 = getSlabTestViewController();
    vc0.setCurrentIndex(new Index([0, 0, 2]), true);
    vc0.setSlabProjectionMode('mip');
    vc0.setSlabThickness(3);

    // the brightest sample in the slab (0.5 to 3.5) is the 3.5 edge,
    // halfway between slices 3 and 4: the slice inside the slab
    const source = vc0.getSlabSourcePosition(new Point2D(0, 0));
    assert.equal(source.get(2), 3);

    // outside of the volume: no data to sample, the plane point's own
    // position
    const outside = new Point2D(100, 100);
    const outsideSource = vc0.getSlabSourcePosition(outside);
    assert.deepEqual(outsideSource.getValues(),
      vc0.getPositionFromPlanePoint(outside).getValues(),
      'outside of the volume');
  });

  /**
   * Tests for {@link ViewController#getProjectedValuesAtPosition}
   * over a 4D (multi-volume) image.
   */
  test('ViewController getProjectedValuesAtPosition (4D)', () => {
    const volumeIds = [50, 1000].map(value => ({id: {
      source: 'DiffusionBValue',
      value,
      tagKey: '00189087',
      unit: 'unit.smm2'
    }}));
    const geometry = new Geometry(
      [new Point3D(0, 0, 0)], new Size([1, 1, 1]), new Spacing([1, 1, 1]),
      undefined, volumeIds[0]);
    geometry.appendOrigin(new Point3D(0, 0, 1), 1, 50);
    geometry.appendOrigin(new Point3D(0, 0, 2), 2, 50);
    geometry.appendFrame(new Point3D(0, 0, 0), volumeIds[1]);
    geometry.appendOrigin(new Point3D(0, 0, 1), 1, 1000);
    geometry.appendOrigin(new Point3D(0, 0, 2), 2, 1000);

    // volume 0: 10, 20, 30 - volume 1: 100, 200, 300
    const buffer = [10, 20, 30, 100, 200, 300];
    const image0 = new Image(
      geometry, buffer, ['0', '1', '2', '3', '4', '5']);
    image0.setMeta({BitsStored: 16, pixelUnit: 'HU'});
    const view0 = new View(image0);
    view0.setOrientation(getIdentityMat33());
    const vc0 = new ViewController(view0);

    vc0.setSlabProjectionMode('mip');
    vc0.setSlabThickness(3);

    const position = new Point([0, 0, 1]);
    const result = vc0.getProjectedValuesAtPosition(position);
    assert.deepEqual(result, [
      {volumeId: volumeIds[0], pixValue: {value: 30, unit: 'HU'}},
      {volumeId: volumeIds[1], pixValue: {value: 300, unit: 'HU'}}
    ]);

    vc0.setSlabProjectionMode('minip');
    const result2 = vc0.getProjectedValuesAtPosition(position);
    assert.deepEqual(result2, [
      {volumeId: volumeIds[0], pixValue: {value: 10, unit: 'HU'}},
      {volumeId: volumeIds[1], pixValue: {value: 100, unit: 'HU'}}
    ]);
  });

  /**
   * Tests for {@link ViewController#checkMprSuitability}.
   */
  test('ViewController checkMprSuitability', () => {
    const vc0 = getSlabTestViewController();
    const result = vc0.checkMprSuitability();
    assert.equal(result.suitable, true);
  });

});
