import {toMaxLengthString} from '../math/number.js';
import {
  is32bitVLVR,
  isCharSetStringVR,
  vrTypes,
  tagGroups
} from './dictionary.js';
import {
  Tag,
  getTagFromKey,
  getItemTag,
  getItemDelimitationItemTag,
  getSequenceDelimitationItemTag,
  getFileMetaInformationGroupLengthTag,
  isAnyPixelDataTag,
  isItemTag,
  isItemDelimitationItemTag,
  tagCompareFunction
} from './dicomTag.js';
import {
  getDicomTagInfo,
  getDicomTagGroupName,
  getTagFromDictionary,
} from './dicomTagInfo.js';
import {
  getImplementationClassUID,
  getImplementationVersionName,
  isImplicitTransferSyntax,
  isBigEndianTransferSyntax,
  getDataElementPrefixByteSize,
  cleanString
} from './dicomParser.js';
import {DataElement} from './dataElement.js';
import {DataWriter} from './dataWriter.js';
import {DataReader} from './dataReader.js';
import {logger} from '../utils/logger.js';

/**
 * Writer rule actions.
 */
export const WriterRuleActions = {
  copy: 'copy',
  remove: 'remove',
  clear: 'clear',
  replace: 'replace'
};

/**
 * Writer rule.
 */
export class WriterRule {
  /**
   * Rule action, one of the `WriterRuleActions` values.
   *
   * @type {string}
   */
  action;
  /**
   * Optional value to use for replace action.
   * A single value or an array of values for multi-valued
   * elements (for example `['A', 'B']` or a list of sequence items).
   *
   * @type {any|undefined}
   */
  value;

  /**
   * @param {string} action The rule action, one of the
   *   `WriterRuleActions` values.
   */
  constructor(action) {
    this.action = action;
  }
}

/**
 * Possible writer actions.
 *
 * @type {Record<string, Function>}
 */
const writerActions = {
  [WriterRuleActions.copy](item) {
    return item;
  },
  [WriterRuleActions.remove]() {
    return null;
  },
  [WriterRuleActions.clear](item) {
    item.value = [];
    return item;
  },
  [WriterRuleActions.replace](item, value) {
    item.value = getRuleElementValue(value);
    return item;
  }
};

/**
 * Get the element value from a replace rule value: an array value is
 * used as the element value list, a single value is put in an array.
 * The value is cloned to not modify the rule value when writing.
 *
 * @param {any} value The rule value.
 * @returns {Array} The element value.
 */
function getRuleElementValue(value) {
  const clone = cloneRuleValue(value);
  return Array.isArray(clone) ? clone : [clone];
}

/**
 * Deep clone a writer rule value: arrays, typed arrays, data elements
 * and plain objects (for example sequence items) are cloned,
 * other values (strings, numbers, tags...) are returned as is.
 *
 * @param {any} value The value to clone.
 * @returns {any} The cloned value.
 */
function cloneRuleValue(value) {
  if (Array.isArray(value)) {
    return value.map(cloneRuleValue);
  }
  if (ArrayBuffer.isView(value) && !(value instanceof DataView)) {
    // typed array
    return /** @type {Uint8Array} */ (value).slice();
  }
  if (value instanceof DataElement ||
    (value !== null &&
      typeof value === 'object' &&
      Object.getPrototypeOf(value) === Object.prototype)) {
    const clone = value instanceof DataElement
      ? new DataElement(value.vr) : {};
    for (const key of Object.keys(value)) {
      clone[key] = cloneRuleValue(value[key]);
    }
    return clone;
  }
  return value;
}

/**
 * Get simple (non official) DICOM anonymisation rules.
 *
 * @returns {Record<string, WriterRule>} The rules.
 */
export function getDefaultAnonymisationRules() {
  return {
    default: {action: WriterRuleActions.copy, value: null},
    // PatientName
    '00100010': {action: WriterRuleActions.replace, value: 'Anonymized'}
  };
}

/**
 * Translate writer rules indexed by tag or group name into
 * rules indexed by tag or group key, as expected by the writer.
 * A group name is translated into all the groups that have it
 * (for example 'Curve' gives '5000', '5002'...).
 * Warning: group names are not defined by the DICOM standard, they come
 * from the GDCM group name list (see `tagGroups`), which does not cover
 * all groups. Prefer group keys.
 * Rules already indexed by key (or `default`) are kept as is and
 * take precedence over translated ones. Unknown names are dropped.
 *
 * @param {Record<string, WriterRule>} rules The name based rules.
 * @returns {Record<string, WriterRule>} The key based rules.
 */
export function translateWriterRules(rules) {
  /** @type {Record<string, WriterRule>} */
  const translated = {};
  /** @type {Record<string, WriterRule>} */
  const keyRules = {};
  for (const name of Object.keys(rules)) {
    const rule = rules[name];
    if (name === 'default') {
      keyRules[name] = rule;
      continue;
    }
    if (isWriterRuleKey(name)) {
      keyRules[normaliseWriterRuleKey(name)] = rule;
      continue;
    }
    // tag name
    const tag = getTagFromDictionary(name);
    if (typeof tag !== 'undefined') {
      translated[tag.getKey()] = rule;
      continue;
    }
    // group name
    const groups = Object.keys(tagGroups).filter(
      (group) => tagGroups[group] === name);
    if (groups.length !== 0) {
      for (const group of groups) {
        translated[group] = rule;
      }
      continue;
    }
    logger.warn(`Cannot translate unknown writer rule name: ${name}`);
  }
  return {...translated, ...keyRules};
}

/**
 * Check if a writer rule index is a tag key ('########')
 *   or a group key ('####'), possibly a range using 'x'
 *   as any hex digit (for example '60xx3000').
 *
 * @param {string} key The rule index.
 * @returns {boolean} True if the index is a tag or group key.
 */
function isWriterRuleKey(key) {
  return /^([0-9A-FX]{4}){1,2}$/i.test(key);
}

/**
 * Normalise a writer rule key: upper case hex digits
 *   and lower case 'x'.
 *
 * @param {string} key The rule key.
 * @returns {string} The normalised key.
 */
function normaliseWriterRuleKey(key) {
  return key.toUpperCase().replaceAll('X', 'x');
}

/**
 * Check if a writer rule key is a range (contains 'x').
 *
 * @param {string} key The rule key.
 * @returns {boolean} True if the key is a range.
 */
function isWriterRuleRange(key) {
  return key.toLowerCase().includes('x');
}

/**
 * Writer range rule.
 *
 * @typedef {object} WriterRangeRule
 * @property {string} range The normalised range key.
 * @property {WriterRule} rule The rule.
 */

/**
 * Get the range rules of a given key length, sorted by specificity:
 *   the ones with less 'x' first.
 *
 * @param {Record<string, WriterRule>} rules The rules.
 * @param {number} length The key length: 8 for tags, 4 for groups.
 * @returns {WriterRangeRule[]} The sorted range rules.
 */
