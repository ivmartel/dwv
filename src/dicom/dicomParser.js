import {
  Tag,
  getTransferSyntaxUIDTag,
  isSequenceDelimitationItemTag,
  isItemDelimitationItemTag,
  isAnyPixelDataTag,
  hasAnyPixelDataElement
} from './dicomTag.js';
import {getDicomTagInfo} from './dicomTagInfo.js';
import {
  is32bitVLVR,
  isCharSetStringVR,
  transferSyntaxes,
  transferSyntaxKeywords,
  vrTypes,
} from './dictionary.js';
import {
  safeGet,
  DataElement
} from './dataElement.js';
import {DataReader} from './dataReader.js';
import {logger} from '../utils/logger.js';

/**
 * @import {IntTypedArray, TypedArray} from '../math/types.js';
 */

/**
 * List of DICOM data elements indexed via a 8 character string formed from
 * the group and element numbers.
 *
 * @typedef {Record<string, DataElement>} DataElements
 */

/**
 * Get the version of the library.
 *
 * @returns {string} The version of the library.
 */
export function getDwvVersion() {
  return '0.39.0-beta.0';
}

/**
 * Pre-release tags, in increasing order, and their
 * Unique Identifier (UI) number.
 */
const preReleaseTags = [
  {tag: 'beta', uiNumber: '99'},
  {tag: 'rc', uiNumber: '98'}
];

/**
 * Get the version of the library as a Unique Identifier (UI),
 * meaning just numbers and dots.
 *
 * @returns {string} The UI version of the library.
 */
export function getDwvVersionUI() {
  // replace the pre-release tag with its number
  // (for ex '-beta' with '.99')
  let version = getDwvVersion();
  for (const item of preReleaseTags) {
    version = version.replace(`-${item.tag}`, `.${item.uiNumber}`);
  }
  return version;
}

/**
 * Get the dwv UID prefix.
 * Issued by Medical Connections Ltd (www.medicalconnections.co.uk)
 *   on 25/10/2017.
 *
 * @returns {string} The dwv UID prefix.
 */
export function getDwvUIDPrefix() {
  return '1.2.826.0.1.3680043.9.7278.1';
}

/**
 * Get the value of the ImplementationVersionName tag.
 *
 * @returns {string} The name.
 */
export function getImplementationVersionName() {
  return `DWV_${getDwvVersion()}`;
}

/**
 * Get the value of the ImplementationClassUID tag.
 *
 * @returns {string} The uid.
 */
export function getImplementationClassUID() {
  return `${getDwvUIDPrefix()}.${getDwvVersionUI()}`;
}

/**
 * Get the dwv version from the value of the
 *   ImplementationClassUID tag.
 *
 * @param {string} uid The uid.
 * @returns {string|undefined} The dwv version.
 */
export function getDwvVersionFromImplementationClassUID(uid) {
  let version;
  const dwvPrefix = getDwvUIDPrefix();
  if (uid.startsWith(dwvPrefix)) {
    // reverse getDwvVersionUI
    const parts = uid.substring(dwvPrefix.length + 1).split('.');
    version = parts.slice(0, 3).join('.');
    if (parts.length > 3) {
      const tagItem = preReleaseTags.find(
        (item) => item.uiNumber === parts[3]);
      const tag = typeof tagItem !== 'undefined' ? tagItem.tag : parts[3];
      version += `-${[tag].concat(parts.slice(4)).join('.')}`;
    }
  }
  return version;
}

/**
 * Split a string version into parts.
 * The input version follows a 'm.n.p[-tag.q]' version sheme (related
 *   to semantic versioning), tag being 'beta' or 'rc'.
 *
 * @param {string} version The version.
 * @returns {string[]} The splited version.
 */
function splitVersion(version) {
  const split = version.split('-');
  let versions = [];
  for (const s of split) {
    versions = versions.concat(s.split('.'));
  }
  return versions;
}

/**
 * Compare versions.
 * The input versions follow a 'm.n.p[-tag.q]' version sheme (related
 *   to semantic versioning), tag being 'beta' or 'rc'.
 *
 * @param {string} a The first version.
 * @param {string} b The second version.
 * @returns {number} >0 to sort a after b, <0 to sort a before b,
 *   0 to not change order.
 */
export function compareVersions(a, b) {
  let res = 0;
  const splitA = splitVersion(a);
  const splitB = splitVersion(b);
  for (let i = 0; i < 3; ++i) {
    res = parseInt(splitA[i], 10) - parseInt(splitB[i], 10);
    if (res !== 0) {
      break;
    }
  }
  // pre-release part
  if (res === 0) {
    const tagIndex = 3;
    const tagA = splitA[tagIndex];
    const tagB = splitB[tagIndex];
    if (typeof tagA === 'undefined' &&
      typeof tagB === 'undefined') {
      res = 0;
    } else if (typeof tagA === 'undefined' &&
      typeof tagB !== 'undefined') {
      res = 1;
    } else if (typeof tagA !== 'undefined' &&
      typeof tagB === 'undefined') {
      res = -1;
    } else {
      // tag order (beta < rc)
      const getTagOrder = function (tag) {
        return preReleaseTags.findIndex((item) => item.tag === tag);
      };
      res = getTagOrder(tagA) - getTagOrder(tagB);
      // tag number
      if (res === 0) {
        const numberIndex = 4;
        res = parseInt(splitA[numberIndex], 10) -
          parseInt(splitB[numberIndex], 10);
      }
    }
  }
  return res;
}

/**
 * Check if a version in inside bounds (bounds inclusives).
 * The input version follows a 'm.n.p[-tag.q]' version sheme (related
 *   to semantic versioning), tag being 'beta' or 'rc'.
 *
 * @param {string} version The version to check.
 * @param {string} min The minimum version.
 * @param {string} max The maximum version.
 * @returns {boolean} True if the version in inside the bounds.
 */
export function isVersionInBounds(version, min, max) {
  const compareMin = compareVersions(version, min);
  const compareMax = compareVersions(version, max);
  return compareMin >= 0 && compareMax <= 0;
}

/**
 * Check that an input buffer includes the DICOM prefix 'DICM'
 *   after the 128 bytes preamble.
 *
 * Ref: [DICOM File Meta]{@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part10/chapter_7.html#sect_7.1}.
 *
 * @param {ArrayBuffer} buffer The buffer to check.
 * @returns {boolean} True if the buffer includes the prefix.
 */
