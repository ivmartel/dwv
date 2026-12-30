import {describe, test, assert} from 'vitest';
import {Point3D} from '../../src/math/point.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Geometry} from '../../src/image/geometry.js';
import {Image} from '../../src/image/image.js';
import {ImageFactory} from '../../src/image/imageFactory.js';
import {MaskImage} from '../../src/image/maskImage.js';
import {View} from '../../src/image/view.js';
import {RescaleSlopeAndIntercept} from '../../src/image/rsi.js';
import {WindowLevel} from '../../src/image/windowLevel.js';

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
   * Tests for {@link View} generateImageData PALETTE COLOR with
   *   16 bits stored: the palette is scaled to 8 bits only once.
   */
  test('View generateImageData PALETTE COLOR - 16 bits stored', () => {
    const elements = {
      '00020010': {value: ['1.2.840.10008.1.2.1']},
      '00280002': {value: [1]},
      '00280004': {value: ['PALETTE COLOR']},
      '00280010': {value: [1]},
      '00280011': {value: [3]},
      '00280100': {value: [16]},
      '00280101': {value: [16]},
      '00280103': {value: [0]},
      '00281101': {value: [3, 0, 16]},
      '00281201': {value: new Uint16Array([0xffff, 0x8000, 0])},
      '00281202': {value: new Uint16Array([0, 0x4000, 0xffff])},
      '00281203': {value: new Uint16Array([0x1000, 0, 0x2000])}
    };
    const image = new ImageFactory().create(
      elements, new Uint16Array([0, 1, 2]), 1);
    const imageData = {width: 3, height: 1, data: new Uint8ClampedArray(12)};
    new View(image).generateImageData(imageData);
    const pixels = Array.from(imageData.data);
    assert.deepEqual(pixels.slice(0, 4), [255, 0, 16, 255], 'first pixel');
    assert.deepEqual(pixels.slice(4, 8), [128, 64, 0, 255], 'second pixel');
    assert.deepEqual(pixels.slice(8), [0, 255, 32, 255], 'third pixel');
  });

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

});