function getWriterRangeRules(rules, length) {
  const countX = (str) => str.split('x').length - 1;
  return Object.keys(rules)
    .filter((key) => key.length === length &&
      isWriterRuleKey(key) &&
      isWriterRuleRange(key))
    .map((key) => ({range: normaliseWriterRuleKey(key), rule: rules[key]}))
    // stable sort: keeps input order for same specificity
    .sort((a, b) => countX(a.range) - countX(b.range));
}

/**
 * Find the first range rule matching a key.
 *
 * @param {WriterRangeRule[]} rangeRules The sorted range rules.
 * @param {string} key The tag or group key.
 * @returns {WriterRule|undefined} The matching rule if found.
 */
function findWriterRangeRule(rangeRules, key) {
  const match = (range) => {
    for (let i = 0; i < range.length; ++i) {
      if (range[i] !== 'x' && range[i] !== key[i]) {
        return false;
      }
    }
    return true;
  };
  return rangeRules.find((item) => match(item.range))?.rule;
}

/**
 * Get a new unique UID.
 *
 * The UID is a UUID derived UID: the '2.25' root followed by a
 *   39 digits random number (without leading zero), 44 characters
 *   in total. As for a UUID, the size of the random part makes
 *   the chance of a collision negligible, even across sessions.
 * The random digits are generated with `Math.random`: a UID needs
 *   to be unique, not unpredictable, and `Math.random` is available
 *   in any context (browser, secure or not, worker, node).
 *
 * Ref:
 * - {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/chapter_9.html},
 * - {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_B.2.html}.
 *
 * @returns {string} The UID.
 */
export function getUID() {
  // first digit: not zero
  let uid = `2.25.${Math.floor(1 + Math.random() * 9)}`;
  for (let i = 0; i < 38; ++i) {
    uid += Math.floor(Math.random() * 10);
  }
  return uid;
}

/**
 * Return true if the input number is even.
 *
 * @param {number} number The number to check.
 * @returns {boolean} True is the number is even.
 */
function isEven(number) {
  return number % 2 === 0;
}

/**
 * Is the input VR a VR that stores data in a typed array.
 * TODO: include ox and xs?
 *
 * @param {string} vr The element VR.
 * @returns {boolean} True if the VR is a typed array one.
 */
function isTypedArrayVr(vr) {
  const vrType = vrTypes[vr];
  return typeof vrType !== 'undefined' &&
    vrType !== 'string';
}

/**
 * Maximum length of a Decimal String (DS) value, in bytes.
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_6.2.html#table_6.2-1}.
 */
const DS_MAX_LENGTH = 16;

/**
 * Is the input VR a string VR.
 *
 * @param {string} vr The element VR.
 * @returns {boolean} True if the VR is a string one.
 */
function isStringVr(vr) {
  const vrType = vrTypes[vr];
  return typeof vrType !== 'undefined' &&
    vrType === 'string';
}

/**
 * Is the input VR a VR that could need padding.
 *
 * See {@link http://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_6.2.html}.
 *
 * @param {string} vr The element VR.
 * @returns {boolean} True if the VR needs padding.
 */
function isVrToPad(vr) {
  return isStringVr(vr) || vr === 'OB';
}

/**
 * Get the VR specific padding value.
 *
 * @param {string} vr The element VR.
 * @returns {string} The value used to pad.
 */
function getVrPad(vr) {
  let pad = '';
  if (isStringVr(vr)) {
    if (vr === 'UI') {
      pad = '\0';
    } else {
      pad = ' ';
    }
  }
  return pad;
}

/**
 * Push a value at the end of an input Uint8Array.
 *
 * @param {Array|Uint8Array} arr The input array.
 * @param {Array|Uint8Array} value The value to push.
 * @returns {Uint8Array} The new array.
 */
function uint8ArrayPush(arr, value) {
  const newArr = new Uint8Array(arr.length + value.length);
  newArr.set(arr);
  newArr.set(value, arr.length);
  return newArr;
}

/**
 * Get a VR to write in explicit VR for a dictionary pseudo VR
 * (xs, xx or ox), matching how the value is written.
 *
 * @param {string} vr The element VR.
 * @param {Array|ArrayBufferView} value The element value.
 * @param {number} [bitsAllocated] The bits allocated.
 * @returns {string} The VR to write.
 */
function getExplicitVr(vr, value, bitsAllocated) {
  if (vr === 'xs') {
    const isSigned = value instanceof Int16Array ||
      (Array.isArray(value) && value.some((item) => item < 0));
    return isSigned ? 'SS' : 'US';
  } else if (vr === 'xx') {
    return 'OW';
  } else if (vr === 'ox') {
    let is8bits = bitsAllocated === 8;
    if (ArrayBuffer.isView(value)) {
      is8bits = value instanceof Uint8Array || value instanceof Int8Array;
    }
    return is8bits ? 'OB' : 'OW';
  }
  return vr;
}

/**
 * Pad an input OB value.
 *
 * @param {Array|Uint8Array} value The input value.
 * @returns {Array|Uint8Array} The padded input.
 */
function padOBValue(value) {
  if (value !== null &&
    typeof value !== 'undefined' &&
    typeof value.length !== 'undefined') {
    // calculate size and pad if needed
    if (value.length !== 0 &&
      typeof value[0].length !== 'undefined') {
      // handle array of array
      let size = 0;
      for (const valueItem of value) {
        size += valueItem.length;
      }
      if (!isEven(size)) {
        value[value.length - 1] = uint8ArrayPush(
          value[value.length - 1], [0]);
      }
    } else if (!isEven(value.length)) {
      value = uint8ArrayPush(value, [0]);
    }
  } else {
    throw new Error('Cannot pad undefined or null OB value.');
  }
  // uint8ArrayPush may create a new array so we
  // need to return it
  return value;
}

/**
 * Helper method to flatten an array of typed arrays to 2D typed array.
 *
 * @param {Array} initialArray Array of typed arrays.
 * @returns {object} A typed array containing all values.
 */
function flattenArrayOfTypedArrays(initialArray) {
  // if this is not a array of arrays, just return the initial one
  if (typeof initialArray[0].length === 'undefined') {
    return initialArray;
  }
  // calculate full length
  let flattenendArrayLength = 0;
  for (const subArray of initialArray) {
    flattenendArrayLength += subArray.length;
  }
  // create flattened
  const flattenedArray = new initialArray[0].constructor(flattenendArrayLength);
  // fill it
  let offset = 0;
  for (const subArray of initialArray) {
    flattenedArray.set(subArray, offset);
    offset += subArray.length;
  }

  return flattenedArray;
}

/**
 * Default text encoder.
 */
class DefaultTextEncoder {
  /**
   * Encode an input string.
   *
   * @param {string} str The string to encode.
   * @returns {Uint8Array} The encoded string.
   */
  encode(str) {
    const result = new Uint8Array(str.length);
    for (let i = 0, leni = str.length; i < leni; ++i) {
      result[i] = str.charCodeAt(i);
    }
    return result;
  }
}