export function hasDicomPrefix(buffer) {
  // check size: typed array constructor will throw RangeError if
  // byteOffset + length * TypedArray.BYTES_PER_ELEMENT > buffer.byteLength
  if (buffer.byteLength < 132) {
    return false;
  }
  const prefixArray = new Uint8Array(buffer, 128, 4);
  const stringReducer = function (previous, current) {
    return previous + String.fromCharCode(current);
  };
  return prefixArray.reduce(stringReducer, '') === 'DICM';
}

/**
 * Clean string: remove null characters (padding) and trim.
 * Warning: no tests are done on the input, will fail if
 *   null or undefined or not string.
 *
 * @param {string} inputStr The string to clean.
 * @returns {string} The cleaned string.
 */
export function cleanString(inputStr) {
  // remove null characters (UI padding) and trim spaces
  return inputStr.replace(/\0/g, '').trim();
}

/**
 * Get the utfLabel (used by the TextDecoder) from a character set term.
 *
 * References:
 * - DICOM [Value Encoding]{@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/chapter_6.html},
 * - DICOM [Specific Character Set]{@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.12.html#sect_C.12.1.1.2},
 * - [TextDecoder#Parameters]{@link https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder/TextDecoder#Parameters}.
 *
 * @param {string} charSetTerm The DICOM character set.
 * @returns {string} The corresponding UTF label.
 */
function getUtfLabel(charSetTerm) {
  let label = 'utf-8';
  if (charSetTerm === 'ISO_IR 100') {
    label = 'iso-8859-1';
  } else if (charSetTerm === 'ISO_IR 101') {
    label = 'iso-8859-2';
  } else if (charSetTerm === 'ISO_IR 109') {
    label = 'iso-8859-3';
  } else if (charSetTerm === 'ISO_IR 110') {
    label = 'iso-8859-4';
  } else if (charSetTerm === 'ISO_IR 144') {
    label = 'iso-8859-5';
  } else if (charSetTerm === 'ISO_IR 127') {
    label = 'iso-8859-6';
  } else if (charSetTerm === 'ISO_IR 126') {
    label = 'iso-8859-7';
  } else if (charSetTerm === 'ISO_IR 138') {
    label = 'iso-8859-8';
  } else if (charSetTerm === 'ISO_IR 148') {
    label = 'iso-8859-9';
  } else if (charSetTerm === 'ISO_IR 13') {
    label = 'shift-jis';
  } else if (charSetTerm === 'ISO_IR 166') {
    label = 'iso-8859-11';
  } else if (charSetTerm === 'ISO 2022 IR 87') {
    label = 'iso-2022-jp';
  } else if (charSetTerm === 'ISO 2022 IR 149') {
    // not supported by TextDecoder as iso-2022-kr, use euc-kr
    // after removing the escape sequences (see removeEscapeSequences)
    label = 'euc-kr';
  } else if (charSetTerm === 'ISO 2022 IR 58') {
    // not supported by TextDecoder...
    //label = "iso-2022-cn";
  } else if (charSetTerm === 'ISO_IR 192') {
    label = 'utf-8';
  } else if (charSetTerm === 'GB18030') {
    label = 'gb18030';
  } else if (charSetTerm === 'GB2312') {
    label = 'gb2312';
  } else if (charSetTerm === 'GBK') {
    label = 'chinese';
  }
  return label;
}

/**
 * Remove the ISO 2022 escape sequences from a buffer:
 * ESC (0x1B), intermediate bytes (0x20-0x2F) and a final byte.
 * Needed for ISO 2022 IR 149 (Korean), where the escape sequence
 * only designates KS X 1001 to G1, so the rest decodes as EUC-KR.
 *
 * Ref: DICOM [Code Extensions]{@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/chapter_6.html#sect_6.1.2.5}.
 *
 * @param {Uint8Array} buffer The input buffer.
 * @returns {Uint8Array} The buffer without escape sequences.
 */
function removeEscapeSequences(buffer) {
  if (!buffer.includes(0x1b)) {
    return buffer;
  }
  const result = [];
  let i = 0;
  while (i < buffer.length) {
    if (buffer[i] === 0x1b) {
      ++i;
      // intermediate bytes
      while (i < buffer.length && buffer[i] >= 0x20 && buffer[i] <= 0x2f) {
        ++i;
      }
      // final byte
      ++i;
    } else {
      result.push(buffer[i]);
      ++i;
    }
  }
  return new Uint8Array(result);
}

/**
 * Default text decoder.
 */
class DefaultTextDecoder {
  /**
   * Decode an input string buffer.
   *
   * @param {Uint8Array} buffer The buffer to decode.
   * @returns {string} The decoded string.
   */
  decode(buffer) {
    let result = '';
    for (let i = 0, leni = buffer.length; i < leni; ++i) {
      result += String.fromCharCode(buffer[i]);
    }
    return result;
  }
}

/**
 * Get patient orientation label in the reverse direction.
 *
 * @param {string} ori Patient Orientation value.
 * @returns {string} Reverse Orientation Label.
 */
export function getReverseOrientation(ori) {
  if (!ori) {
    return null;
  }
  // reverse labels
  const rlabels = {
    L: 'R',
    R: 'L',
    A: 'P',
    P: 'A',
    H: 'F',
    F: 'H'
  };

  let rori = '';
  for (let n = 0; n < ori.length; n++) {
    const o = ori.substring(n, n + 1);
    const r = rlabels[o];
    if (r) {
      rori += r;
    }
  }
  // return
  return rori;
}

/**
 * Tell if a given syntax is an implicit one (element with no VR).
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if an implicit syntax.
 */
export function isImplicitTransferSyntax(syntax) {
  return syntax === transferSyntaxKeywords.ImplicitVRLittleEndian;
}

/**
 * Tell if a given syntax is a big endian syntax.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if a big endian syntax.
 */
export function isBigEndianTransferSyntax(syntax) {
  return syntax === transferSyntaxKeywords.ExplicitVRBigEndian;
}

/**
 * Tell if a given syntax is a JPEG baseline one.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if a jpeg baseline syntax.
 */
export function isJpegBaselineTransferSyntax(syntax) {
  return syntax === transferSyntaxKeywords.JPEGBaseline8Bit ||
    syntax === transferSyntaxKeywords.JPEGExtended12Bit;
}

