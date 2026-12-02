import {
  getSopInstanceReference,
  getDicomSopInstanceReferenceItem
} from './dicomSopInstanceReference.js';

/**
 * @import {DataElement} from './dataElement.js';
 * @import {SopInstanceReference} from './dicomSopInstanceReference.js';
 * @import {SimpleTagValues} from './types.js';
 */

/**
 * Related DICOM tag keys.
 */
const TagKeys = {
  ReferencedFrameNumber: '00081160',
  ReferencedSOPSequence: '00081199',
  ReferencedSegmentNumber: '0062000B'
};

/**
 * DICOM image reference: item of a SR content sequence.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.18.4.html#table_C.18.4-1}.
 */
export class ImageReference {
  /**
   * @type {SopInstanceReference}
   */
  referencedSOPSequence;

  /**
   * @type {string}
   */
  referencedFrameNumber;

  /**
   * @type {string}
   */
  referencedSegmentNumber;

  /**
   * Get a string representation of this object.
   *
   * @returns {string} The object as string.
   */
  toString() {
    let res = this.referencedSOPSequence.toString();
    if (typeof this.referencedFrameNumber !== 'undefined') {
      res += `, frame: ${this.referencedFrameNumber}`;
    }
    return res;
  };
};

/**
 * Get the first value of an element of the referenced SOP item
 * or, as a fallback, of the image reference item.
 *
 * The Referenced Frame Number and Referenced Segment Number belong
 * to the Referenced SOP Sequence item but dwv (until v0.38.0-beta.2)
 * wrote them in the image reference item.
 *
 * @param {Record<string, DataElement>} dataElements The image
 *   reference item.
 * @param {Record<string, DataElement>|undefined} sopItem The
 *   referenced SOP item.
 * @param {string} key The element key.
 * @returns {string|undefined} The element first value.
 */
function getReferenceValue(dataElements, sopItem, key) {
  let element;
  if (typeof sopItem !== 'undefined') {
    element = sopItem[key];
  }
  if (typeof element === 'undefined') {
    element = dataElements[key];
  }
  let res;
  if (typeof element !== 'undefined') {
    res = element.value[0];
  }
  return res;
}

/**
 * Get a reference object from a dicom element.
 *
 * @param {Record<string, DataElement>} dataElements The dicom element.
 * @returns {ImageReference} A reference object.
 */
export function getImageReference(dataElements) {
  const ref = new ImageReference();

  let sopItem;
  if (typeof dataElements[TagKeys.ReferencedSOPSequence] !== 'undefined') {
    sopItem = dataElements[TagKeys.ReferencedSOPSequence].value[0];
    ref.referencedSOPSequence = getSopInstanceReference(sopItem);
  }
  const frameNumber = getReferenceValue(
    dataElements, sopItem, TagKeys.ReferencedFrameNumber);
  if (typeof frameNumber !== 'undefined') {
    ref.referencedFrameNumber = frameNumber;
  }
  const segmentNumber = getReferenceValue(
    dataElements, sopItem, TagKeys.ReferencedSegmentNumber);
  if (typeof segmentNumber !== 'undefined') {
    ref.referencedSegmentNumber = segmentNumber;
  }

  return ref;
};

/**
 * Get a simple dicom element item from a reference object.
 *
 * @param {ImageReference} ref The reference object.
 * @returns {SimpleTagValues} The item as a list of (key, value) pairs.
 */
export function getDicomImageReferenceItem(ref) {
  // dicom item (tags are in group/element order)
  /** @type {SimpleTagValues} */
  const item = {};

  // the frame and segment numbers are part of the referenced SOP item
  if (typeof ref.referencedSOPSequence !== 'undefined') {
    const sopItem =
      getDicomSopInstanceReferenceItem(ref.referencedSOPSequence);
    if (typeof ref.referencedFrameNumber !== 'undefined') {
      sopItem.ReferencedFrameNumber = ref.referencedFrameNumber;
    }
    if (typeof ref.referencedSegmentNumber !== 'undefined') {
      sopItem.ReferencedSegmentNumber = ref.referencedSegmentNumber;
    }
    item.ReferencedSOPSequence = {
      value: [sopItem]
    };
  }

  // return
  return item;
}