/**
 * Small list of used tag keys.
 */
const TagKeys = {
  TransferSyntax: '00020010',
  SpecificCharacterSet: '00080005',
  BitsAllocated: '00280100',
};

/**
 * DICOM writer.
 *
 * @example
 * import {DicomParser, DicomWriter} from '//esm.sh/dwv';
 * // add link to html
 * const link = document.createElement("a");
 * link.appendChild(document.createTextNode("download"));
 * const div = document.getElementById("dwv");
 * div.appendChild(link);
 * // XMLHttpRequest onload callback
 * const onload = function (event) {
 *   const parser = new DicomParser();
 *   parser.parse(event.target.response);
 *   // create writer
 *   const writer = new DicomWriter();
 *   // get buffer using default rules
 *   const dicomBuffer = writer.getBuffer(parser.getDicomElements());
 *   // create blob
 *   const blob = new Blob([dicomBuffer], {type: 'application/dicom'});
 *   // add blob to download link
 *   link.href = URL.createObjectURL(blob);
 *   link.download = "anonym.dcm";
 * };
 * // DICOM file request
 * const request = new XMLHttpRequest();
 * const url = 'https://raw.githubusercontent.com/ivmartel/dwv/master/tests/data/bbmri-53323851.dcm';
 * request.open('GET', url);
 * request.responseType = 'arraybuffer';
 * request.onload = onload;
 * request.send();
 */
export class DicomWriter {

  /**
   * Flag to use VR=UN for private sequences, default to false
   * (mainly used in tests).
   *
   * @type {boolean}
   */
  #useUnVrForPrivateSq = false;

  /**
   * Flag to activate or not the vr=UN tag check and fix
   * if present in the dictionary. Default to true.
   *
   * @type {boolean}
   */
  #fixUnknownVR = true;

  /**
   * Keys of the private tags (odd group number) to write, including
   * their private creators. If undefined (default), all private
   * tags are written. If defined, all other private tags are removed,
   * including the ones in sequence items, whatever the writing rules.
   *
   * @type {Set<string>|undefined}
   */
  #privateTagsWhitelist;

