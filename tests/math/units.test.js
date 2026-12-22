import {describe, test, assert} from 'vitest';
import {
  getNumberValue,
  getLengthValue,
  getSurfaceValue
} from '../../src/math/units.js';

/**
 * @file Tests for the 'math/units.js' file.
 */

describe('math', () => {

  /**
   * Tests for {@link getSurfaceValue}.
   */
  test('getSurfaceValue', () => {
    // mm: surface in cm2
    const s0 = getSurfaceValue(250, 'unit.mm');
    assert.equal(s0.value, 2.5, 'mm value');
    assert.equal(s0.unit, 'unit.cm2', 'mm unit');

    assert.notProperty(s0, 'reference', 'mm no reference');

    // mm at detector: surface in cm2 at detector
    const s1 = getSurfaceValue(250, 'unit.mm', 'detector');
    assert.equal(s1.value, 2.5, 'mm detector value');
    assert.equal(s1.unit, 'unit.cm2', 'mm detector unit');
    assert.equal(s1.reference, 'detector', 'mm detector reference');

    // pixel: surface kept as is
    const s2 = getSurfaceValue(250, 'unit.pixel');
    assert.equal(s2.value, 250, 'pixel value');
    assert.equal(s2.unit, 'unit.pixel', 'pixel unit');

    // undefined unit
    const s3 = getSurfaceValue(250, undefined);
    assert.equal(s3.value, 250, 'undefined value');
    assert.equal(s3.unit, undefined, 'undefined unit');
  });

  /**
   * Tests for {@link getLengthValue} and {@link getNumberValue}.
   */
  test('getLengthValue', () => {
    assert.deepEqual(
      getLengthValue(2, 'unit.mm'), {value: 2, unit: 'unit.mm'}, 'mm');
    assert.deepEqual(
      getLengthValue(2, 'unit.mm', 'detector'),
      {value: 2, unit: 'unit.mm', reference: 'detector'},
      'mm at detector');
    assert.deepEqual(
      getNumberValue(3, 'unit.ml', 'detector'),
      {value: 3, unit: 'unit.ml', reference: 'detector'},
      'ml at detector');
  });

});
