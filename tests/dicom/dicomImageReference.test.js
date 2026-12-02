import {describe, test, assert} from 'vitest';
import {
  ImageReference,
  getImageReference,
  getDicomImageReferenceItem
} from '../../src/dicom/dicomImageReference.js';
import {DataElement} from '../../src/dicom/dataElement.js';
import {
  SopInstanceReference
} from '../../src/dicom/dicomSopInstanceReference.js';

/**
 * Related DICOM tag keys.
 */
const TagKeys = {
  ReferencedFrameNumber: '00081160',
  ReferencedSOPSequence: '00081199',
  ReferencedSegmentNumber: '0062000B',
  ReferencedSOPClassUID: '00081150',
  ReferencedSOPInstanceUID: '00081155'
};


/**
 * Tests for the 'dicom/dicomImageReference.js' file.
 */

describe('dicom', () => {

  describe('ImageReference', () => {

    /**
     * Tests for {@link ImageReference} with undefined.
     *
     * @function module:tests/dicom~imagereferenceWithUndefined
     */
    test('with undefined', () => {
      const ref = new ImageReference();
      assert.isUndefined(ref.referencedSOPSequence);
      assert.isUndefined(ref.referencedFrameNumber);
      assert.isUndefined(ref.referencedSegmentNumber);
    });

    /**
     * Tests for {@link ImageReference}.
     *
     * @function module:tests/dicom~imagereferenceClass
     */
    test('class', () => {
      const sopRef = new SopInstanceReference();
      sopRef.referencedSOPClassUID = '1.2.3';
      sopRef.referencedSOPInstanceUID = '4.5.6';

      const ref = new ImageReference();
      ref.referencedSOPSequence = sopRef;
      ref.referencedFrameNumber = '12';

      const out = ref.toString();
      assert.equal(out, '4.5.6 (class: 1.2.3), frame: 12');
    });

    /**
     * Tests for {@link getDicomImageReferenceItem} and
     * {@link getImageReference}.
     *
     * @function module:tests/dicom~imagereferenceRoundTrip
     */
    test('round trip', () => {
      const sopDeClass = new DataElement('UI');
      sopDeClass.value = ['1.2.3'];
      const sopDeInst = new DataElement('UI');
      sopDeInst.value = ['4.5.6'];
      const sopItem = {
        [TagKeys.ReferencedSOPClassUID]: sopDeClass,
        [TagKeys.ReferencedSOPInstanceUID]: sopDeInst
      };
      const deSopSeq = new DataElement('SQ');
      deSopSeq.value = [sopItem];

      const deFrame = new DataElement('IS');
      deFrame.value = ['2'];
      sopItem[TagKeys.ReferencedFrameNumber] = deFrame;

      const dataElements = {
        [TagKeys.ReferencedSOPSequence]: deSopSeq
      };

      const ref1 = getImageReference(dataElements);
      const item = getDicomImageReferenceItem(ref1);

      // create new ImageReference from item
      const ref2 = new ImageReference();
      if (typeof item.ReferencedSOPSequence !== 'undefined') {
        // reconstruct SopInstanceReference from simple item
        const sopSimple = item.ReferencedSOPSequence.value[0];
        const sopRef2 = new SopInstanceReference();
        if (typeof sopSimple.ReferencedSOPClassUID !== 'undefined') {
          sopRef2.referencedSOPClassUID = sopSimple.ReferencedSOPClassUID;
        }
        if (typeof sopSimple.ReferencedSOPInstanceUID !== 'undefined') {
          sopRef2.referencedSOPInstanceUID = sopSimple.ReferencedSOPInstanceUID;
        }
        ref2.referencedSOPSequence = sopRef2;
        if (typeof sopSimple.ReferencedFrameNumber !== 'undefined') {
          ref2.referencedFrameNumber = sopSimple.ReferencedFrameNumber;
        }
      }

      assert.equal(ref1.referencedFrameNumber, '2');
      assert.equal(ref1.referencedFrameNumber, ref2.referencedFrameNumber);
      assert.equal(ref1.referencedSOPSequence.referencedSOPInstanceUID,
        ref2.referencedSOPSequence.referencedSOPInstanceUID);
    });

  });

  describe('getImageReference', () => {

    /**
     * Tests for {@link getImageReference}.
     *
     * @function module:tests/dicom~getimagereferenceGoodInput
     */
    test('good input', () => {
      const deFrame = new DataElement('IS');
      deFrame.value = ['7'];

      const sopDeClass = new DataElement('UI');
      sopDeClass.value = ['1.2.3'];
      const sopDeInst = new DataElement('UI');
      sopDeInst.value = ['4.5.6'];

      const deSeg = new DataElement('IS');
      deSeg.value = ['3'];

      const sopItem = {
        [TagKeys.ReferencedSOPClassUID]: sopDeClass,
        [TagKeys.ReferencedSOPInstanceUID]: sopDeInst,
        [TagKeys.ReferencedFrameNumber]: deFrame,
        [TagKeys.ReferencedSegmentNumber]: deSeg
      };
      const deSopSeq = new DataElement('SQ');
      deSopSeq.value = [sopItem];

      const dataElements = {
        [TagKeys.ReferencedSOPSequence]: deSopSeq
      };

      const ref = getImageReference(dataElements);

      assert.equal(ref.referencedFrameNumber, '7');
      assert.equal(ref.referencedSegmentNumber, '3');
      assert.ok(ref.referencedSOPSequence);
      assert.equal(ref.referencedSOPSequence.referencedSOPClassUID, '1.2.3');
      assert.equal(ref.referencedSOPSequence.referencedSOPInstanceUID, '4.5.6');
    });

    /**
     * Tests for {@link getImageReference} with the frame and segment
     * numbers in the image reference item (as written by dwv up to
     * v0.38.0-beta.2), and with both.
     *
     * @function module:tests/dicom~getimagereferenceImageItemFallback
     */
    test('image item fallback', () => {
      const getIsElement = function (value) {
        const element = new DataElement('IS');
        element.value = [value];
        return element;
      };
      const sopDeInst = new DataElement('UI');
      sopDeInst.value = ['4.5.6'];
      const sopItem = {
        [TagKeys.ReferencedSOPInstanceUID]: sopDeInst
      };
      const deSopSeq = new DataElement('SQ');
      deSopSeq.value = [sopItem];

      // only in the image reference item
      const dataElements = {
        [TagKeys.ReferencedFrameNumber]: getIsElement('7'),
        [TagKeys.ReferencedSOPSequence]: deSopSeq,
        [TagKeys.ReferencedSegmentNumber]: getIsElement('3')
      };
      const ref0 = getImageReference(dataElements);
      assert.equal(ref0.referencedFrameNumber, '7');
      assert.equal(ref0.referencedSegmentNumber, '3');
      assert.equal(ref0.referencedSOPSequence.referencedSOPInstanceUID,
        '4.5.6');

      // in both: the referenced SOP item one wins
      sopItem[TagKeys.ReferencedFrameNumber] = getIsElement('8');
      sopItem[TagKeys.ReferencedSegmentNumber] = getIsElement('4');
      const ref1 = getImageReference(dataElements);
      assert.equal(ref1.referencedFrameNumber, '8');
      assert.equal(ref1.referencedSegmentNumber, '4');
    });

    /**
     * Tests for {@link getImageReference} with incomplete input.
     *
     * @function module:tests/dicom~getimagereferenceIncompleteInput
     */
    test('incomplete input', () => {
      const sopDeClass = new DataElement('UI');
      sopDeClass.value = ['1.2.3'];
      const sopDeInst = new DataElement('UI');
      sopDeInst.value = ['4.5.6'];
      const sopItem = {
        [TagKeys.ReferencedSOPClassUID]: sopDeClass,
        [TagKeys.ReferencedSOPInstanceUID]: sopDeInst
      };
      const deSopSeq = new DataElement('SQ');
      deSopSeq.value = [sopItem];

      const dataElements = {
        [TagKeys.ReferencedSOPSequence]: deSopSeq
      };

      const ref = getImageReference(dataElements);

      assert.isUndefined(ref.referencedFrameNumber);
      assert.isUndefined(ref.referencedSegmentNumber);
      assert.ok(ref.referencedSOPSequence);
      assert.equal(ref.referencedSOPSequence.referencedSOPInstanceUID, '4.5.6');
    });

    /**
     * Tests for {@link getImageReference} with empty input.
     *
     * @function module:tests/dicom~getimagereferenceEmptyInput
     */
    test('empty input', () => {
      const ref = getImageReference({});
      assert.isUndefined(ref.referencedSOPSequence);
      assert.isUndefined(ref.referencedFrameNumber);
      assert.isUndefined(ref.referencedSegmentNumber);
    });

  });

  describe('getDicomImageReferenceItem', () => {

    /**
     * Tests for {@link getDicomImageReferenceItem}.
     *
     * @function module:tests/dicom~getdicomimagereferenceitemGoodInput
     */
    test('good input', () => {
      const sopRef = new SopInstanceReference();
      sopRef.referencedSOPClassUID = '1.2.3';
      sopRef.referencedSOPInstanceUID = '4.5.6';

      const ref = new ImageReference();
      ref.referencedSOPSequence = sopRef;
      ref.referencedFrameNumber = '7';
      ref.referencedSegmentNumber = '3';

      const item = getDicomImageReferenceItem(ref);

      // frame and segment numbers are in the referenced SOP item
      assert.isUndefined(item.ReferencedFrameNumber);
      assert.isUndefined(item.ReferencedSegmentNumber);
      assert.ok(item.ReferencedSOPSequence);
      assert.ok(Array.isArray(item.ReferencedSOPSequence.value));
      const sopItem = item.ReferencedSOPSequence.value[0];
      assert.equal(sopItem.ReferencedSOPClassUID, '1.2.3');
      assert.equal(sopItem.ReferencedSOPInstanceUID, '4.5.6');
      assert.equal(sopItem.ReferencedFrameNumber, '7');
      assert.equal(sopItem.ReferencedSegmentNumber, '3');
    });

    /**
     * Tests for {@link getDicomImageReferenceItem} with undefined input.
     *
     * @function module:tests/dicom~getdicomimagereferenceitemUndefinedInput
     */
    test('undefined input', () => {
      const sopRef = new SopInstanceReference();
      sopRef.referencedSOPInstanceUID = '4.5.6';

      const ref = new ImageReference();
      ref.referencedSOPSequence = sopRef;

      const item = getDicomImageReferenceItem(ref);
      assert.isUndefined(item.ReferencedFrameNumber);
      assert.isUndefined(item.ReferencedSegmentNumber);
      assert.ok(item.ReferencedSOPSequence);
      const sopItem = item.ReferencedSOPSequence.value[0];
      assert.equal(sopItem.ReferencedSOPInstanceUID, '4.5.6');
      assert.isUndefined(sopItem.ReferencedFrameNumber);
      assert.isUndefined(sopItem.ReferencedSegmentNumber);
    });

  });

});