  /**
   * Default rules: just copy.
   *
   * @type {Record<string, WriterRule>}
   */
  #defaultRules = {
    default: {action: WriterRuleActions.copy, value: null}
  };

  /**
   * Writing rules.
   *
   * @type {Record<string, WriterRule>}
   */
  #rules = this.#defaultRules;

  /**
   * Tag range rules (for example '60xx3000'), sorted by specificity.
   *
   * @type {WriterRangeRule[]}
   */
  #tagRangeRules = [];

  /**
   * Group range rules (for example '60xx'), sorted by specificity.
   *
   * @type {WriterRangeRule[]}
   */
  #groupRangeRules = [];

  /**
   * List of compulsory tags keys.
   *
   * @type {string[]}
   */
  #compulsoryTags = [];

  /**
   * Default text encoder.
   *
   * @type {DefaultTextEncoder}
   */
  #defaultTextEncoder = new DefaultTextEncoder();

  /**
   * Special text encoder.
   *
   * @type {DefaultTextEncoder|TextEncoder}
   */
  #textEncoder = this.#defaultTextEncoder;

  /**
   * Set the use UN VR for private sequence flag.
   *
   * @param {boolean} flag True to use UN VR.
   */
  setUseUnVrForPrivateSq(flag) {
    this.#useUnVrForPrivateSq = flag;
  }

  /**
   * Set the vr=UN check and fix flag.
   *
   * @param {boolean} flag True to activate the check and fix.
   */
  setFixUnknownVR(flag) {
    this.#fixUnknownVR = flag;
  }

  /**
   * Set the list of private tags (odd group number) to write.
   * All other private tags are not written, including the ones
   * in sequence items. Takes precedence over the writing rules,
   * whitelisted tags still go through them.
   * The private creator of each whitelisted tag is also kept:
   * for example, whitelisting '0019100C' also keeps '00190010'.
   * Use an empty list to remove all private tags and undefined
   * to keep them all (default).
   *
   * @param {string[]|undefined} keys The list of private tag keys
   *   (as '########').
   */
  setPrivateTagsWhitelist(keys) {
    if (typeof keys === 'undefined') {
      this.#privateTagsWhitelist = undefined;
      return;
    }
    this.#privateTagsWhitelist = new Set();
    for (const key of keys) {
      this.#privateTagsWhitelist.add(key);
      // private data elements (gggg,xxee) with xx in [10,FF]
      // are reserved by the private creator (gggg,00xx)
      const tag = getTagFromKey(key);
      const element = tag.getElement();
      if (parseInt(element, 16) >= 0x1000) {
        this.#privateTagsWhitelist.add(
          `${tag.getGroup()}00${element.substring(0, 2)}`);
      }
    }
  }

  /**
   * Set the writing rules.
   * List of writer rules indexed by either `default`,
   *   tag key (for example '00100010') or group key (for example '0010').
   * Keys can be ranges using 'x' as any hex digit, as in the DICOM
   *   standard repeating groups notation: for example '60xx3000'
   *   (tag range) or '50xx' (group range). Note that 'x' matches any
   *   hex digit: '60xx' also matches odd (private) groups.
   * Each DICOM element will be checked to see if a rule is applicable.
   * First checked by tag key, tag range, group key and then group range,
   * if nothing is found the default rule is applied. If several ranges
   * match, the most specific one (with less 'x') is used, and, for same
   * specificity, the first one in the rules order.
   * Rules are also applied to the elements of sequence items.
   * Use `translateWriterRules` to convert tag or group name based rules.
   * Rules with an unknown action are ignored (with a warning), the
   * next matching rule is then used. If there is no valid default
   * rule, the default is to copy.
   *
   * @param {Record<string, WriterRule>} rules The input rules.
   * @param {boolean} [addMissingTags] If true, explicit tags that
   *   have replace rule and a value will be
   *   added if missing. Defaults to false.
   */
  setRules(rules, addMissingTags) {
    // warn about rules that will never apply
    const nonKeyIndices = Object.keys(rules).filter(
      (key) => key !== 'default' && !isWriterRuleKey(key));
    if (nonKeyIndices.length !== 0) {
      logger.warn(`Writer rules not indexed by tag or group key: ${
        nonKeyIndices.join(', ')} (they will be ignored, ` +
        'use translateWriterRules for name based rules)');
    }
    // remove rules with an unknown action
    const actions = Object.values(WriterRuleActions);
    /** @type {Record<string, WriterRule>} */
    const validRules = {};
    const unknownActionIndices = [];
    for (const key of Object.keys(rules)) {
      if (actions.includes(rules[key]?.action)) {
        validRules[key] = rules[key];
      } else {
        unknownActionIndices.push(key);
      }
    }
    if (unknownActionIndices.length !== 0) {
      logger.warn(`Writer rules with unknown action: ${
        unknownActionIndices.join(', ')} (they will be ignored, ` +
        `expected one of: ${actions.join(', ')})`);
    }
    rules = validRules;

    this.#rules = rules;
    this.#tagRangeRules = getWriterRangeRules(rules, 8);
    this.#groupRangeRules = getWriterRangeRules(rules, 4);

    // default compulsory list is empty
    this.#compulsoryTags = [];

    // use replace rule tags as compulsory tags
    if (addMissingTags) {
      const keys = Object.keys(rules);
      for (const key of keys) {
        const rule = rules[key];
        if (rule.action === WriterRuleActions.replace &&
          typeof rule.value !== 'undefined' &&
          rule.value !== null) {
          // only add tags that are in the dictionary
          if (key.length === 8 &&
            isWriterRuleKey(key) &&
            !isWriterRuleRange(key)) {
            const tagInfo = getDicomTagInfo(getTagFromKey(key));
            if (typeof tagInfo !== 'undefined') {
              this.#compulsoryTags.push(key);
            }
          }
        }
      }
    }
  }

  /**
   * Encode string data.
   *
   * @param {string} str The string to encode.
   * @returns {Uint8Array} The encoded string.
   */
  #encodeString(str) {
    return this.#defaultTextEncoder.encode(str);
  }

  /**
   * Encode data as a UTF-8.
   *
   * @param {string} str The string to write.
   * @returns {Uint8Array} The encoded string.
   */
  #encodeSpecialString(str) {
    return this.#textEncoder.encode(str);
  }

  /**
   * Use a TextEncoder instead of the default text decoder.
   */
  useSpecialTextEncoder() {
    /**
     * The text encoder.
     *
     * Ref: {@link https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder}.
     *
     * @external TextEncoder
     */
    this.#textEncoder = new TextEncoder();
  }

  /**
   * Get the element to write according to the class rules.
   * Priority order: tag key, tag range, group key, group range, default.
   * Non whitelisted private tags are removed if a whitelist
   * is set, whatever the rules.
   * For sequences, rules are also applied to the item elements.
   *
   * @param {DataElement} element The element to check.
   * @returns {DataElement|null} The element to write, can be null.
   */
  getElementToWrite(element) {
    // remove non whitelisted private tags
    if (typeof this.#privateTagsWhitelist !== 'undefined' &&
      element.tag.isPrivate() &&
      !this.#privateTagsWhitelist.has(element.tag.getKey())) {
      return null;
    }

    // apply rules:
    const key = element.tag.getKey();
    const group = element.tag.getGroup();
    // 1. tag
    let rule = this.#rules[key];
    if (typeof rule === 'undefined') {
      // 2. tag range
      rule = findWriterRangeRule(this.#tagRangeRules, key);
    }
    if (typeof rule === 'undefined') {
      // 3. group
      rule = this.#rules[group];
    }
    if (typeof rule === 'undefined') {
      // 4. group range
      rule = findWriterRangeRule(this.#groupRangeRules, group);
    }
    if (typeof rule === 'undefined') {
      // 5. default
      rule = this.#rules.default ?? this.#defaultRules.default;
    }
    // apply action on element
    const elementToWrite = writerActions[rule.action](element, rule.value);

    // apply rules to sequence items
    if (elementToWrite !== null &&
      elementToWrite.vr === 'SQ' &&
      Array.isArray(elementToWrite.value)) {
      elementToWrite.value = elementToWrite.value.map(
        (item) => this.#getItemToWrite(item));
    }

    return elementToWrite;
  }

  /**
   * Get the sequence item to write according to the class rules.
   *
   * @param {Record<string, DataElement>} item The sequence item.
   * @returns {Record<string, DataElement>} The item to write.
   */
  #getItemToWrite(item) {
    // check data
    if (item === null || typeof item !== 'object') {
      return item;
    }
    /** @type {Record<string, DataElement>} */
    const newItem = {};
    for (const key of Object.keys(item)) {
      const element = item[key];
      element.tag = getTagFromKey(key);
      // keep item tags as is
      if (isItemTag(element.tag)) {
        newItem[key] = element;
        continue;
      }
      const elementToWrite = this.getElementToWrite(element);
      if (elementToWrite !== null) {
        newItem[key] = elementToWrite;
      }
    }
    return newItem;
  }

  /**
   * Write a list of items.
   *
   * @param {DataWriter} writer The raw data writer.
   * @param {number} byteOffset The offset to start writing from.
   * @param {Array} items The list of items to write.
   * @param {boolean} isImplicit Is the DICOM VR implicit?
   * @param {number} [bitsAllocated] Bits allocated used for pixel data.
   * @returns {number} The new offset position.
   */
  #writeDataElementItems(
    writer, byteOffset, items, isImplicit, bitsAllocated) {

    const isItemTagWithNoVR = function (item) {
      return isItemTag(item.tag) && item.vr === 'NONE';
    };

    for (const item of items) {
      if (item.length === 0) {
        continue;
      }
      // possible local bitsAllocated (as in #setElementValue)
      let itemBitsAllocated = bitsAllocated;
      const bitsElement = item.find((subItem) =>
        subItem.tag.getKey() === TagKeys.BitsAllocated);
      if (typeof bitsElement !== 'undefined' &&
        typeof bitsElement.value !== 'undefined') {
        itemBitsAllocated = bitsElement.value[0];
      }
      // item element (create new to not modify original)
      let undefinedLength = false;
      const itemTag = item.find((subItem) => isItemTagWithNoVR(subItem));
      if (typeof itemTag !== 'undefined' &&
        typeof itemTag.undefinedLength !== 'undefined') {
        undefinedLength = itemTag.undefinedLength;
      }
      const itemElement = new DataElement('NONE');
      itemElement.vl = undefinedLength ? 0xffffffff : itemTag.vl,
      itemElement.tag = getItemTag();
      itemElement.value = [];
      byteOffset = this.#writeDataElement(
        writer, itemElement, byteOffset, isImplicit);
      // write rest
      for (const subItem of item) {
        if (!isItemTagWithNoVR(subItem) &&
          !isItemDelimitationItemTag(subItem.tag)) {
          byteOffset = this.#writeDataElement(
            writer, subItem, byteOffset, isImplicit, itemBitsAllocated);
        }
      }
      // item delimitation
      if (undefinedLength) {
        const itemDelimElement = new DataElement('NONE');
        itemDelimElement.vl = 0;
        itemDelimElement.tag = getItemDelimitationItemTag();
        itemDelimElement.value = [];
        byteOffset = this.#writeDataElement(
          writer, itemDelimElement, byteOffset, isImplicit);
      }
    }

    // return new offset
    return byteOffset;
  }

  /**
   * Write data with a specific Value Representation (VR).
   *
   * @param {DataWriter} writer The raw data writer.
   * @param {DataElement} element The element to write.
   * @param {number} byteOffset The offset to start writing from.
   * @param {Array|Uint8Array} value The array to write.
   * @param {boolean} isImplicit Is the DICOM VR implicit?
   * @param {number} [bitsAllocated] Bits allocated used for pixel data.
   * @returns {number} The new offset position.
   */
  #writeDataElementValue(
    writer, element, byteOffset, value, isImplicit, bitsAllocated) {

    const startOffset = byteOffset;

    if (element.vr === 'NONE') {
      // nothing to do!
    } else if (value instanceof Uint8Array) {
      // binary data
      if (typeof bitsAllocated !== 'undefined' && bitsAllocated === 1) {
        // padd if length is not a multiple of 8
        if (value.length % 8 !== 0) {
          logger.debug('Padding binary pixel data');
          const newSize = Math.ceil(value.length / 8) * 8;
          const padd = new Array(newSize - value.length);
          padd.fill(0);
          value = uint8ArrayPush(value, padd);
        }
        byteOffset = writer.writeBinaryArray(byteOffset, value);
      } else {
        byteOffset = writer.writeUint8Array(byteOffset, value);
      }
    } else if (value instanceof Int8Array) {
      byteOffset = writer.writeInt8Array(byteOffset, value);
    } else if (value instanceof Uint16Array) {
      byteOffset = writer.writeUint16Array(byteOffset, value);
    } else if (value instanceof Int16Array) {
      byteOffset = writer.writeInt16Array(byteOffset, value);
    } else if (value instanceof Uint32Array) {
      byteOffset = writer.writeUint32Array(byteOffset, value);
    } else if (value instanceof Int32Array) {
      byteOffset = writer.writeInt32Array(byteOffset, value);
    } else if (value instanceof Float32Array) {
      byteOffset = writer.writeFloat32Array(byteOffset, value);
    } else if (value instanceof Float64Array) {
      byteOffset = writer.writeFloat64Array(byteOffset, value);
    } else if (value instanceof BigUint64Array) {
      byteOffset = writer.writeUint64Array(byteOffset, value);
    } else if (value instanceof BigInt64Array) {
      byteOffset = writer.writeInt64Array(byteOffset, value);
    } else {
      // switch according to VR if input type is undefined
      const vrType = vrTypes[element.vr];
      if (typeof vrType !== 'undefined') {
        if (vrType === 'Uint8') {
          byteOffset = writer.writeUint8Array(byteOffset, value);
        } else if (vrType === 'Uint16') {
          byteOffset = writer.writeUint16Array(byteOffset, value);
        } else if (vrType === 'Int16') {
          byteOffset = writer.writeInt16Array(byteOffset, value);
        } else if (vrType === 'Uint32') {
          byteOffset = writer.writeUint32Array(byteOffset, value);
        } else if (vrType === 'Int32') {
          byteOffset = writer.writeInt32Array(byteOffset, value);
        } else if (vrType === 'Uint64') {
          byteOffset = writer.writeUint64Array(byteOffset, value);
        } else if (vrType === 'Int64') {
          byteOffset = writer.writeInt64Array(byteOffset, value);
        } else if (vrType === 'Float32') {
          byteOffset = writer.writeFloat32Array(byteOffset, value);
        } else if (vrType === 'Float64') {
          byteOffset = writer.writeFloat64Array(byteOffset, value);
        } else if (vrType === 'string') {
          byteOffset = writer.writeUint8Array(byteOffset, value);
        } else {
          throw new Error(`Unknown VR type: ${vrType}`);
        }
      } else if (element.vr === 'SQ') {
        byteOffset = this.#writeDataElementItems(
          writer, byteOffset, value, isImplicit, bitsAllocated);
      } else if (element.vr === 'AT') {
        for (const valueItem of value) {
          const hexString = String(valueItem);
          const hexString1 = hexString.substring(1, 5);
          const hexString2 = hexString.substring(6, 10);
          const dec1 = parseInt(hexString1, 16);
          const dec2 = parseInt(hexString2, 16);
          const atValue = [dec1, dec2];
          byteOffset = writer.writeUint16Array(byteOffset, atValue);
        }
      } else if (element.vr === 'xs' || element.vr === 'xx') {
        // TODO would be better to use pixelRepresentation in if
        if (value instanceof Int16Array) {
          byteOffset = writer.writeInt16Array(byteOffset, value);
        } else {
          byteOffset = writer.writeUint16Array(byteOffset, value);
        }
      } else if (element.vr === 'ox') {
        // as read by the parser
        if (bitsAllocated === 8) {
          byteOffset = writer.writeUint8Array(byteOffset, value);
        } else {
          byteOffset = writer.writeUint16Array(byteOffset, value);
        }
      } else {
        logger.warn(`Unknown VR: ${element.vr}`);
      }
    }

    if (element.vr !== 'SQ' && element.vr !== 'NONE') {
      const diff = byteOffset - startOffset;
      if (diff !== element.vl) {
        let message = `Offset difference and VL are not equal: ${
          diff } != ${element.vl}`;
        message += ' (';
        if (typeof element.tag !== 'undefined') {
          message += `${element.tag}, `;
        }
        message += `vr:${element.vr})`;
        logger.warn(message);
      }
    }

    // return new offset
    return byteOffset;
  }

  /**
   * Write a pixel data element.
   *
   * @param {DataWriter} writer The raw data writer.
   * @param {DataElement} element The element to write.
   * @param {number} byteOffset The offset to start writing from.
   * @param {Array} value The array to write.
   * @param {boolean} isImplicit Is the DICOM VR implicit?
   * @param {number} [bitsAllocated] Bits allocated used for pixel data.
   * @returns {number} The new offset position.
   */
  #writePixelDataElementValue(
    writer, element, byteOffset, value, isImplicit, bitsAllocated) {
    // undefined length flag
    let undefinedLength = false;
    if (typeof element.undefinedLength !== 'undefined') {
      undefinedLength = element.undefinedLength;
    }
    // explicit length
    if (!undefinedLength) {
      let finalValue = value[0];
      // flatten multi frame
      if (value.length > 1) {
        finalValue = flattenArrayOfTypedArrays(value);
      }
      // write
      byteOffset = this.#writeDataElementValue(
        writer, element, byteOffset, finalValue, isImplicit, bitsAllocated);
    } else {
      // pixel data as sequence
      const sqItem = [];
      // first item: basic offset table
      sqItem.push({
        tag: getItemTag(),
        vr: 'NONE',
        vl: 0,
        value: []
      });
      // data
      for (const valueItem of value) {
        sqItem.push({
          tag: getItemTag(),
          vr: element.vr,
          vl: valueItem.length,
          value: valueItem
        });
      }
      // write
      byteOffset = this.#writeDataElementItems(
        writer, byteOffset, [sqItem], isImplicit, bitsAllocated);
    }

    // return new offset
    return byteOffset;
  }

  /**
   * Write a data element.
   *
   * @param {DataWriter} writer The raw data writer.
   * @param {DataElement} element The DICOM data element to write.
   * @param {number} byteOffset The offset to start writing from.
   * @param {boolean} isImplicit Is the DICOM VR implicit?
   * @param {number} [bitsAllocated] Bits allocated used for pixel data.
   * @returns {number} The new offset position.
   */
  #writeDataElement(
    writer, element, byteOffset, isImplicit, bitsAllocated) {
    const isTagWithVR = element.tag.isWithVR();
    const is32bitVL = (isImplicit || !isTagWithVR)
      ? true : is32bitVLVR(element.vr);
    // group
    byteOffset = writer.writeHex(byteOffset, element.tag.getGroup());
    // element
    byteOffset = writer.writeHex(byteOffset, element.tag.getElement());
    // VR
    let vr = element.vr;
    // use VR=UN for private sequence
    if (this.#useUnVrForPrivateSq &&
      element.tag.isPrivate() &&
      vr === 'SQ') {
      logger.warn('Write element using VR=UN for private sequence.');
      vr = 'UN';
    }
    if (isTagWithVR && !isImplicit) {
      byteOffset = writer.writeUint8Array(byteOffset, this.#encodeString(vr));
      // reserved 2 bytes for 32bit VL
      if (is32bitVL) {
        byteOffset += 2;
      }
    }

    let undefinedLengthSequence = false;
    if (element.vr === 'SQ' ||
      isAnyPixelDataTag(element.tag)) {
      if (typeof element.undefinedLength !== 'undefined') {
        undefinedLengthSequence = element.undefinedLength;
      }
    }
    let undefinedLengthItem = false;
    if (isItemTag(element.tag)) {
      if (typeof element.undefinedLength !== 'undefined') {
        undefinedLengthItem = element.undefinedLength;
      }
    }

    // update vl for sequence or item with undefined length
    let vl = element.vl;
    if (undefinedLengthSequence || undefinedLengthItem) {
      vl = 0xffffffff;
    }
    // VL
    if (is32bitVL) {
      byteOffset = writer.writeUint32(byteOffset, vl);
    } else {
      byteOffset = writer.writeUint16(byteOffset, vl);
    }

    // value
    let value = element.value;
    // check value
    if (typeof value === 'undefined') {
      value = [];
    }
    // write
    if (isAnyPixelDataTag(element.tag)) {
      byteOffset = this.#writePixelDataElementValue(
        writer, element, byteOffset, value, isImplicit, bitsAllocated);
    } else {
      // plain array ox values are written according to bitsAllocated
      const isOxArray = element.vr === 'ox' && !ArrayBuffer.isView(value);
      byteOffset = this.#writeDataElementValue(
        writer, element, byteOffset, value, isImplicit,
        isOxArray || element.vr === 'SQ' ? bitsAllocated : undefined);
    }

    // sequence delimitation item for sequence with undefined length
    if (undefinedLengthSequence) {
      const seqDelimElement = new DataElement('NONE');
      seqDelimElement.vl = 0;
      seqDelimElement.tag = getSequenceDelimitationItemTag();
      seqDelimElement.value = [];
      byteOffset = this.#writeDataElement(
        writer, seqDelimElement, byteOffset, isImplicit);
    }

    // return new offset
    return byteOffset;
  }

  /**
   * Get the ArrayBuffer corresponding to input DICOM elements.
   *
   * @param {Record<string, DataElement>} dataElements The elements to write.
   * @returns {ArrayBuffer} The elements as a buffer.
   */
  getBuffer(dataElements) {
    // Transfer Syntax
    const syntax = dataElements[TagKeys.TransferSyntax].value[0];
    const isImplicit = isImplicitTransferSyntax(syntax);
    const isBigEndian = isBigEndianTransferSyntax(syntax);
    // Specific CharacterSet
    if (typeof dataElements[TagKeys.SpecificCharacterSet] !== 'undefined') {
      const oldscs = dataElements[TagKeys.SpecificCharacterSet].value[0];
      // force UTF-8 if not default character set
      if (typeof oldscs !== 'undefined' && oldscs !== 'ISO-IR 6') {
        logger.debug(`Change charset to UTF, was: ${oldscs}`);
        this.useSpecialTextEncoder();
        dataElements[TagKeys.SpecificCharacterSet].value = ['ISO_IR 192'];
      }
    }
    // Bits Allocated (for image data)
    let bitsAllocated;
    if (typeof dataElements[TagKeys.BitsAllocated] !== 'undefined') {
      bitsAllocated = dataElements[TagKeys.BitsAllocated].value[0];
    }

    // calculate buffer size and split elements (meta and non meta)
    let totalSize = 128 + 4; // DICM
    let localSize;
    const metaElements = [];
    const rawElements = [];
    let element;
    let groupName;
    let metaLength = 0;
    // FileMetaInformationGroupLength
    const fmiglTag = getFileMetaInformationGroupLengthTag();
    // FileMetaInformationVersion
    const fmivTag = new Tag('0002', '0001');
    // ImplementationClassUID
    const icUIDTag = new Tag('0002', '0012');
    // ImplementationVersionName
    const ivnTag = new Tag('0002', '0013');

    // missing tag list: start as a copy of compulsory
    const missingTags = this.#compulsoryTags.slice();

    // loop through elements to get the buffer size
    const keys = Object.keys(dataElements);
    for (const key of keys) {
      const originalElement = dataElements[key];
      originalElement.tag = getTagFromKey(key);
      element = this.getElementToWrite(originalElement);
      if (element !== null &&
        !fmiglTag.equals(element.tag) &&
        !fmivTag.equals(element.tag) &&
        !icUIDTag.equals(element.tag) &&
        !ivnTag.equals(element.tag)) {
        localSize = 0;

        // check if compulsory tag, if present remove from missing list
        const index = missingTags.indexOf(element.tag.getKey());
        if (index !== -1) {
          missingTags.splice(index, 1);
        }

        // XB7 2020-04-17
        // Check if UN can be converted to correct VR.
        // This check must be done BEFORE calculating totalSize,
        // otherwise there may be extra null bytes at the end of the file
        // (dcmdump may crash because of these bytes)
        if (this.#fixUnknownVR) {
          checkAndFixUnknownVR(element, !isBigEndian);
        }

        // update value and vl
        this.#setElementValue(
          element, element.value, isImplicit, bitsAllocated);

        // tag group name
        groupName = getDicomTagGroupName(element.tag);

        // prefix
        if (groupName === 'Meta Element') {
          localSize += getDataElementPrefixByteSize(element.vr, false);
        } else {
          localSize += getDataElementPrefixByteSize(
            element.vr, isImplicit);
        }

        // value
        localSize += element.vl;

        // sort elements
        if (groupName === 'Meta Element') {
          metaElements.push(element);
          metaLength += localSize;
        } else {
          rawElements.push(element);
        }

        // add to total size
        totalSize += localSize;
      }
    }

    // add compulsory tags to output data if not present
    for (const key of missingTags) {
      const tag = getTagFromKey(key);
      const tagInfo = getDicomTagInfo(tag);
      const dataElement = new DataElement(tagInfo?.getVr());
      dataElement.tag = tag;
      const value = getRuleElementValue(this.#rules[key].value);
      // add element
      let size = getDataElementPrefixByteSize(dataElement.vr, isImplicit);
      size += this.#setElementValue(dataElement, value, isImplicit);
      rawElements.push(dataElement);
      totalSize += size;
    }

    // FileMetaInformationVersion
    const fmiv = getDataElement('FileMetaInformationVersion');
    let fmivSize = getDataElementPrefixByteSize(fmiv.vr, false);
    fmivSize += this.#setElementValue(fmiv, [0, 1], false);
    metaElements.push(fmiv);
    metaLength += fmivSize;
    totalSize += fmivSize;
    // ImplementationClassUID
    const icUID = getDataElement('ImplementationClassUID');
    let icUIDSize = getDataElementPrefixByteSize(icUID.vr, false);
    const icUIDValue = getImplementationClassUID();
    icUIDSize += this.#setElementValue(icUID, [icUIDValue], false);
    metaElements.push(icUID);
    metaLength += icUIDSize;
    totalSize += icUIDSize;
    // ImplementationVersionName
    const ivn = getDataElement('ImplementationVersionName');
    let ivnSize = getDataElementPrefixByteSize(ivn.vr, false);
    const ivnValue = getImplementationVersionName();
    ivnSize += this.#setElementValue(ivn, [ivnValue], false);
    metaElements.push(ivn);
    metaLength += ivnSize;
    totalSize += ivnSize;

    // sort elements
    const elemSortFunc = function (a, b) {
      return tagCompareFunction(a.tag, b.tag);
    };
    metaElements.sort(elemSortFunc);
    rawElements.sort(elemSortFunc);

    // create the FileMetaInformationGroupLength element
    const fmigl = getDataElement('FileMetaInformationGroupLength');
    let fmiglSize = getDataElementPrefixByteSize(fmigl.vr, false);
    fmiglSize += this.#setElementValue(
      fmigl, new Uint32Array([metaLength]), false);
    totalSize += fmiglSize;

    // create buffer
    const buffer = new ArrayBuffer(totalSize);
    const metaWriter = new DataWriter(buffer);
    const dataWriter = new DataWriter(buffer, !isBigEndian);

    let offset = 128;
    // DICM
    offset = metaWriter.writeUint8Array(offset, this.#encodeString('DICM'));
    // FileMetaInformationGroupLength
    offset = this.#writeDataElement(metaWriter, fmigl, offset, false);
    // write meta
    for (const metaElement of metaElements) {
      offset = this.#writeDataElement(
        metaWriter, metaElement, offset, false);
    }

    // check meta position
    const preambleSize = 128 + 4;
    const metaOffset = preambleSize + fmiglSize + metaLength;
    if (offset !== metaOffset) {
      logger.warn(`Bad size calculation... meta offset: ${offset
      }, calculated size:${ metaOffset
      } (diff:${offset - metaOffset})`);
    }

    // write non meta
    for (const rawElement of rawElements) {
      offset = this.#writeDataElement(
        dataWriter, rawElement, offset, isImplicit, bitsAllocated);
    }

    // check final position
    if (offset !== totalSize) {
      logger.warn(`Bad size calculation... final offset: ${ offset
      }, calculated size:${ totalSize
      } (diff:${offset - totalSize})`);
    }
    // return
    return buffer;
  }

  /**
   * Set a DICOM element value according to its VR (Value Representation).
   *
   * @param {DataElement} element The DICOM element to set the value.
   * @param {object} value The value to set.
   * @param {boolean} isImplicit Does the data use implicit VR?
   * @param {number} [bitsAllocated] Bits allocated used for pixel data.
   * @returns {number} The total element size.
   */
  #setElementValue(
    element, value, isImplicit, bitsAllocated) {
    // byte size of the element
    let size = 0;
    // special sequence case
    if (element.vr === 'SQ') {

      if (value !== null && value !== 0) {
        const newItems = [];

        // explicit or undefined length sequence
        let undefinedLength = false;
        if (typeof element.undefinedLength !== 'undefined') {
          undefinedLength = element.undefinedLength;
          delete element.undefinedLength;
        }

        // items
        for (const valueItem of value) {
          const oldItemElements = valueItem;
          const newItemElements = [];
          let subSize = 0;

          // check data
          if (oldItemElements === null || oldItemElements === 0) {
            continue;
          }

          // possible local bitsAllocated
          let sqBitsAllocated = bitsAllocated;
          const dataElement = oldItemElements[TagKeys.BitsAllocated];
          if (typeof dataElement !== 'undefined' &&
            typeof dataElement.value !== 'undefined') {
            sqBitsAllocated = dataElement.value[0];
          }

          // elements
          const itemKeys = Object.keys(oldItemElements);
          for (const itemKey of itemKeys) {
            const subElement = oldItemElements[itemKey];
            subElement.tag = getTagFromKey(itemKey);

            if (isItemTag(subElement.tag)) {
              continue;
            }
            // set item value
            subSize += this.#setElementValue(
              subElement, subElement.value, isImplicit, sqBitsAllocated);
            newItemElements.push(subElement);
            // add prefix size
            subSize += getDataElementPrefixByteSize(
              subElement.vr, isImplicit);
          }

          // add item element (used to store its size)
          const itemElement = {
            tag: getItemTag(),
            vr: 'NONE',
            vl: subSize,
            value: []
          };
          if (undefinedLength) {
            itemElement.undefinedLength = undefinedLength;
          }
          newItemElements.push(itemElement);
          subSize += getDataElementPrefixByteSize(
            itemElement.vr, isImplicit);

          // add item delimitation size
          if (undefinedLength) {
            subSize += getDataElementPrefixByteSize(
              'NONE', isImplicit);
          }

          // sort
          const elemSortFunc = function (a, b) {
            return tagCompareFunction(a.tag, b.tag);
          };
          newItemElements.sort(elemSortFunc);

          size += subSize;
          newItems.push(newItemElements);
        }

        // add sequence delimitation size
        if (undefinedLength) {
          size += getDataElementPrefixByteSize('NONE', isImplicit);
        }

        // update sequence element
        element.value = newItems;
        element.vl = size;
        if (undefinedLength) {
          element.undefinedLength = undefinedLength;
        }
      }
    } else {
      // dictionary pseudo VRs are not valid in explicit VR
      if (!isImplicit) {
        element.vr = getExplicitVr(element.vr, value, bitsAllocated);
      }
      // pad if necessary
      if (isVrToPad(element.vr)) {
        const padStr = getVrPad(element.vr);
        // encode string
        // TODO: not sure for UN...
        if (isStringVr(element.vr)) {
          if (element.vr === 'DS') {
            value = value.map(function (item) {
              return typeof item === 'undefined' || item === null
                ? item : toMaxLengthString(item, DS_MAX_LENGTH);
            });
          }
          let pad;
          if (isCharSetStringVR(element.vr)) {
            value = this.#encodeSpecialString(value.join('\\'));
            pad = this.#encodeSpecialString(padStr);
          } else {
            value = this.#encodeString(value.join('\\'));
            pad = this.#encodeString(padStr);
          }
          if (!isEven(value.length)) {
            value = uint8ArrayPush(value, pad);
          }
        } else if (element.vr === 'OB') {
          value = padOBValue(value);
        }
      }

      // calculate byte size
      if (element.vr === 'AT') {
        size = 4 * value.length;
      } else if (element.vr === 'xs' || element.vr === 'xx') {
        size = value.length * Uint16Array.BYTES_PER_ELEMENT;
      } else if (element.vr === 'ox' && !isAnyPixelDataTag(element.tag)) {
        // as written by #writeDataElementValue
        if (ArrayBuffer.isView(value)) {
          size = value.byteLength;
        } else if (bitsAllocated === 8) {
          size = value.length;
        } else {
          size = value.length * Uint16Array.BYTES_PER_ELEMENT;
        }
        // even length
        if (!isEven(size)) {
          value = padOBValue(value);
          ++size;
        }
      } else if (isTypedArrayVr(element.vr) || element.vr === 'ox') {
        if (isAnyPixelDataTag(element.tag) &&
          Array.isArray(value)) {
          size = 0;
          for (const valueItem of value) {
            size += valueItem.length;
          }
        } else {
          size = value.length;
        }

        // convert size to bytes
        const vrType = vrTypes[element.vr];
        if (isAnyPixelDataTag(element.tag) || element.vr === 'ox') {
          if (element.undefinedLength) {
            const itemPrefixSize =
              getDataElementPrefixByteSize('NONE', isImplicit);
            // offset table
            size += itemPrefixSize;
            // pixel items
            size += itemPrefixSize * value.length;
            // add sequence delimitation size
            size += itemPrefixSize;
          } else if (typeof bitsAllocated !== 'undefined') {
            // use bitsAllocated for pixel data
            // no need to multiply for 8 bits
            if (bitsAllocated === 1) {
              // binary data
              // (ceil to get integer)
              size = Math.ceil(size / 8);
            } else if (bitsAllocated === 16) {
              size *= Uint16Array.BYTES_PER_ELEMENT;
            } else if (bitsAllocated === 32) {
              size *= Uint32Array.BYTES_PER_ELEMENT;
            } else if (bitsAllocated === 64) {
              size *= Float64Array.BYTES_PER_ELEMENT;
            }
          }
        } else if (typeof vrType !== 'undefined') {
          const bpe = getBpeForVrType(vrType);
          if (typeof bpe !== 'undefined') {
            size *= bpe;
          } else {
            throw new Error(`Unknown bytes per element for VR type: ${vrType}`);
          }
        } else {
          throw new Error(`Unsupported element: ${element.vr}`);
        }
      } else {
        size = value.length;
      }

      element.value = value;
      element.vl = size;
    }

    // return the size of that data
    return size;
  }

} // class DicomWriter

