import {describe, test, assert} from 'vitest';
import {
  generateImageDataPaletteColor
} from '../../src/image/viewPaletteColor.js';
import {
  makeImageData,
  makeIterator,
  makeColourMap,
  opaqueAlpha
} from './utils/viewTestHelpers.js';

/**
 * @file Tests for the 'image/viewPaletteColor.js' file.
 */

describe('image', () => {

  /**
   * Tests for {@link generateImageDataPaletteColor} with 8-bit data.
   */
  test('generateImageDataPaletteColor writes correct RGBA for 8-bit data',
    () => {
      const colourMap = makeColourMap();
      const pixels = [0, 10, 100, 200];
      const array = makeImageData(pixels.length);

      generateImageDataPaletteColor(
        array, makeIterator(pixels), opaqueAlpha, colourMap
      );

      for (let p = 0; p < pixels.length; ++p) {
        const px = pixels[p];
        const base = p * 4;
        assert.equal(array.data[base], colourMap.red[px],
          `red  at pixel ${p}`);
        assert.equal(array.data[base + 1], colourMap.green[px],
          `green at pixel ${p}`);
        assert.equal(array.data[base + 2], colourMap.blue[px],
          `blue  at pixel ${p}`);
        assert.equal(array.data[base + 3], 255,
          `alpha at pixel ${p}`);
      }
    }
  );

  /**
   * Tests for {@link generateImageDataPaletteColor} alpha function.
   */
  test('generateImageDataPaletteColor passes pixel value and index to alpha',
    () => {
      const colourMap = makeColourMap();
      const pixels = [7, 42];
      const array = makeImageData(pixels.length);
      const alphaCalls = [];
      const trackingAlpha = (value, index) => {
        alphaCalls.push({value, index});
        return index * 10;
      };

      generateImageDataPaletteColor(
        array, makeIterator(pixels), trackingAlpha, colourMap
      );

      assert.equal(alphaCalls.length, 2);
      assert.equal(alphaCalls[0].value, 7);
      assert.equal(alphaCalls[0].index, 0);
      assert.equal(alphaCalls[1].value, 42);
      assert.equal(alphaCalls[1].index, 1);
      assert.equal(array.data[3], 0, 'alpha pixel 0');
      assert.equal(array.data[7], 10, 'alpha pixel 1');
    }
  );

  /**
   * Tests for {@link generateImageDataPaletteColor} empty iterator.
   */
  test('generateImageDataPaletteColor does nothing for empty iterator', () => {
    const colourMap = makeColourMap();
    const array = makeImageData(1);
    array.data.fill(99);

    generateImageDataPaletteColor(
      array, makeIterator([]), opaqueAlpha, colourMap
    );

    // buffer must be untouched
    assert.equal(array.data[0], 99);
  });

});