/**
 * Tell if a given syntax is a JPEG Lossless one.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if a jpeg lossless syntax.
 */
export function isJpegLosslessTransferSyntax(syntax) {
  return syntax === transferSyntaxKeywords.JPEGLossless ||
    syntax === transferSyntaxKeywords.JPEGLosslessSV1;
}

/**
 * Tell if a given syntax is a JPEG 2000 one.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if a jpeg 2000 syntax.
 */
export function isJpeg2000TransferSyntax(syntax) {
  return syntax.match(/1.2.840.10008.1.2.4.9/) !== null;
}

/**
 * Tell if a given syntax is a RLE (Run-length encoding) one.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if a RLE syntax.
 */
function isRleTransferSyntax(syntax) {
  return syntax === transferSyntaxKeywords.RLELossless;
}

/**
 * Tell if a given syntax needs decompression.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {string|undefined} The name of the decompression algorithm.
 */
export function getSyntaxDecompressionName(syntax) {
  let algo;
  if (isJpeg2000TransferSyntax(syntax)) {
    algo = 'jpeg2000';
  } else if (isJpegBaselineTransferSyntax(syntax)) {
    algo = 'jpeg-baseline';
  } else if (isJpegLosslessTransferSyntax(syntax)) {
    algo = 'jpeg-lossless';
  } else if (isRleTransferSyntax(syntax)) {
    algo = 'rle';
  }
  return algo;
}

/**
 * Tell if a given syntax is supported for reading.
 *
 * @param {string} syntax The transfer syntax to test.
 * @returns {boolean} True if a supported syntax.
 */
function isReadSupportedTransferSyntax(syntax) {
  return (syntax === transferSyntaxKeywords.ImplicitVRLittleEndian ||
    syntax === transferSyntaxKeywords.ExplicitVRLittleEndian ||
    syntax === transferSyntaxKeywords.ExplicitVRBigEndian ||
    isJpegBaselineTransferSyntax(syntax) ||
    isJpegLosslessTransferSyntax(syntax) ||
    isJpeg2000TransferSyntax(syntax) ||
    isRleTransferSyntax(syntax));
}

/**
 * Get a transfer syntax name from its UID.
 *
 * @param {string} syntax The transfer syntax UID value.
 * @returns {string} The transfer syntax name.
 */
export function getTransferSyntaxName(syntax) {
  let name = 'Unknown';
  if (typeof transferSyntaxes[syntax] !== 'undefined') {
    name = transferSyntaxes[syntax];
  }
  return name;
}

/**
 * Guess the transfer syntax from the first data element.
 *
 * See {@link https://github.com/ivmartel/dwv/issues/188}
 *   (Allow to load DICOM with no DICM preamble) for more details.
 *
 * @param {DataElement} firstDataElement The first data element
 *   of the DICOM header.
 * @returns {DataElement} The transfer syntax data element.
 */
function guessTransferSyntax(firstDataElement) {
  const oEightGroupBigEndian = '0800';
  const oEightGroupLittleEndian = '0008';
  // check that group is 0008
  const group = firstDataElement.tag.getGroup();
  if (group !== oEightGroupBigEndian &&
    group !== oEightGroupLittleEndian) {
    throw new Error(
      'Not a valid DICOM file (invalid DICM word found' +
      ' and first element not in 0008 group)'
    );
  }
  // reasonable assumption: 2 uppercase characters => explicit vr
  const vr = firstDataElement.vr;
  const vr0 = vr.charCodeAt(0);
  const vr1 = vr.charCodeAt(1);
  const implicit = (vr0 >= 65 && vr0 <= 90 && vr1 >= 65 && vr1 <= 90)
    ? false : true;
  // guess transfer syntax
  let syntax;
  if (group === oEightGroupLittleEndian) {
    if (implicit) {
      syntax = transferSyntaxKeywords.ImplicitVRLittleEndian;
    } else {
      syntax = transferSyntaxKeywords.ExplicitVRLittleEndian;
    }
  } else if (implicit) {
    // ImplicitVRBigEndian: impossible
    throw new Error(
      'Not a valid DICOM file (no magic DICM word found' +
      'and implicit VR big endian detected)'
    );
  } else {
    syntax = transferSyntaxKeywords.ExplicitVRBigEndian;
  }
  // set transfer syntax data element
  const dataElement = new DataElement('UI');
  dataElement.tag = getTransferSyntaxUIDTag();
  dataElement.value = [syntax];
  dataElement.vl = dataElement.value[0].length;
  dataElement.startOffset = firstDataElement.startOffset;
  dataElement.endOffset = dataElement.startOffset + dataElement.vl;

  return dataElement;
}

/**
 * Get the appropriate TypedArray in function of arguments.
 *
 * @param {number} bitsAllocated The number of bites used to store
 *   the data: [8, 16, 32].
 * @param {number} pixelRepresentation The pixel representation,
 *   0:unsigned;1:signed.
 * @param {number} size The size of the new array.
 * @returns {IntTypedArray} The good typed array.
 */
export function getTypedArray(bitsAllocated, pixelRepresentation, size) {
  let res = null;
  try {
    if (bitsAllocated === 1 || bitsAllocated === 8) {
      if (pixelRepresentation === 0) {
        res = new Uint8Array(size);
      } else {
        res = new Int8Array(size);
      }
    } else if (bitsAllocated === 16) {
      if (pixelRepresentation === 0) {
        res = new Uint16Array(size);
      } else {
        res = new Int16Array(size);
      }
    } else if (bitsAllocated === 32) {
      if (pixelRepresentation === 0) {
        res = new Uint32Array(size);
      } else {
        res = new Int32Array(size);
      }
    }
  } catch (error) {
    logAllocationError(error, size);
  }
  return res;
}

/**
 * Get a new TypedArray of the same type as the input one
 *   (preserves float arrays, unlike `getTypedArray`).
 *
 * @param {TypedArray} array The model array.
 * @param {number} size The size of the new array.
 * @returns {TypedArray} The new array or null if the allocation failed.
 */
export function getTypedArrayLike(array, size) {
  let res = null;
  try {
    const ArrayConstructor =
      /** @type {function(new:TypedArray, number)} */ (array.constructor);
    res = new ArrayConstructor(size);
  } catch (error) {
    logAllocationError(error, size);
  }
  return res;
}

/**
 * Log a typed array allocation error.
 *
 * @param {Error} error The allocation error.
 * @param {number} size The size of the array.
 */