/**
 * Fix for broken DICOM elements: replace "UN" with correct VR if the
 * element exists in dictionary.
 *
 * @param {DataElement} element The DICOM element.
 * @param {boolean} [isLittleEndian] Flag to tell if the data is little
 *   or big endian (default: true).
 */
function checkAndFixUnknownVR(element, isLittleEndian) {
  if (element.vr === 'UN') {
    const dictVr = getDicomTagInfo(element.tag)?.getVr();
    if (typeof dictVr !== 'undefined' && element.vr !== dictVr) {
      element.vr = dictVr;
      // cast typed array value from Uint8 to vr type
      const vrType = vrTypes[element.vr];
      if (vrType === 'string') {
        // decode the raw bytes as the parser does for string VRs
        if (element.value instanceof Uint8Array) {
          let str = '';
          for (const byte of element.value) {
            str += String.fromCharCode(byte);
          }
          element.value = cleanString(str).split('\\');
        }
      } else if (typeof vrType !== 'undefined' &&
        vrType !== 'Uint8') {
        const data = getUint8ToVrValue(
          element.value, element.vr, isLittleEndian);
        if (typeof data !== 'undefined') {
          element.value = data;
        }
      }
      logger.info(`Element ${ element.tag.getGroup()
      } ${ element.tag.getElement()
      } VR changed from UN to ${element.vr}`);
    }
  }
}

