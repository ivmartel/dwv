import {describe, test, assert} from 'vitest';
import {Point3D} from '../../src/math/point.js';
import {Index} from '../../src/math/index.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Geometry} from '../../src/image/geometry.js';
import {Image} from '../../src/image/image.js';
import {MaskImage} from '../../src/image/maskImage.js';
import {View} from '../../src/image/view.js';
import {RescaleSlopeAndIntercept} from '../../src/image/rsi.js';
import {WindowLevel} from '../../src/image/windowLevel.js';
import {custom} from '../../src/app/custom.js';

/**
 * @file Tests for the 'image/view.js' file.
 */

describe('image', () => {

  /**
   * Tests for {@link View} listeners.
   */
  test('View wlchange event - #DWV-REQ-UI-03-001 Window/level change event',
    () => {
      // create an image
      const size0 = 4;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = [];
      for (let i = 0; i < size0 * size0; ++i) {
        buffer0[i] = i;
      }
      const image0 = new Image(imgGeometry0, buffer0);
      image0.setMeta({BitsStored: 8});
      // create a view
      const view0 = new View(image0);

      // listeners
      const listener1 = function (event) {
        assert.equal(event.detail.wc, 0, 'Expected call to listener1.');
      };
      const listener2 = function (event) {
        assert.equal(event.detail.ww, 1, 'Expected call to listener2.');
      };
        // with two listeners
      view0.addEventListener('wlchange', listener1);
      view0.addEventListener('wlchange', listener2);
      view0.setWindowLevel(new WindowLevel(0, 1));
      // without listener2
      view0.removeEventListener('wlchange', listener2);
      view0.setWindowLevel(new WindowLevel(0, 2));
      // without listener1
      view0.removeEventListener('wlchange', listener1);
      view0.setWindowLevel(new WindowLevel(1, 1));
    }
  );

  /**
   * Tests for {@link View} getImage meta.
   */
  test('Playback milliseconds', () => {
    // create an image
    const size0 = 4;
    const imgSize0 = new Size([size0, size0, 1]);
    const imgSpacing0 = new Spacing([1, 1, 1]);
    const imgOrigin0 = new Point3D(0, 0, 0);
    const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
    const buffer0 = [];
    for (let i = 0; i < size0 * size0; ++i) {
      buffer0[i] = i;
    }
    const image0 = new Image(imgGeometry0, buffer0);
    image0.setMeta({RecommendedDisplayFrameRate: 20});

    // create a view
    const view0 = new View(image0);

    // get frame rate from meta
    const recommendedDisplayFrameRate =
      view0.getImage().getMeta().RecommendedDisplayFrameRate;

    assert.equal(recommendedDisplayFrameRate, 20, 'check image meta');

    // get milliseconds per frame from frame rate
    const milliseconds =
      view0.getPlaybackMilliseconds(recommendedDisplayFrameRate);

    assert.equal(milliseconds, 50, 'check view getPlaybackMilliseconds');

    // get default milliseconds if no frame rate provided
    const defaultMilliseconds = view0.getPlaybackMilliseconds(null);

    // default to 10 fps
    assert.equal(defaultMilliseconds, 100,
      'check view getPlaybackMilliseconds');
  });

  /**
   * Tests for {@link View} generateImageData MONO.
   */
  test('Generate data MONO - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 2;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = [];
      for (let i = 0; i < size0 * size0; ++i) {
        buffer0[i] = i;
      }
      const image0 = new Image(imgGeometry0, buffer0);
      image0.setMeta({BitsStored: 8});
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8ClampedArray(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevelMinMax();
      // call generate data
      view0.generateImageData(imageData);
      // TODO proper data?
      /* eslint-disable @stylistic/js/list-style */
      const theoData0 = [
        0, 0, 0, 255,
        128, 128, 128, 255,
        255, 255, 255, 255,
        255, 255, 255, 255
      ];
      /* eslint-enable @stylistic/js/list-style */
      let testContent0 = true;
      for (let i = 0; i < size0 * size0 * 4; ++i) {
        if (theoData0[i] !== imageData.data[i]) {
          testContent0 = false;
          break;
        }
      }
      assert.equal(testContent0, true, 'check image data');
    }
  );

  /**
   * Tests for {@link View} generateImageData MONO with RSI.
   */
  test('Generate data MONO with RSI - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 2;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = [];
      for (let i = 0; i < size0 * size0; ++i) {
        buffer0[i] = i;
      }
      const image0 = new Image(imgGeometry0, buffer0);
      image0.setMeta({BitsStored: 8});
      image0.setRescaleSlopeAndIntercept(new RescaleSlopeAndIntercept(2, 0));
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8ClampedArray(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevelMinMax();
      // call generate data
      view0.generateImageData(imageData);
      // TODO proper data?
      /* eslint-disable @stylistic/js/list-style */
      const theoData0 = [
        0, 0, 0, 255,
        102, 102, 102, 255,
        204, 204, 204, 255,
        255, 255, 255, 255
      ];
      /* eslint-enable @stylistic/js/list-style */
      let testContent0 = true;
      for (let i = 0; i < size0 * size0 * 4; ++i) {
        if (theoData0[i] !== imageData.data[i]) {
          console.log(i, theoData0[i], imageData.data[i]);
          testContent0 = false;
          break;
        }
      }
      assert.equal(testContent0, true, 'check image data');
    }
  );

  /**
   * Tests for {@link View} generateImageData MONO with float data.
   */
  test('Generate data MONO float - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 2;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = new Float32Array([-1.5, 0.25, 2, 3.75]);
      const image0 = new Image(imgGeometry0, buffer0);
      // float data: no bits stored
      image0.setMeta({BitsAllocated: 32});
      image0.setRescaleSlopeAndIntercept(new RescaleSlopeAndIntercept(2, 0));
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8ClampedArray(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevelMinMax();
      // call generate data
      view0.generateImageData(imageData);
      // rescaled values: [-3, 0.5, 4, 7.5]
      // float data defaults to LINEAR_EXACT: evenly spaced values
      // map to 1/3 and 2/3 of 255 (84.99... is truncated to 84)
      const theoData0 = [
        0,
        0,
        0,
        255,
        84,
        84,
        84,
        255,
        170,
        170,
        170,
        255,
        255,
        255,
        255,
        255
      ];
      assert.deepEqual(Array.from(imageData.data), theoData0,
        'check image data');
    }
  );

  /**
   * Tests for {@link View} generateImageData MONO with 32 bits
   *   integer data.
   */
  test('Generate data MONO int32 - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 2;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = new Int32Array([-100000, 0, 100000, 200000]);
      const image0 = new Image(imgGeometry0, buffer0);
      image0.setMeta({
        BitsAllocated: 32,
        BitsStored: 32,
        PixelRepresentation: 1
      });
      image0.setRescaleSlopeAndIntercept(new RescaleSlopeAndIntercept(2, 0));
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8ClampedArray(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevelMinMax();
      // call generate data
      view0.generateImageData(imageData);
      // rescaled values: [-200000, 0, 200000, 400000]
      const theoData0 = [
        0,
        0,
        0,
        255,
        85,
        85,
        85,
        255,
        170,
        170,
        170,
        255,
        255,
        255,
        255,
        255
      ];
      assert.deepEqual(Array.from(imageData.data), theoData0,
        'check image data');
    }
  );

  /**
   * Tests for {@link View} generateImageData MONO with integer data
   *   and no bits stored.
   */
  test('Generate data MONO no bits stored - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 2;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = new Uint16Array([0, 100, 200, 300]);
      const image0 = new Image(imgGeometry0, buffer0);
      // no bits stored
      image0.setMeta({
        BitsAllocated: 16,
        PixelRepresentation: 0
      });
      image0.setRescaleSlopeAndIntercept(new RescaleSlopeAndIntercept(2, 0));
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8ClampedArray(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevelMinMax();
      // call generate data
      view0.generateImageData(imageData);
      // rescaled values: [0, 200, 400, 600]
      const theoData0 = [
        0,
        0,
        0,
        255,
        85,
        85,
        85,
        255,
        170,
        170,
        170,
        255,
        255,
        255,
        255,
        255
      ];
      assert.deepEqual(Array.from(imageData.data), theoData0,
        'check image data');

      // update meta: data can now use lookup tables
      image0.setMeta({
        BitsAllocated: 16,
        BitsStored: 16,
        PixelRepresentation: 0
      });
      view0.generateImageData(imageData);
      assert.deepEqual(Array.from(imageData.data), theoData0,
        'check image data after meta update');
    }
  );

  /**
   * Tests for {@link View} generateImageData RGB.
   */
  test('Generate data RGB - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 2;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = [];
      let index = 0;
      // 0, 85, 170, 255
      for (let i = 0; i < size0 * size0; ++i) {
        const value = i * 255 / ((size0 * size0) - 1);
        buffer0[index] = value;
        buffer0[index + 1] = value;
        buffer0[index + 2] = value;
        index += 3;
      }
      const image0 = new Image(imgGeometry0, buffer0);
      image0.setPhotometricInterpretation('RGB');
      image0.setMeta({BitsStored: 8});
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8ClampedArray(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevel(new WindowLevel(127, 255));
      // call generate data
      view0.generateImageData(imageData);
      // check data content
      /* eslint-disable @stylistic/js/list-style */
      const theoData0 = [
        0, 0, 0, 255,
        85, 85, 85, 255,
        170, 170, 170, 255,
        255, 255, 255, 255
      ];
      /* eslint-enable @stylistic/js/list-style */
      let testContent0 = true;
      for (let i = 0; i < size0 * size0 * 4; ++i) {
        if (theoData0[i] !== imageData.data[i]) {
          console.log(theoData0[i], imageData.data[i]);
          testContent0 = false;
          break;
        }
      }
      assert.equal(testContent0, true, 'check image data non planar');

      const buffer1 = [];
      index = 0;
      // 0, 85, 170, 255
      for (let i = 0; i < 3; ++i) {
        buffer1[index] = 0;
        buffer1[index + 1] = 85;
        buffer1[index + 2] = 170;
        buffer1[index + 3] = 255;
        index += 4;
      }
      const image1 = new Image(imgGeometry0, buffer1);
      image1.setPhotometricInterpretation('RGB');
      image1.setPlanarConfiguration(1);
      image1.setMeta({BitsStored: 8});
      // create a view
      const view1 = new View(image1);

      // default window level
      view1.setWindowLevel(new WindowLevel(127, 255));
      // call generate data
      view1.generateImageData(imageData);
      // check data content
      let testContent1 = true;
      for (let i = 0; i < size0 * size0 * 4; ++i) {
        if (theoData0[i] !== imageData.data[i]) {
          console.log(theoData0[i], imageData.data[i]);
          testContent1 = false;
          break;
        }
      }
      assert.equal(testContent1, true, 'check image data planar');
    }
  );

  /**
   * Tests for {@link View} generateImageData timing.
   */
  test('Generate data timing - #DWV-REQ-UI-02-001 Display image',
    () => {
      // create an image
      const size0 = 128;
      const imgSize0 = new Size([size0, size0, 1]);
      const imgSpacing0 = new Spacing([1, 1, 1]);
      const imgOrigin0 = new Point3D(0, 0, 0);
      const imgGeometry0 = new Geometry([imgOrigin0], imgSize0, imgSpacing0);
      const buffer0 = [];
      for (let i = 0; i < size0 * size0; ++i) {
        buffer0[i] = i;
      }
      const image0 = new Image(imgGeometry0, buffer0);
      image0.setMeta({BitsStored: 8});
      // create a view
      const view0 = new View(image0);
      // create the image data
      const imageData = {
        width: size0,
        height: size0,
        data: new Uint8Array(size0 * size0 * 4)
      };

      // default window level
      view0.setWindowLevelMinMax();

      // start time
      const start0 = new Date();
      // call generate data
      view0.generateImageData(imageData);
      // time taken
      const time0 = (new Date()) - start0;
      // check time taken
      assert.ok(time0 < 90, `First generateImageData: ${time0}ms.`);

      // Change the window level
      view0.setWindowLevel(new WindowLevel(4000, 200));

      // start time
      const start1 = (new Date()).getMilliseconds();
      // call generate data
      view0.generateImageData(imageData);
      // time taken
      const time1 = (new Date()).getMilliseconds() - start1;
      // check time taken
      assert.ok(time1 < 90, `Second generateImageData: ${time1}ms.`);
    }
  );

  /**
   * Tests for {@link View} initial index.
   */
  test('View initial index', () => {
    const imgSpacing = new Spacing([1, 1, 1]);
    const imgOrigin = new Point3D(0, 0, 0);

    // 4D (frames along fourth dimension)
    const imgSize0 = new Size([4, 4, 1, 5]);
    const imgGeometry0 = new Geometry([imgOrigin], imgSize0, imgSpacing);
    const buffer0 = new Uint8Array(imgSize0.getTotalSize());
    // middle index, first frame
    const image0 = new Image(imgGeometry0, buffer0);
    const view0 = new View(image0);
    assert.deepEqual(view0.getCurrentIndex().getValues(), [2, 2, 0, 0],
      '4D initial index');

    // 3D (frames along third dimension)
    const imgSize1 = new Size([4, 4, 5]);
    const origins = [];
    for (let k = 0; k < 5; ++k) {
      origins.push(new Point3D(0, 0, k));
    }
    const imgGeometry1 = new Geometry(origins, imgSize1, imgSpacing);
    const buffer1 = new Uint8Array(imgSize1.getTotalSize());
    // middle index
    const image1 = new Image(imgGeometry1, buffer1);
    const view1 = new View(image1);
    assert.deepEqual(view1.getCurrentIndex().getValues(), [2, 2, 2],
      '3D initial index');
  });

  test('View segment highlight', () => {
    const size = new Size([2, 2, 1]);
    const geometry = new Geometry(
      [new Point3D(0, 0, 0)], size, new Spacing([1, 1, 1]));
    const buffer = new Uint8Array([0, 1, 2, 1]);
    const mask = new MaskImage(geometry, buffer, ['0']);
    const view = new View(mask);
    view.setContourThickness(0);
    view.setFillOpacity(0.5);

    let nEvents = 0;
    view.addEventListener('segmenthighlightchange', () => {
      ++nEvents;
    });

    const fill = 0xff * 0.5;
    assert.isUndefined(view.getSegmentHighlight());
    assert.equal(view.getAlphaFunction()(1, 1), fill);

    view.setSegmentHighlight(1, 0.5);
    assert.equal(nEvents, 1);
    assert.deepEqual(view.getSegmentHighlight(),
      {segmentNumber: 1, opacity: 0.5});
    const alpha = view.getAlphaFunction();
    // highlighted segment
    assert.equal(alpha(1, 1), fill * 0.5);
    // other segment and background are not affected
    assert.equal(alpha(2, 2), fill);
    assert.equal(alpha(0, 0), 0);

    // default and clamped opacity
    view.setSegmentHighlight(2);
    assert.equal(view.getSegmentHighlight().opacity, 1);
    view.setSegmentHighlight(2, 2);
    assert.equal(view.getSegmentHighlight().opacity, 1);
    view.setSegmentHighlight(2, -1);
    assert.equal(alpha(2, 2), 0);

    // reset
    view.setSegmentHighlight();
    assert.equal(nEvents, 5);
    assert.isUndefined(view.getSegmentHighlight());
    assert.equal(alpha(2, 2), fill);
  });

  /**
   * Build a small synthetic 5 slice, 2x2 monochrome image with a
   * constant value per slice (10, 20, 30, 40, 50), 1mm slice spacing.
   *
   * @returns {Image} The test image.
   */
  function getSlabTestImage() {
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
    image0.setMeta({BitsStored: 8});
    return image0;
  }

  /**
   * Tests for {@link View} slab projection state.
   */
  test('View slab projection state', () => {
    const image0 = getSlabTestImage();
    const view0 = new View(image0);
    view0.setCurrentIndex(new Index([0, 0, 2]), true);

    // defaults: no projection, 1mm spacing
    assert.equal(view0.canSlabProject(), true);
    assert.equal(view0.getSlabProjectionMode(), 'none');
    assert.equal(view0.getSlabThickness(), 0);
    assert.equal(view0.isSlabProjection(), false);
    assert.equal(view0.getSlabSpacing(), 1);
    assert.equal(view0.getActualSlabThickness(), 1);

    // mode alone, no thickness: no projection
    view0.setSlabProjectionMode('mip');
    assert.equal(view0.isSlabProjection(), false);

    // mode + thickness: now projecting
    view0.setSlabThickness(5);
    assert.equal(view0.isSlabProjection(), true);
    // 5mm / 1mm spacing -> half extent 2.5 slices -> actual thickness 5mm
    assert.equal(view0.getActualSlabThickness(), 5);

    // thickness below one slice spacing: back to a plain slice
    view0.setSlabThickness(0.5);
    assert.equal(view0.isSlabProjection(), false);
  });

  /**
   * Tests for {@link View} generateImageData with a slab projection.
   */
  test('View generateImageData with slab projection', () => {
    const image0 = getSlabTestImage();
    const view0 = new View(image0);
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.setWindowLevel(new WindowLevel(30, 255));

    const imageData = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(2 * 2 * 4)
    };

    // plain slice: centre value is 30
    view0.generateImageData(imageData);
    const plainGrey = imageData.data[0];

    // MIP over a 5mm slab (from slice -0.5, clipped to 0, to 4.5,
    // clipped to 4: values 10 to 50): max is 50
    view0.setSlabProjectionMode('mip');
    view0.setSlabThickness(5);
    view0.generateImageData(imageData);
    const mipGrey = imageData.data[0];
    assert.isAbove(mipGrey, plainGrey, 'mip grey level is brighter');

    // MinIP over the same slab: min is 10
    view0.setSlabProjectionMode('minip');
    view0.generateImageData(imageData);
    const minipGrey = imageData.data[0];
    assert.isBelow(minipGrey, plainGrey, 'minip grey level is darker');

    // Mean over the same slab (linear values from 10 to 50) averages
    // back to 30: the same grey level as the plain slice
    view0.setSlabProjectionMode('mean');
    view0.generateImageData(imageData);
    assert.equal(imageData.data[0], plainGrey, 'mean grey level');

    // fractional mean: a 3mm slab on slice 1 goes from -0.5, clipped
    // to 0, to 2.5: mean 22.5, between the slice 1 (20) and 2 (30)
    // grey levels, not black (undefined discrete window LUT entry)
    view0.setSlabProjectionMode('none');
    view0.setCurrentIndex(new Index([0, 0, 1]), true);
    view0.generateImageData(imageData);
    const grey20 = imageData.data[0];
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.generateImageData(imageData);
    const grey30 = imageData.data[0];
    view0.setCurrentIndex(new Index([0, 0, 1]), true);
    view0.setSlabProjectionMode('mean');
    view0.setSlabThickness(3);
    view0.generateImageData(imageData);
    for (let i = 0; i < imageData.data.length; i += 4) {
      assert.isAbove(imageData.data[i], grey20, 'fractional mean low');
      assert.isBelow(imageData.data[i], grey30, 'fractional mean high');
    }
  });

  /**
   * Tests for {@link View} slab cache not recomputing on window/level,
   * zoom or pan changes.
   */
  test('View slab cache is not recomputed on window/level change', () => {
    const image0 = getSlabTestImage();
    const view0 = new View(image0);
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.setSlabProjectionMode('mip');
    view0.setSlabThickness(5);
    view0.setWindowLevel(new WindowLevel(30, 255));

    const imageData = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(2 * 2 * 4)
    };

    // first call computes and caches the slab
    view0.generateImageData(imageData);

    // reference: the same slab at the second window/level
    const refView = new View(getSlabTestImage());
    refView.setCurrentIndex(new Index([0, 0, 2]), true);
    refView.setSlabProjectionMode('mip');
    refView.setSlabThickness(5);
    refView.setWindowLevel(new WindowLevel(40, 200));
    const refData = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(2 * 2 * 4)
    };
    refView.generateImageData(refData);

    // change the image values behind the view's back: a recomputed
    // projection would see them, a cached one does not
    image0.getBuffer().fill(0);

    // a window/level change alone must not recompute the projection
    view0.setWindowLevel(new WindowLevel(40, 200));
    view0.generateImageData(imageData);
    assert.deepEqual(imageData.data, refData.data,
      'no slab recompute on window/level change');

    // changing the slab thickness must recompute
    // (3mm: 5mm is the maximum for this 5 slices volume)
    view0.setSlabThickness(3);
    view0.generateImageData(imageData);
    assert.notDeepEqual(imageData.data, refData.data,
      'slab recompute on thickness change');
  });

  /**
   * Tests that the {@link View} slab cache is cleared on an orientation
   * change, the output order depending on the in-plane axes.
   */
  test('View slab cache cleared on orientation change', () => {
    const image0 = getSlabTestImage();
    const view0 = new View(image0);
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.setSlabProjectionMode('mip');
    view0.setSlabThickness(5);
    view0.setWindowLevel(new WindowLevel(30, 255));
    const imageData = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(2 * 2 * 4)
    };
    view0.generateImageData(imageData);
    const before = imageData.data.slice();

    // change the image values behind the view's back: only a
    // recomputed projection sees them
    image0.getBuffer().fill(0);
    view0.generateImageData(imageData);
    assert.deepEqual(imageData.data, before, 'cached before');

    view0.setOrientation(view0.getOrientation());
    view0.generateImageData(imageData);
    assert.notDeepEqual(imageData.data, before,
      'recomputed after an orientation change');
  });

  /**
   * Tests for {@link View} slab setters validation.
   */
  test('View slab setters refuse invalid values', () => {
    const view0 = new View(getSlabTestImage());
    view0.setCurrentIndex(new Index([0, 0, 2]), true);

    assert.throws(() => view0.setSlabProjectionMode('max'),
      'Unknown slab projection mode');
    assert.equal(view0.getSlabProjectionMode(), 'none',
      'mode unchanged after an unknown one');
    assert.throws(() => view0.setSlabThickness(Infinity),
      'Invalid slab thickness');
    assert.throws(() => view0.setSlabThickness(NaN),
      'Invalid slab thickness');
    assert.equal(view0.getSlabThickness(), 0,
      'thickness unchanged after a non finite one');

    // undefined and negative are 0
    view0.setSlabThickness(3);
    view0.setSlabThickness(-2);
    assert.equal(view0.getSlabThickness(), 0, 'negative');
    view0.setSlabThickness(3);
    view0.setSlabThickness(undefined);
    assert.equal(view0.getSlabThickness(), 0, 'undefined');
  });

  /**
   * Tests for {@link View} slab thickness limits.
   */
  test('View slab thickness minimum and maximum', () => {
    const view0 = new View(getSlabTestImage());
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.setSlabProjectionMode('mip');

    // maximum: the volume extent along the normal, 5 slices of 1mm;
    // the stored value is kept, the used one is the maximum
    assert.equal(view0.getMaxSlabThickness(), 5);
    view0.setSlabThickness(9);
    assert.equal(view0.getSlabThickness(), 9, 'stored as is');
    assert.equal(view0.getActualSlabThickness(), 5, 'used as the maximum');
    assert.equal(view0.getSlabHalfExtent(), 2.5);

    // custom minimum: below it, a plain slice
    try {
      custom.minimumSlabThickness = 3;
      view0.setSlabThickness(2);
      assert.equal(view0.isSlabProjection(), false, 'below the minimum');
      view0.setSlabThickness(3);
      assert.equal(view0.isSlabProjection(), true, 'at the minimum');
      assert.equal(view0.getActualSlabThickness(), 3);
    } finally {
      custom.minimumSlabThickness = undefined;
    }
    // default minimum: one slice spacing
    view0.setSlabThickness(2);
    assert.equal(view0.isSlabProjection(), true, 'default minimum');
  });

  /**
   * Tests that the {@link View} slab setters fire their event, with
   * skipGenerate set when silent (as for the window/level).
   */
  test('View slab events with skipGenerate', () => {
    const view0 = new View(getSlabTestImage());
    const events = [];
    view0.addEventListener('slabmodechange', (event) => {
      events.push(['mode', event.detail.value[0], event.detail.skipGenerate]);
    });
    view0.addEventListener('slabthicknesschange', (event) => {
      events.push(
        ['thickness', event.detail.value[0], event.detail.skipGenerate]);
    });
    view0.setSlabProjectionMode('mip', true);
    view0.setSlabThickness(5, true);
    view0.setSlabProjectionMode('mean');
    view0.setSlabThickness(3);
    // same values: no event
    view0.setSlabProjectionMode('mean');
    view0.setSlabThickness(3, true);
    assert.deepEqual(events, [
      ['mode', 'mip', true],
      ['thickness', 5, true],
      ['mode', 'mean', false],
      ['thickness', 3, false]
    ]);
  });

  /**
   * Tests that the {@link View} slab cache is cleared when the image
   * data changes (for ex slices received during a progressive load),
   * the slab parameters and position being the same.
   */
  test('View slab cache cleared on image content change', () => {
    const image0 = getSlabTestImage();
    const view0 = new View(image0);
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.setWindowLevel(new WindowLevel(30, 255));
    view0.setSlabProjectionMode('mip');
    view0.setSlabThickness(5);

    const imageData = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(2 * 2 * 4)
    };
    view0.generateImageData(imageData);
    const before = imageData.data[0];

    // new content: the slab max goes down from 50 to 25
    image0.replaceBuffer(new Array(2 * 2 * 5).fill(25));
    view0.generateImageData(imageData);
    assert.isBelow(imageData.data[0], before, 'slab recomputed');

    // a previous image no longer clears the cache of the view
    const image1 = getSlabTestImage();
    view0.setImage(image1);
    view0.generateImageData(imageData);
    const withImage1 = imageData.data[0];
    image0.replaceBuffer(new Array(2 * 2 * 5).fill(0));
    view0.generateImageData(imageData);
    assert.equal(imageData.data[0], withImage1, 'old image ignored');
  });

  /**
   * Tests that {@link View.unbindImage} stops the view listening to its
   * image, so that a removed layer's view is not kept by the image.
   */
  test('View unbindImage stops listening to the image', () => {
    const image0 = getSlabTestImage();
    const view0 = new View(image0);
    view0.setCurrentIndex(new Index([0, 0, 2]), true);
    view0.setWindowLevel(new WindowLevel(30, 255));
    view0.setSlabProjectionMode('mip');
    view0.setSlabThickness(5);

    const imageData = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(2 * 2 * 4)
    };
    view0.generateImageData(imageData);

    const removed = [];
    const baseRemove = image0.removeEventListener.bind(image0);
    image0.removeEventListener = (type, callback) => {
      removed.push(type);
      baseRemove(type, callback);
    };
    view0.unbindImage();
    assert.includeMembers(removed, [
      'imagecontentchange',
      'imagegeometrychange',
      'imageresampled'
    ], 'image listeners removed');

    // the cache is cleared by the unbind: the new content is used
    image0.getBuffer().fill(25);
    view0.generateImageData(imageData);
    const afterUnbind = imageData.data[0];
    // the image no longer clears the view cache on content change
    image0.replaceBuffer(new Array(2 * 2 * 5).fill(0));
    view0.generateImageData(imageData);
    assert.equal(imageData.data[0], afterUnbind, 'image change ignored');
  });

});
