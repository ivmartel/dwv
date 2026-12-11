/**
 * @import {NumberValue} from './types.js';
 */

/**
 * Get a number value, with its reference if defined.
 *
 * @param {number} value The value.
 * @param {string} [unit] The value unit.
 * @param {string} [reference] The length reference, for example
 *   'detector'.
 * @returns {NumberValue} The number value.
 */
export function getNumberValue(value, unit, reference) {
  /** @type {NumberValue} */
  const res = {value, unit};
  if (typeof reference !== 'undefined') {
    res.reference = reference;
  }
  return res;
}

/**
 * Get a length value with its unit and reference.
 *
 * @param {number} length The length in length unit.
 * @param {string} [lengthUnit] The length unit.
 * @param {string} [reference] The length reference, for example
 *   'detector'.
 * @returns {NumberValue} The length value.
 */
export function getLengthValue(length, lengthUnit, reference) {
  return getNumberValue(length, lengthUnit, reference);
}

/**
 * Get a surface value with its unit and reference from a surface in
 *   squared length unit.
 *
 * Millimetre surfaces are converted to squared centimetres,
 * other surfaces keep the length unit.
 *
 * @param {number} surface The surface in squared length unit.
 * @param {string} [lengthUnit] The length unit.
 * @param {string} [reference] The length reference, for example
 *   'detector'.
 * @returns {NumberValue} The surface value.
 */
export function getSurfaceValue(surface, lengthUnit, reference) {
  if (lengthUnit === 'unit.mm') {
    return getNumberValue(surface / 100, 'unit.cm2', reference);
  }
  return getNumberValue(surface, lengthUnit, reference);
}