/**
 * Get the casted typed array value from Uint8 to vr type.
 *
 * @param {object} value The value to cast.
 * @param {string} vr The DICOM element VR.
 * @param {boolean} [isLittleEndian] Flag to tell if the data is little
 *   or big endian (default: true).
 * @returns {object} The element value casted to the vr type.
 */
function getUint8ToVrValue(value, vr, isLittleEndian) {
  let data;
  if (typeof value.buffer === 'undefined') {
    return data;
  }
  const reader = new DataReader(value.buffer, isLittleEndian);
  const offset = value.byteOffset;
  const vl = value.length; // size before cast
  const vrType = vrTypes[vr];
  if (vrType === 'Uint16') {
    data = reader.readUint16Array(offset, vl);
  } else if (vrType === 'Uint32') {
    data = reader.readUint32Array(offset, vl);
  } else if (vrType === 'Uint64') {
    data = reader.readUint64Array(offset, vl);
  } else if (vrType === 'Int16') {
    data = Array.from(reader.readInt16Array(offset, vl));
  } else if (vrType === 'Int32') {
    data = Array.from(reader.readInt32Array(offset, vl));
  } else if (vrType === 'Int64') {
    data = reader.readInt64Array(offset, vl);
  } else if (vrType === 'Float32') {
    data = Array.from(reader.readFloat32Array(offset, vl));
  } else if (vrType === 'Float64') {
    data = Array.from(reader.readFloat64Array(offset, vl));
  }
  return data;
}

/**
 * Get a DICOM element from its tag name (value set separatly).
 *
 * @param {string} tagName The string tag name.
 * @returns {DataElement} The DICOM element.
 */
function getDataElement(tagName) {
  const tag = getTagFromDictionary(tagName);
  const tagInfo = getDicomTagInfo(tag);
  const element = new DataElement(tagInfo?.getVr());
  element.tag = tag;
  return element;
}

/**
 * Get the number of bytes per element for a given VR type.
 *
 * @param {string} vrType The VR type as defined in the dictionary.
 * @returns {number} The bytes per element.
 */
function getBpeForVrType(vrType) {
  let bpe;
  if (vrType === 'Uint8') {
    bpe = Uint8Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Uint16') {
    bpe = Uint16Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Int16') {
    bpe = Int16Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Uint32') {
    bpe = Uint32Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Int32') {
    bpe = Int32Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Float32') {
    bpe = Float32Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Float64') {
    bpe = Float64Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Uint64') {
    bpe = BigUint64Array.BYTES_PER_ELEMENT;
  } else if (vrType === 'Int64') {
    bpe = BigInt64Array.BYTES_PER_ELEMENT;
  }
  return bpe;
}

