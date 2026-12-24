import {describe, test, assert} from 'vitest';
import {Point2D} from '../../src/math/point.js';
import {Protractor} from '../../src/math/protractor.js';

/**
 * @file Tests for the 'math/protractor.js' file.
 */

describe('math', () => {

  /**
   * Tests for {@link Protractor}.
   */
  test('Protractor class - #DWV-REQ-UI-07-005 Draw protractor',
    () => {
      const p00 = new Point2D(1, 0);
      const p01 = new Point2D(0, 0);
      const p02 = new Point2D(0, 1);
      const pro00 = new Protractor([p00, p01, p02]);
      // getPoint
      assert.ok(pro00.getPoint(0).equals(p00), 'getPoint #0');
      assert.ok(pro00.getPoint(1).equals(p01), 'getPoint #1');
      assert.ok(pro00.getPoint(2).equals(p02), 'getPoint #2');

      // getLength
      assert.equal(pro00.getLength(0), 3, 'getLength');

      // getCentroid
      assert.ok(pro00.getCentroid().equals(p01), 'getCentroid');
    }
  );

  /**
   * Tests for {@link Rectangle} quantification.
   */
  test('Protractor quantification - #DWV-REQ-UI-07-005 Draw protractor',
    () => {
      const p00 = new Point2D(1, 0);
      const p01 = new Point2D(0, 0);
      const p02 = new Point2D(0, 1);
      const pro00 = new Protractor([p00, p01, p02]);
      // view controller
      const mockVc0 = {
        get2DSpacing() {
          return {x: 1, y: 1};
        }
      };
      const theoQuant0 = {
        angle: {value: 90, unit: 'unit.degree'},
      };
      const resQuant0 = pro00.quantify(mockVc0);
      assert.equal(resQuant0.angle.value, theoQuant0.angle.value,
        'quant angle');
    }
  );

  /**
   * Tests for {@link Protractor} quantification with anisotropic pixels:
   * the angle is the one of the lines in the patient, see
   * {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_10.7.html#sect_10.7.1.3}.
   */
  test(
    // eslint-disable-next-line @stylistic/js/max-len
    'Protractor quantification with anisotropic pixels - #DWV-REQ-UI-07-005 Draw protractor',
    () => {
      const pro00 = new Protractor([
        new Point2D(10, 0),
        new Point2D(0, 0),
        new Point2D(10, 10)
      ]);
      const getMockVc = function (spacing) {
        return {
          get2DSpacing() {
            return spacing;
          }
        };
      };
      // square pixels: lines to (10,0) and (10,10) mm
      const resQuant0 = pro00.quantify(getMockVc({x: 1, y: 1}));
      assert.closeTo(resQuant0.angle.value, 45, 1e-10,
        'quant angle square pixels');
      // row spacing is twice the column one: lines to (10,0) and (10,20) mm
      const resQuant1 = pro00.quantify(getMockVc({x: 1, y: 2}));
      assert.closeTo(
        resQuant1.angle.value, Math.atan2(20, 10) * 180 / Math.PI, 1e-10,
        'quant angle anisotropic pixels #1');
      // column spacing is twice the row one: lines to (20,0) and (20,10) mm
      const resQuant2 = pro00.quantify(getMockVc({x: 2, y: 1}));
      assert.closeTo(
        resQuant2.angle.value, Math.atan2(10, 20) * 180 / Math.PI, 1e-10,
        'quant angle anisotropic pixels #2');
    }
  );

});

describe('math protractor contains', () => {
  test('Protractor contains', () => {
    const p0 = new Protractor([
      new Point2D(0, 10),
      new Point2D(0, 0),
      new Point2D(10, 0)
    ]);
    assert.ok(p0.contains(new Point2D(0, 5)), 'on first line');
    assert.ok(p0.contains(new Point2D(5, 1), 1), 'near second line');
    assert.notOk(p0.contains(new Point2D(5, 5), 1), 'inside the angle');
  });
});