function logAllocationError(error, size) {
  if (error instanceof RangeError) {
    const powerOf2 = Math.floor(Math.log(size) / Math.log(2));
    logger.error(`Cannot allocate array of size: ${
      size } (>2^${powerOf2}).`);
  }
}

/**
 * Get the number of bytes occupied by a data element prefix,
 *   (without its value).
 *
 * WARNING: this is valid for tags with a VR, if not sure use
 *   the 'isTagWithVR' function first.
 *
 * Reference:
 * - [Data Element explicit]{@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/chapter_7.html#table_7.1-1},
 * - [Data Element implicit]{@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_7.5.2.html#table_7.5-1}.
 *
 * ```
 * | Tag | VR  | VL | Value |
 * | 4   | 2   | 2  | X     | -> regular explicit: 8 + X
 * | 4   | 2+2 | 4  | X     | -> 32bit VL: 12 + X
 *
 * | Tag | VL | Value |
 * | 4   | 4  | X     | -> implicit (32bit VL): 8 + X
 *
 * | Tag | Len | Value |
 * | 4   | 4   | X     | -> item: 8 + X
 * ```
 *
 * @param {string} vr The Value Representation of the element.
 * @param {boolean} isImplicit Does the data use implicit VR?
 * @returns {number} The size of the element prefix.
 */
export function getDataElementPrefixByteSize(vr, isImplicit) {
  return isImplicit ? 8 : is32bitVLVR(vr) ? 12 : 8;
}

/**
 * Is the input VR a known VR.
 *
 * @param {string} vr The vr to test.
 * @returns {boolean} True if known.
 */
function isKnownVR(vr) {
  const extraVrTypes = ['NONE', 'ox', 'xx', 'xs'];
  const knownTypes = Object.keys(vrTypes).concat(extraVrTypes);
  return knownTypes.includes(vr);
}

/**
 * Small list of used tag keys.
 */
const TagKeys = {
  FileMetaInformationGroupLength: '00020000',
  TransferSyntax: '00020010',
  SpecificCharacterSet: '00080005',
  Rows: '00280010',
  Columns: '00280011',
  SamplesPerPixel: '00280002',
  NumberOfFrames: '00280008',
  BitsAllocated: '00280100',
  PixelRepresentation: '00280103',
  PixelData: '7FE00010'
};

/**
 * DicomParser class.
 *
 * @example
 * import {DicomParser} from '//esm.sh/dwv';
 * // XMLHttpRequest onload callback
 * const onload = function (event) {
 *   // setup the dicom parser
 *   const dicomParser = new DicomParser();
 *   // parse the buffer
 *   dicomParser.parse(event.target.response);
 *   // get the dicom tags
 *   const tags = dicomParser.getDicomElements();
 *   // display the modality
 *   const div = document.getElementById('dwv');
 *   div.appendChild(document.createTextNode(
 *     'Modality: ' + tags['00080060'].value[0]
 *   ));
 * };
 * // DICOM file request
 * const request = new XMLHttpRequest();
 * const url = 'https://raw.githubusercontent.com/ivmartel/dwv/master/tests/data/bbmri-53323851.dcm';
 * request.open('GET', url);
 * request.responseType = 'arraybuffer';
 * request.onload = onload;
 * request.send();
 */
export class DicomParser {

  /**
   * The list of DICOM elements.
   *
   * @type {DataElements}
   */
  #dataElements = {};

  /**
   * Default character set (optional).
   *
   * @type {string}
   */
  #defaultCharacterSet;

  /**
   * Default text decoder.
   *
   * @type {DefaultTextDecoder}
   */
  #defaultTextDecoder = new DefaultTextDecoder();

  /**
   * Special text decoder.
   *
   * @type {DefaultTextDecoder|TextDecoder}
   */
  #textDecoder = this.#defaultTextDecoder;

  /**
   * Flag to remove escape sequences before decoding special strings.
   *
   * @type {boolean}
   */
  #removeEscapeSequences = false;

  /**
   * Decode an input string buffer using the default text decoder.
   *
   * @param {Uint8Array} buffer The buffer to decode.
   * @returns {string} The decoded string.
   */
  #decodeString(buffer) {
    return this.#defaultTextDecoder.decode(buffer);
  }

  /**
   * Decode an input string buffer using the 'special' text decoder.
   *
   * @param {Uint8Array} buffer The buffer to decode.
   * @returns {string} The decoded string.
   */
  #decodeSpecialString(buffer) {
    if (this.#removeEscapeSequences) {
      buffer = removeEscapeSequences(buffer);
    }
    return this.#textDecoder.decode(buffer);
  }

  /**
   * Get the default character set.
   *
   * @returns {string} The default character set.
   */
  getDefaultCharacterSet() {
    return this.#defaultCharacterSet;
  }

  /**
   * Set the default character set.
   *
   * @param {string} characterSet The input character set.
   */
  setDefaultCharacterSet(characterSet) {
    this.#defaultCharacterSet = characterSet;
  }

  /**
   * Set the text decoder character set.
   *
   * @param {string} characterSet The input character set.
   */
  setDecoderCharacterSet(characterSet) {
    /**
     * The text decoder.
     *
     * Ref: {@link https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder}.
     *
     * @external TextDecoder
     */
    this.#textDecoder = new TextDecoder(characterSet);
  }

  // not using type DataElements since the typedef is not exported with the API

  /**
   * Get the DICOM data elements.
   *
   * @returns {Record<string, DataElement>} The data elements.
   */
  getDicomElements() {
    return this.#dataElements;
  }

  /**
   * Safely get an elements' first value from the parsed elements.
   *
   * @param {string} key The tag key as for example '00100020'.
   * @returns {any|undefined} The elements' value or undefined.
   */
  safeGet(key) {
    return safeGet(this.#dataElements, key);
  }

  /**
   * Read a DICOM tag.
   *
   * @param {DataReader} reader The raw data reader.
   * @param {number} offset The offset where to start to read.
   * @returns {object} An object containing the tag and the end offset.
   */
  #readTag(reader, offset) {
    // group
    const group = reader.readHex(offset);
    offset += Uint16Array.BYTES_PER_ELEMENT;
    // element
    const element = reader.readHex(offset);
    offset += Uint16Array.BYTES_PER_ELEMENT;
    // return
    return {
      tag: new Tag(group, element),
      endOffset: offset
    };
  }

  /**
   * Read an item data element.
   *
   * @param {DataReader} reader The raw data reader.
   * @param {number} offset The offset where to start to read.
   * @param {boolean} implicit Is the DICOM VR implicit?
   * @returns {object} The item data as a list of data elements.
   */
  #readItemDataElement(reader, offset, implicit) {
    const itemData = {};

    // read the first item
    let item = this.#readDataElement(reader, offset, implicit);
    offset = item.endOffset;

    // exit if it is a sequence delimitation item
    if (isSequenceDelimitationItemTag(item.tag)) {
      return {
        data: itemData,
        endOffset: item.endOffset,
        isSeqDelim: true
      };
    }

    // store item (mainly to keep vl)
    itemData[item.tag.getKey()] = {
      tag: item.tag,
      vr: 'NONE',
      vl: item.vl,
      undefinedLength: item.undefinedLength
    };

    if (!item.undefinedLength) {
      // explicit VR item: read until the end offset
      const endOffset = offset;
      offset -= item.vl;
      while (offset < endOffset) {
        item = this.#readDataElement(reader, offset, implicit);
        offset = item.endOffset;
        itemData[item.tag.getKey()] = item;
      }
    } else {
      // implicit VR item: read until the item delimitation item
      let isItemDelim = false;
      while (!isItemDelim) {
        item = this.#readDataElement(reader, offset, implicit);
        offset = item.endOffset;
        isItemDelim = isItemDelimitationItemTag(item.tag);
        if (!isItemDelim) {
          itemData[item.tag.getKey()] = item;
        }
      }
    }

    return {
      data: itemData,
      endOffset: offset,
      isSeqDelim: false
    };
  }

  /**
   * Read the pixel item data element.
   * Ref: [Single frame fragments]{@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_A.4.html#table_A.4-1}.
   *
   * @param {DataReader} reader The raw data reader.
   * @param {number} offset The offset where to start to read.
   * @param {boolean} implicit Is the DICOM VR implicit?
   * @returns {object} The item data as an array of data elements.
   */
  #readPixelItemDataElement(
    reader, offset, implicit) {
    const itemData = [];

    // first item: basic offset table
    let item = this.#readDataElement(reader, offset, implicit);
    const offsetTableVl = item.vl;
    offset = item.endOffset;

    // read until the sequence delimitation item
    let isSeqDelim = false;
    while (!isSeqDelim) {
      item = this.#readDataElement(reader, offset, implicit);
      offset = item.endOffset;
      isSeqDelim = isSequenceDelimitationItemTag(item.tag);
      if (!isSeqDelim) {
        // force pixel item vr to OB
        item.vr = 'OB';
        itemData.push(item);
      }
    }

    return {
      data: itemData,
      endOffset: offset,
      offsetTableVl
    };
  }

  /**
   * Read a DICOM data element.
   *
   * Reference: [DICOM VRs]{@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_6.2.html#table_6.2-1}.
   *
   * @param {DataReader} reader The raw data reader.
   * @param {number} offset The offset where to start to read.
   * @param {boolean} implicit Is the DICOM VR implicit?
   * @param {Tag} [untilTag] Optional tag to stop the reading once reached,
   *   the returned element will only contain the tag.
   * @returns {DataElement} The data element.
   */
  #readDataElement(reader, offset, implicit, untilTag) {
    // Tag: group, element
    const readTagRes = this.#readTag(reader, offset);
    const tag = readTagRes.tag;

    if (typeof untilTag !== 'undefined' &&
      tag.equals(untilTag)) {
      const element = new DataElement('');
      element.tag = tag;
      return element;
    }

    offset = readTagRes.endOffset;

    // Value Representation (VR)
    let vr = 'NONE';
    let is32bitVL = true;
    if (tag.isWithVR()) {
      // implicit VR
      if (implicit) {
        vr = getDicomTagInfo(tag)?.getVr();
        if (typeof vr === 'undefined') {
          vr = 'UN';
        }
        is32bitVL = true;
      } else {
        vr = this.#decodeString(reader.readUint8Array(offset, 2));
        offset += 2 * Uint8Array.BYTES_PER_ELEMENT;
        is32bitVL = is32bitVLVR(vr);
        // reserved 2 bytes
        if (is32bitVL) {
          offset += 2 * Uint8Array.BYTES_PER_ELEMENT;
        }
      }
    }

    // check vr
    if (!isKnownVR(vr)) {
      logger.warn(`Unknown VR: ${ vr
      } (for tag ${tag.getKey()}), treating as 'UN'`);
      vr = 'UN';
    }

    // Value Length (VL)
    let vl;
    if (is32bitVL) {
      vl = reader.readUint32(offset);
      offset += Uint32Array.BYTES_PER_ELEMENT;
    } else {
      vl = reader.readUint16(offset);
      offset += Uint16Array.BYTES_PER_ELEMENT;
    }

    // check the value of VL
    let undefinedLength = false;
    if (vl === 0xffffffff) {
      undefinedLength = true;
      vl = 0;
    }

    // treat private tag with unknown VR and zero VL as a sequence (see #799)
    if (tag.isPrivate() && vr === 'UN' && vl === 0) {
      vr = 'SQ';
    }

    let startOffset = offset;
    let endOffset = startOffset + vl;

    // read sequence elements
    let data;
    if (isAnyPixelDataTag(tag) && undefinedLength) {
      // pixel data sequence (implicit)
      const pixItemData =
        this.#readPixelItemDataElement(reader, offset, implicit);
      offset = pixItemData.endOffset;
      startOffset += pixItemData.offsetTableVl;
      data = pixItemData.data;
      endOffset = offset;
      vl = offset - startOffset;
    } else if (vr === 'SQ') {
      // sequence
      data = [];
      let itemData;
      if (!undefinedLength) {
        if (vl !== 0) {
          // explicit VR sequence: read until the end offset
          const sqEndOffset = offset + vl;
          while (offset < sqEndOffset) {
            itemData = this.#readItemDataElement(reader, offset, implicit);
            data.push(itemData.data);
            offset = itemData.endOffset;
          }
          endOffset = offset;
          vl = offset - startOffset;
        }
      } else {
        // implicit VR sequence: read until the sequence delimitation item
        let isSeqDelim = false;
        while (!isSeqDelim) {
          itemData = this.#readItemDataElement(reader, offset, implicit);
          isSeqDelim = itemData.isSeqDelim;
          offset = itemData.endOffset;
          // do not store the delimitation item
          if (!isSeqDelim) {
            data.push(itemData.data);
          }
        }
        endOffset = offset;
        vl = offset - startOffset;
      }
    }

    // return
    const element = new DataElement(vr);
    element.tag = tag;
    element.vl = vl;
    element.startOffset = startOffset;
    element.endOffset = endOffset;
    // only set if true (only for sequences and items)
    if (undefinedLength) {
      element.undefinedLength = undefinedLength;
    }
    if (data) {
      element.items = data;
    }
    return element;
  }

  /**
   * Interpret the data of an element.
   *
   * @param {DataElement} element The data element.
   * @param {DataReader} reader The raw data reader.
   * @param {object} [pixelTags] Pixel data related tags.
   * @returns {object} The interpreted data.
   */
  #interpretElement(element, reader, pixelTags) {

    const tag = element.tag;
    const vl = element.vl;
    const vr = element.vr;
    const offset = element.startOffset;

    let bitsAllocated;
    let pixelRepresentation;
    if (typeof pixelTags !== 'undefined') {
      bitsAllocated = pixelTags.bitsAllocated;
      pixelRepresentation = pixelTags.pixelRepresentation;
    }

    // data
    let data;
    const vrType = vrTypes[vr];
    if (isAnyPixelDataTag(tag)) {
      if (element.undefinedLength) {
        // implicit pixel data sequence
        data = [];
        for (let j = 0; j < element.items.length; ++j) {
          data.push(this.#interpretElement(
            element.items[j], reader, pixelTags));
        }
        // remove non parsed items
        delete element.items;
      } else {
        // check bits allocated and VR
        // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_A.2.html
        if (bitsAllocated > 8 && vr === 'OB') {
          logger.warn(
            'Reading DICOM pixel data with bitsAllocated>8 and OB VR' +
            ', treating as OW'
          );
          element.vr = 'OW';
        }
        // read: float pixel data have dedicated tags, PixelData
        // is integer data
        data = [];
        const tagKey = tag.getKey();
        if (tagKey === '7FE00008') {
          // FloatPixelData
          data.push(reader.readFloat32Array(offset, vl));
        } else if (tagKey === '7FE00009') {
          // DoubleFloatPixelData
          data.push(reader.readFloat64Array(offset, vl));
        } else if (bitsAllocated === 1) {
          data.push(reader.readBinaryArray(
            offset, vl, pixelTags.imageBufferSize));
        } else if (bitsAllocated === 8) {
          // an odd number of values ends with a padding byte
          const expectedSize =
            pixelTags.imageBufferSize * pixelTags.samplesPerPixel;
          let size = vl;
          if (vl === expectedSize + 1) {
            size = expectedSize;
          }
          if (pixelRepresentation === 0) {
            data.push(reader.readUint8Array(offset, size));
          } else {
            data.push(reader.readInt8Array(offset, size));
          }
        } else if (bitsAllocated === 16) {
          if (pixelRepresentation === 0) {
            data.push(reader.readUint16Array(offset, vl));
          } else {
            data.push(reader.readInt16Array(offset, vl));
          }
        } else if (bitsAllocated === 32) {
          if (pixelRepresentation === 0) {
            data.push(reader.readUint32Array(offset, vl));
          } else {
            data.push(reader.readInt32Array(offset, vl));
          }
        } else {
          throw new Error(`Unsupported bits allocated: ${bitsAllocated}`);
        }
      }
    } else if (typeof vrType !== 'undefined') {
      if (vrType === 'Uint8') {
        data = reader.readUint8Array(offset, vl);
      } else if (vrType === 'Uint16') {
        data = reader.readUint16Array(offset, vl);
        // keep as binary for 'O*' VR
        if (vr[0] !== 'O') {
          data = Array.from(data);
        }
      } else if (vrType === 'Uint32') {
        data = reader.readUint32Array(offset, vl);
        // keep as binary for 'O*' VR
        if (vr[0] !== 'O') {
          data = Array.from(data);
        }
      } else if (vrType === 'Uint64') {
        data = reader.readUint64Array(offset, vl);
      } else if (vrType === 'Int16') {
        data = Array.from(reader.readInt16Array(offset, vl));
      } else if (vrType === 'Int32') {
        data = Array.from(reader.readInt32Array(offset, vl));
      } else if (vrType === 'Int64') {
        data = reader.readInt64Array(offset, vl);
      } else if (vrType === 'Float32') {
        data = reader.readFloat32Array(offset, vl);
        // keep as binary for 'O*' VR
        if (vr[0] !== 'O') {
          data = Array.from(data);
        }
      } else if (vrType === 'Float64') {
        data = reader.readFloat64Array(offset, vl);
        // keep as binary for 'O*' VR
        if (vr[0] !== 'O') {
          data = Array.from(data);
        }
      } else if (vrType === 'string') {
        const stream = reader.readUint8Array(offset, vl);
        if (isCharSetStringVR(vr)) {
          data = this.#decodeSpecialString(stream);
        } else {
          data = this.#decodeString(stream);
        }
        data = cleanString(data).split('\\');
      } else {
        throw new Error(`Unknown VR type: ${vrType}`);
      }
    } else if (vr === 'xx') {
      // US or OW
      data = Array.from(reader.readUint16Array(offset, vl));
    } else if (vr === 'ox') {
      // OB or OW
      if (bitsAllocated === 8) {
        if (pixelRepresentation === 0) {
          data = Array.from(reader.readUint8Array(offset, vl));
        } else {
          data = Array.from(reader.readInt8Array(offset, vl));
        }
      } else if (pixelRepresentation === 0) {
        data = Array.from(reader.readUint16Array(offset, vl));
      } else {
        data = Array.from(reader.readInt16Array(offset, vl));
      }
    } else if (vr === 'xs') {
      // (US or SS) or (US or SS or OW)
      if (pixelRepresentation === 0) {
        data = Array.from(reader.readUint16Array(offset, vl));
      } else {
        data = Array.from(reader.readInt16Array(offset, vl));
      }
    } else if (vr === 'AT') {
      // attribute
      const raw = reader.readUint16Array(offset, vl);
      data = [];
      for (let i = 0, leni = raw.length; i < leni; i += 2) {
        const stri = raw[i].toString(16);
        const stri1 = raw[i + 1].toString(16);
        let str = '(';
        str += '0000'.substring(0, 4 - stri.length) + stri.toUpperCase();
        str += ',';
        str += '0000'.substring(0, 4 - stri1.length) + stri1.toUpperCase();
        str += ')';
        data.push(str);
      }
    } else if (vr === 'SQ') {
      // sequence
      data = [];
      for (let k = 0; k < element.items.length; ++k) {
        const item = element.items[k];
        const itemData = {};
        const keys = Object.keys(item);
        let sqBitsAllocated = bitsAllocated;
        let sqPixelRepresentation = pixelRepresentation;
        for (let l = 0; l < keys.length; ++l) {
          // check if local bitsAllocated
          // (inside item loop to get interpreted value)
          let dataElement = item[TagKeys.BitsAllocated];
          if (typeof dataElement !== 'undefined' &&
            typeof dataElement.value !== 'undefined') {
            sqBitsAllocated = dataElement.value[0];
          }
          // check if local pixelRepresentation
          // (inside item loop to get interpreted value)
          dataElement = item[TagKeys.PixelRepresentation];
          if (typeof dataElement !== 'undefined' &&
            typeof dataElement.value !== 'undefined') {
            sqPixelRepresentation = dataElement.value[0];
          }
          const sqPixelTags = {
            bitsAllocated: sqBitsAllocated,
            pixelRepresentation: sqPixelRepresentation
          };
          const subElement = item[keys[l]];
          subElement.value = this.#interpretElement(
            subElement, reader, sqPixelTags);
          delete subElement.tag;
          delete subElement.vl;
          delete subElement.startOffset;
          delete subElement.endOffset;
          itemData[keys[l]] = subElement;
        }
        data.push(itemData);
      }
      // remove non parsed elements
      delete element.items;
    } else if (vr === 'NONE') {
      // no VR -> no data
      data = [];
    } else {
      logger.warn(`Unknown VR: ${ vr
      } (for tag ${element.tag.getKey()})`);
      // empty data...
      data = [];
    }

    return data;
  }

  /**
   * Interpret the data of a list of elements.
   *
   * @param {DataElements} elements A list of data elements.
   * @param {DataReader} reader The raw data reader.
   * @param {object} [pixelTags] Pixel data related tags.
   */
  #interpret(elements, reader, pixelTags) {

    const keys = Object.keys(elements);
    for (let i = 0; i < keys.length; ++i) {
      const element = elements[keys[i]];
      if (typeof element.value === 'undefined') {
        element.value = this.#interpretElement(
          element, reader, pixelTags);
      }
      // delete interpretation specific properties
      delete element.tag;
      delete element.vl;
      delete element.startOffset;
      delete element.endOffset;
    }
  }

  /**
   * Parse a DICOM buffer.
   * Fills in the member object 'dataElements'.
   *
   * @param {ArrayBuffer} buffer The input array buffer.
   * @param {Tag} [untilTag] Optional tag to stop the parsing once reached.
   */
  parse(buffer, untilTag) {
    let offset;
    let syntax;
    let dataElement;
    // default readers
    const metaReader = new DataReader(buffer);
    let dataReader = new DataReader(buffer);

    // 128 -> 132: magic word
    offset = 128;
    const magicword = this.#decodeString(metaReader.readUint8Array(offset, 4));
    offset += 4 * Uint8Array.BYTES_PER_ELEMENT;
    if (magicword === 'DICM') {
      // meta elements (explicit VR little endian)
      const firstTag = this.#readTag(metaReader, offset).tag;
      if (firstTag.getKey() === TagKeys.FileMetaInformationGroupLength) {
        // 0002, 0000: FileMetaInformationGroupLength (vr='UL')
        dataElement = this.#readDataElement(metaReader, offset, false);
        dataElement.value = this.#interpretElement(dataElement, metaReader);
        // increment offset
        offset = dataElement.endOffset;
        // store the data element
        this.#dataElements[dataElement.tag.getKey()] = dataElement;
        // get meta length
        const metaLength = dataElement.value[0];
        if (typeof metaLength !== 'number') {
          throw new Error(
            'Not a valid DICOM file (invalid FileMetaInformationGroupLength)'
          );
        }

        // meta elements
        const metaEnd = offset + metaLength;
        while (offset < metaEnd) {
          // get the data element
          dataElement = this.#readDataElement(metaReader, offset, false);
          offset = dataElement.endOffset;
          // store the data element
          this.#dataElements[dataElement.tag.getKey()] = dataElement;
        }
      } else {
        // missing group length (type 1 but sometimes omitted):
        // read the meta elements while their group is 0002
        logger.warn('Missing FileMetaInformationGroupLength, ' +
          'reading the meta elements by group.');
        const metaGroup = '0002';
        while (offset + 4 <= buffer.byteLength &&
          this.#readTag(metaReader, offset).tag.getGroup() === metaGroup) {
          // get the data element
          dataElement = this.#readDataElement(metaReader, offset, false);
          offset = dataElement.endOffset;
          // store the data element
          this.#dataElements[dataElement.tag.getKey()] = dataElement;
        }
      }

      // check the TransferSyntaxUID (has to be there!)
      dataElement = this.#dataElements[TagKeys.TransferSyntax];
      if (typeof dataElement === 'undefined') {
        throw new Error('Not a valid DICOM file (no TransferSyntaxUID found)');
      }
      dataElement.value = this.#interpretElement(dataElement, metaReader);
      syntax = dataElement.value[0];

    } else {
      logger.warn(`Invalid DICM prefix (${ magicword
      }), trying to guess tansfer syntax.`);
      // read first element
      dataElement = this.#readDataElement(dataReader, 0, false);
      // guess transfer syntax
      const tsElement = guessTransferSyntax(dataElement);
      // store
      this.#dataElements[tsElement.tag.getKey()] = tsElement;
      syntax = tsElement.value[0];
      // reset offset
      offset = 0;
    }

    // check transfer syntax support
    if (!isReadSupportedTransferSyntax(syntax)) {
      throw new Error(`Unsupported DICOM transfer syntax: '${ syntax
      }' (${getTransferSyntaxName(syntax)})`);
    }

    // set implicit flag
    let implicit = false;
    if (isImplicitTransferSyntax(syntax)) {
      implicit = true;
    }

    // Big Endian
    if (isBigEndianTransferSyntax(syntax)) {
      dataReader = new DataReader(buffer, false);
    }

    let reachedUntilTag = false;

    // DICOM data elements
    while (offset < buffer.byteLength) {
      // get the data element
      dataElement = this.#readDataElement(
        dataReader, offset, implicit, untilTag);
      // until tag
      if (typeof untilTag !== 'undefined' &&
        dataElement.tag.equals(untilTag)) {
        reachedUntilTag = true;
        break;
      }
      // increment offset
      offset = dataElement.endOffset;
      // store the data element
      const key = dataElement.tag.getKey();
      if (typeof this.#dataElements[key] === 'undefined') {
        this.#dataElements[key] = dataElement;
      } else {
        logger.warn(`Not saving duplicate tag: ${key}`);
      }
    }

    // safety checks...
    if (isNaN(offset)) {
      throw new Error('Problem while parsing, bad offset');
    }
    if (!reachedUntilTag && buffer.byteLength !== offset) {
      logger.warn(`Did not reach the end of the buffer: ${
        offset } != ${buffer.byteLength}`);
    }

    //-------------------------------------------------
    // values needed for data interpretation

    // pixel specific
    let pixelTags;
    if (hasAnyPixelDataElement(this.#dataElements)) {
      // PixelRepresentation 0->unsigned, 1->signed
      let pixelRepresentation;
      // only present for pixel data (not float)
      const pixelData = this.#dataElements[TagKeys.PixelData];
      if (typeof pixelData !== 'undefined') {
        dataElement = this.#dataElements[TagKeys.PixelRepresentation];
        if (typeof dataElement !== 'undefined') {
          dataElement.value = this.#interpretElement(dataElement, dataReader);
          pixelRepresentation = dataElement.value[0];
        } else {
          logger.warn(
            'Reading DICOM pixel data with default pixelRepresentation.');
          pixelRepresentation = 0;
        }
      }

      // BitsAllocated
      let bitsAllocated = 16;
      dataElement = this.#dataElements[TagKeys.BitsAllocated];
      if (typeof dataElement !== 'undefined') {
        dataElement.value = this.#interpretElement(dataElement, dataReader);
        bitsAllocated = dataElement.value[0];
      } else {
        logger.warn('Reading DICOM pixel data with default bitsAllocated.');
      }

      // NumberOfFrames
      let numberOfFrames = 1;
      dataElement = this.#dataElements[TagKeys.NumberOfFrames];
      if (typeof dataElement !== 'undefined') {
        dataElement.value = this.#interpretElement(dataElement, dataReader);
        numberOfFrames = parseInt(dataElement.value[0], 10);
      }

      // SamplesPerPixel
      let samplesPerPixel = 1;
      dataElement = this.#dataElements[TagKeys.SamplesPerPixel];
      if (typeof dataElement !== 'undefined') {
        dataElement.value = this.#interpretElement(dataElement, dataReader);
        samplesPerPixel = parseInt(dataElement.value[0], 10);
        if (isNaN(samplesPerPixel)) {
          samplesPerPixel = 1;
        }
      }

      pixelTags = {
        pixelRepresentation,
        bitsAllocated,
        numberOfFrames,
        samplesPerPixel,
        imageBufferSize: undefined
      };

      // image buffer size
      let rows;
      dataElement = this.#dataElements[TagKeys.Rows];
      if (typeof dataElement !== 'undefined') {
        dataElement.value = this.#interpretElement(dataElement, dataReader);
        rows = parseInt(dataElement.value[0], 10);
      }
      let cols;
      dataElement = this.#dataElements[TagKeys.Columns];
      if (typeof dataElement !== 'undefined') {
        dataElement.value = this.#interpretElement(dataElement, dataReader);
        cols = parseInt(dataElement.value[0], 10);
      }
      if (typeof rows !== 'undefined' &&
        typeof cols !== 'undefined') {
        pixelTags.imageBufferSize = rows * cols * numberOfFrames;
      }
    }

    // default character set
    if (typeof this.#defaultCharacterSet !== 'undefined') {
      this.setDecoderCharacterSet(this.#defaultCharacterSet);
    }

    // SpecificCharacterSet
    dataElement = this.#dataElements[TagKeys.SpecificCharacterSet];
    if (typeof dataElement !== 'undefined') {
      dataElement.value = this.#interpretElement(dataElement, dataReader);
      let charSetTerm;
      if (dataElement.value.length === 1) {
        charSetTerm = dataElement.value[0];
      } else {
        charSetTerm = dataElement.value[1];
        if (charSetTerm !== 'ISO 2022 IR 149') {
          logger.warn(`Unsupported character set with code extensions: '${
            charSetTerm }'.`);
        }
      }
      this.setDecoderCharacterSet(getUtfLabel(charSetTerm));
      this.#removeEscapeSequences = charSetTerm === 'ISO 2022 IR 149';
    }

    // interpret the dicom elements
    this.#interpret(this.#dataElements, dataReader, pixelTags);

    // handle fragmented pixel buffer
    // Reference: http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_8.2.html
    // (third note, "Depending on the transfer syntax...")
    dataElement = this.#dataElements[TagKeys.PixelData];
    if (typeof dataElement !== 'undefined') {
      if (dataElement.undefinedLength) {
        const numberOfFrames = pixelTags.numberOfFrames;
        const pixItems = dataElement.value;
        if (pixItems.length > 1 && pixItems.length > numberOfFrames) {
          // concatenate pixel data items
          // concat does not work on typed arrays
          //this.pixelBuffer = this.pixelBuffer.concat( dataElement.data );
          // manual concat...
          const nItemPerFrame = pixItems.length / numberOfFrames;
          const newPixItems = [];
          let index;
          for (let f = 0; f < numberOfFrames; ++f) {
            index = f * nItemPerFrame;
            // calculate the size of a frame
            let size = 0;
            for (let i = 0; i < nItemPerFrame; ++i) {
              size += pixItems[index + i].length;
            }
            // create new buffer
            const newBuffer = new pixItems[0].constructor(size);
            // fill new buffer
            let fragOffset = 0;
            for (let j = 0; j < nItemPerFrame; ++j) {
              newBuffer.set(pixItems[index + j], fragOffset);
              fragOffset += pixItems[index + j].length;
            }
            newPixItems[f] = newBuffer;
          }
          // store as pixel data
          dataElement.value = newPixItems;
        }
      }
    }
  }

} // class DicomParser
