// @vitest-environment jsdom
import {describe, test, assert, vi} from 'vitest';
import {DicomParser} from '../../src/dicom/dicomParser.js';
import {DataElement} from '../../src/dicom/dataElement.js';
import {getTagFromKey} from '../../src/dicom/dicomTag.js';
import {
  DicomWriter,
  WriterRuleActions,
  getUID,
  translateWriterRules
} from '../../src/dicom/dicomWriter.js';
import {logger} from '../../src/utils/logger.js';
import {
  getTagFromDictionary,
} from '../../src/dicom/dicomTagInfo.js';
import {
  dictionary,
  transferSyntaxKeywords
} from '../../src/dicom/dictionary.js';
import {generateSliceBuffers} from '../../dev/dicom/dicomGenerator.js';
import {
  getStructureElementsList,
  singleSliceStructure
} from '../../dev/dicom/dataStructures.js';
import {b64urlToArrayBuffer} from './utils.js';

/**
 * @import {WriterRule} from '../../src/dicom/dicomWriter.js';
 */

// test data
import multiframeTest from '/tests/data/multiframe-test1.dcm?inline';
import dwvTestAnonymise from '/tests/data/dwv-test-anonymise.dcm?inline';
import syntheticImgData from '/tests/data/synthetic-img.json';
import syntheticSegData from '/tests/data/synthetic-seg.json';
import syntheticRtssData from '/tests/data/synthetic-rtss.json';
import syntheticKosData from '/tests/data/synthetic-kos.json';
import syntheticSrData from '/tests/data/synthetic-sr.json';

// this suite iterates over all synthetic entries regardless of modality
const syntheticData = [
  ...syntheticImgData,
  ...syntheticSegData,
  ...syntheticRtssData,
  ...syntheticKosData,
  ...syntheticSrData
];

/**
 * @file Tests for the 'dicom/dicomWriter.js' file.
 */

describe('dicom', () => {

  /**
   * Tests {@link getUID}.
   */
  test('getUID', () => {
    // UUID derived UID: 2.25 root and 39 digits without leading zero
    const uid = getUID();
    assert.match(uid, /^2\.25\.[1-9]\d{38}$/, 'uid format');
    assert.equal(uid.length, 44, 'uid length');

    // consecutive are different
    assert.notEqual(getUID(), getUID(), 'consecutive getUID');

    // no duplicates in a batch
    const nUids = 10000;
    const uids = new Set();
    for (let i = 0; i < nUids; ++i) {
      uids.add(getUID());
    }
    assert.equal(uids.size, nUids, 'no duplicates');
  });

  /**
   * Tests for {@link DicomWriter} using multiframe DICOM data.
   * Using remote file for CI integration.
   */
  test('Write multiframe - #DWV-REQ-IO-05-001 Write DICOM file',
    () => {
      // parse DICOM
      let dicomParser = new DicomParser();
      dicomParser.parse(b64urlToArrayBuffer(multiframeTest));

      const numCols = 256;
      const numRows = 256;
      const numFrames = 16;
      const bufferSize = numCols * numRows * numFrames;

      // raw tags
      let rawTags = dicomParser.getDicomElements();
      // check values
      assert.equal(rawTags['00280008'].value[0], numFrames, 'Number of frames');
      assert.equal(rawTags['00280011'].value[0], numCols, 'Number of columns');
      assert.equal(rawTags['00280010'].value[0], numRows, 'Number of rows');
      // length of value array for pixel data
      assert.equal(
        rawTags['7FE00010'].value[0].length,
        bufferSize,
        'Length of value array for pixel data');

      const dicomWriter = new DicomWriter();
      const buffer = dicomWriter.getBuffer(rawTags);

      dicomParser = new DicomParser();
      dicomParser.parse(buffer);

      rawTags = dicomParser.getDicomElements();

      // check values
      assert.equal(rawTags['00280008'].value[0], numFrames, 'Number of frames');
      assert.equal(rawTags['00280011'].value[0], numCols, 'Number of columns');
      assert.equal(rawTags['00280010'].value[0], numRows, 'Number of rows');
      // length of value array for pixel data
      assert.equal(
        rawTags['7FE00010'].value[0].length,
        bufferSize,
        'Length of value array for pixel data');
    }
  );

  /**
   * Tests for {@link DicomWriter} anomnymisation.
   * Using remote file for CI integration.
   */
  test('Write anonymised - #DWV-REQ-IO-05-002 Write anonymised DICOM file',
    () => {
      // parse DICOM
      let dicomParser = new DicomParser();
      dicomParser.parse(b64urlToArrayBuffer(dwvTestAnonymise));

      const patientsNameAnonymised = 'anonymise-name';
      const patientsIdAnonymised = 'anonymise-id';
      // rules with different levels: tag key and group key
      const rules = {
        default: {
          action: 'copy',
          value: null
        },
        '00100010': {
          action: 'replace',
          value: patientsNameAnonymised
        },
        '00100020': {
          action: 'replace',
          value: patientsIdAnonymised
        },
        '0010': {
          action: 'remove',
          value: null
        }
      };

      const patientsName = 'dwv^PatientName';
      const patientID = 'dwv-patient-id123';
      const patientsBirthDate = '19830101';
      const patientsSex = 'M';

      // raw tags
      let rawTags = dicomParser.getDicomElements();
      // check values
      assert.equal(
        rawTags['00100010'].value[0].trim(),
        patientsName,
        'patientsName #0');
      assert.equal(
        rawTags['00100020'].value[0].trim(),
        patientID,
        'patientID #0');
      assert.equal(
        rawTags['00100030'].value[0].trim(),
        patientsBirthDate,
        'patientsBirthDate #0');
      assert.equal(
        rawTags['00100040'].value[0].trim(),
        patientsSex,
        'patientsSex #0');
      assert.notOk(rawTags['00104000'], 'patientsComments #0');

      // write buffer
      const dicomWriter = new DicomWriter();
      dicomWriter.setRules(rules);
      const buffer = dicomWriter.getBuffer(rawTags);
      // parse new buffer
      dicomParser = new DicomParser();
      dicomParser.parse(buffer);
      rawTags = dicomParser.getDicomElements();

      // check values
      assert.equal(
        rawTags['00100010'].value[0],
        patientsNameAnonymised,
        'patientName #1');
      assert.equal(
        rawTags['00100020'].value[0],
        patientsIdAnonymised,
        'patientID #1');
      assert.notOk(rawTags['00100030'], 'patientsBirthDate #1');
      assert.notOk(rawTags['00100040'], 'patientsSex #1');
      assert.notOk(rawTags['00104000'], 'patientsComments #1');
    }
  );

  /**
   * Tests for {@link DicomWriter} private tags removal.
   */
  test('Write remove private tags', () => {
    /**
     * Get a LO data element.
     *
     * @param {string} value The element value.
     * @returns {DataElement} The data element.
     */
    const getLoElement = function (value) {
      const element = new DataElement('LO');
      element.value = [value];
      return element;
    };
    /**
     * Get the parsed elements of the test file with added private tags.
     *
     * @returns {Record<string, DataElement>} The data elements.
     */
    const getElements = function () {
      const parser = new DicomParser();
      parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
      const elements = parser.getDicomElements();
      // top level private tags
      elements['00090010'] = getLoElement('DWV_TEST');
      elements['00091001'] = getLoElement('private-top');
      // private tags in ReferencedImageSequence item
      const item = elements['00081140'].value[0];
      item['00110010'] = getLoElement('DWV_TEST');
      item['00111001'] = getLoElement('private-seq');
      return elements;
    };
    /**
     * Write and re-parse elements.
     *
     * @param {DicomWriter} writer The writer.
     * @returns {Record<string, DataElement>} The parsed elements.
     */
    const writeAndParse = function (writer) {
      const parser = new DicomParser();
      parser.parse(writer.getBuffer(getElements()));
      return parser.getDicomElements();
    };

    // default: private tags are kept
    let tags = writeAndParse(new DicomWriter());
    assert.equal(tags['00091001'].value[0], 'private-top', 'top #0');
    assert.equal(tags['00081140'].value[0]['00111001'].value[0],
      'private-seq', 'seq #0');

    // remove private tags: empty whitelist
    const writer = new DicomWriter();
    writer.setPrivateTagsWhitelist([]);
    tags = writeAndParse(writer);
    assert.notOk(tags['00090010'], 'top creator #1');
    assert.notOk(tags['00091001'], 'top #1');
    const item = tags['00081140'].value[0];
    assert.notOk(item['00110010'], 'seq creator #1');
    assert.notOk(item['00111001'], 'seq #1');
    // public tags are kept
    assert.equal(item['00081155'].value[0],
      '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094',
      'seq public #1');
    assert.equal(tags['00100010'].value[0], 'dwv^PatientName', 'public #1');

    // remove private tags except whitelisted ones (and their creator)
    const writer2 = new DicomWriter();
    writer2.setPrivateTagsWhitelist(['00111001']);
    tags = writeAndParse(writer2);
    assert.notOk(tags['00090010'], 'top creator #2');
    assert.notOk(tags['00091001'], 'top #2');
    const item2 = tags['00081140'].value[0];
    assert.equal(item2['00110010'].value[0], 'DWV_TEST', 'seq creator #2');
    assert.equal(item2['00111001'].value[0], 'private-seq', 'seq #2');

    // undefined whitelist: back to keeping all private tags
    writer2.setPrivateTagsWhitelist(undefined);
    tags = writeAndParse(writer2);
    assert.equal(tags['00091001'].value[0], 'private-top', 'top #3');
  });

  /**
   * Tests for {@link DicomWriter} setRules warning for name based rules.
   */
  test('setRules name based rules warning', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const writer = new DicomWriter();
    // key based rules: no warning
    writer.setRules({
      default: {action: 'copy', value: null},
      '00100010': {action: 'remove', value: null},
      '0010': {action: 'remove', value: null}
    });
    assert.equal(consoleSpy.mock.calls.length, 0, 'no warning');
    // name based rules: warning
    writer.setRules({
      default: {action: 'copy', value: null},
      PatientName: {action: 'remove', value: null},
      Patient: {action: 'remove', value: null}
    });
    assert.equal(consoleSpy.mock.calls.length, 1, 'one warning');
    assert.include(consoleSpy.mock.calls[0][0], 'PatientName, Patient');
    consoleSpy.mockRestore();
  });

  /**
   * Tests for {@link DicomWriter} setRules warning for unknown actions.
   */
  test('setRules unknown action warning', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const writer = new DicomWriter();
    // known actions: no warning
    writer.setRules({
      default: {action: WriterRuleActions.copy, value: null},
      '00100010': {action: WriterRuleActions.remove, value: null},
      '00100020': {action: WriterRuleActions.clear, value: null},
      '00100030': {action: WriterRuleActions.replace, value: '19000101'}
    });
    assert.equal(consoleSpy.mock.calls.length, 0, 'no warning');
    // unknown actions: warning
    writer.setRules({
      default: {action: 'copy', value: null},
      '00100010': {action: 'delete', value: null},
      '00100020': {action: 'Remove', value: null}
    });
    assert.equal(consoleSpy.mock.calls.length, 1, 'one warning');
    assert.include(consoleSpy.mock.calls[0][0], '00100010, 00100020');
    consoleSpy.mockRestore();
  });

  /**
   * Tests for {@link DicomWriter} unknown action rules fallback.
   */
  test('Write unknown action rules fallback', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    /**
     * Get the written value of a test element with the given key.
     *
     * @param {DicomWriter} writer The writer.
     * @param {string} key The element key.
     * @returns {Array|null} The written value or null if removed.
     */
    const write = function (writer, key) {
      const element = new DataElement('LO');
      element.tag = getTagFromKey(key);
      element.value = ['value'];
      const res = writer.getElementToWrite(element);
      return res === null ? null : res.value;
    };

    const writer = new DicomWriter();
    writer.setRules({
      default: {action: WriterRuleActions.remove, value: null},
      // unknown: falls back to the group rule
      '00100010': {action: 'delete', value: null},
      '0010': {action: WriterRuleActions.clear, value: null},
      // unknown: falls back to the default rule
      '00200010': {action: 'Replace', value: 'x'}
    });
    assert.deepEqual(write(writer, '00100010'), [], 'group fallback');
    assert.isNull(write(writer, '00200010'), 'default fallback');

    // unknown default: falls back to copy
    writer.setRules({
      default: {action: 'keep', value: null}
    });
    assert.deepEqual(write(writer, '00100010'), ['value'], 'copy fallback');

    // missing default: falls back to copy
    writer.setRules({});
    assert.deepEqual(write(writer, '00100010'), ['value'], 'no default');

    consoleSpy.mockRestore();
  });

  /**
   * Tests for {@link DicomWriter} range rules.
   */
  test('Write range rules', () => {
    const writer = new DicomWriter();
    writer.setRules({
      default: {action: 'copy', value: null},
      // tag range: overlay data and comments
      '60xx3000': {action: 'remove', value: null},
      '60xx4000': {action: 'remove', value: null},
      // less specific tag range
      '60xxxxx0': {action: 'clear', value: null},
      // exact tag beats tag range
      60023000: {action: 'replace', value: 'exact-tag'},
      // group range
      '50xx': {action: 'remove', value: null},
      // exact group beats group range
      5002: {action: 'replace', value: 'exact-group'},
      // tag range beats exact group
      '5004xxxx': {action: 'replace', value: 'tag-range'},
      5004: {action: 'remove', value: null},
      // lower case hex and upper case 'X'
      '7fXX': {action: 'clear', value: null}
    });
    /**
     * Get the written value of a test element with the given key.
     *
     * @param {string} key The element key.
     * @returns {Array|null} The written value or null if removed.
     */
    const write = function (key) {
      const element = new DataElement('LO');
      element.tag = getTagFromKey(key);
      element.value = ['value'];
      const res = writer.getElementToWrite(element);
      return res === null ? null : res.value;
    };
    // tag ranges
    assert.isNull(write('60003000'), 'overlay data');
    assert.isNull(write('601E4000'), 'overlay comments');
    assert.deepEqual(write('60000010'), [], 'less specific range');
    assert.deepEqual(write('60000011'), ['value'], 'no range match');
    assert.deepEqual(write('60023000'), ['exact-tag'], 'exact tag');
    // group ranges
    assert.isNull(write('50000010'), 'curve');
    assert.isNull(write('501E3000'), 'curve last');
    assert.deepEqual(write('50020010'), ['exact-group'], 'exact group');
    assert.deepEqual(write('50040010'), ['tag-range'], 'tag range first');
    assert.deepEqual(write('7FE00010'), [], 'case');
    // default
    assert.deepEqual(write('00100010'), ['value'], 'default');
  });

  /**
   * Tests for {@link translateWriterRules}.
   */
  test('translateWriterRules', () => {
    const copy = {action: 'copy', value: null};
    const remove = {action: 'remove', value: null};
    const clear = {action: 'clear', value: null};
    const replace = {action: 'replace', value: 'name'};
    const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    const rules = translateWriterRules({
      default: remove,
      // tag name
      PatientName: replace,
      // tag name and key for the same tag: key wins
      PatientID: replace,
      '00100020': clear,
      // group name
      'Meta Element': copy,
      // group name with multiple groups
      Curve: remove,
      // group name and key for the same group: key wins
      Patient: remove,
      '0010': copy,
      // lower case key
      '7fe00010': copy,
      // unknown name
      NotATagName: copy
    });
    const warnCalls = warnSpy.mock.calls;
    warnSpy.mockRestore();
    assert.deepEqual(
      warnCalls,
      [['Cannot translate unknown writer rule name: NotATagName']],
      'unknown name warning logged'
    );
    const expected = {
      default: remove,
      '00100010': replace,
      '00100020': clear,
      '0002': copy,
      5000: remove,
      5002: remove,
      5004: remove,
      5006: remove,
      5008: remove,
      '500A': remove,
      '500C': remove,
      '500E': remove,
      5010: remove,
      5012: remove,
      5014: remove,
      5016: remove,
      5018: remove,
      '501A': remove,
      '501C': remove,
      '501E': remove,
      '0010': copy,
      '7FE00010': copy
    };
    assert.deepEqual(rules, expected);
  });

  /**
   * Tests for {@link DicomWriter} rule values not modified by writing.
   */
  test('Write rules with sequence value reuse', () => {
    /**
     * Get a data element.
     *
     * @param {string} vr The element VR.
     * @param {string} value The element value.
     * @returns {DataElement} The data element.
     */
    const getElement = function (vr, value) {
      const element = new DataElement(vr);
      element.value = [value];
      return element;
    };
    /**
     * Get a code sequence item.
     *
     * @returns {Record<string, DataElement>} The item.
     */
    const getCodeItem = function () {
      return {
        '00080100': getElement('SH', '113100'),
        '00080102': getElement('SH', 'DCM'),
        '00080104': getElement('LO', 'Basic Application Confidentiality')
      };
    };
    // test data has a ReferencedImageSequence (replaced)
    // and no DeidentificationMethodCodeSequence (added)
    const rules = {
      default: {action: 'copy', value: null},
      '00081140': {action: 'replace', value: getCodeItem()},
      '00120064': {action: 'replace', value: getCodeItem()}
    };
    const writer = new DicomWriter();
    writer.setRules(rules, true);
    // write twice with the same rules
    for (let i = 0; i < 2; ++i) {
      const parser = new DicomParser();
      parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
      const newParser = new DicomParser();
      newParser.parse(writer.getBuffer(parser.getDicomElements()));
      const tags = newParser.getDicomElements();
      for (const key of ['00081140', '00120064']) {
        const item = tags[key].value[0];
        assert.equal(item['00080100'].value[0], '113100', `${key} #${i}`);
        assert.equal(item['00080104'].value[0],
          'Basic Application Confidentiality', `${key} meaning #${i}`);
      }
    }
    // rule values are not modified
    assert.deepEqual(rules['00120064'].value, getCodeItem(), 'rule value');
  });

  /**
   * Tests for {@link DicomWriter} replace rules with multiple values.
   */
  test('Write replace rules with multiple values', () => {
    /**
     * Get a code sequence item.
     *
     * @param {string} code The code value.
     * @returns {Record<string, DataElement>} The item.
     */
    const getCodeItem = function (code) {
      const element = new DataElement('SH');
      element.value = [code];
      return {'00080100': element};
    };
    // test data has a ReferencedImageSequence (replaced)
    // and no DeidentificationMethod(CodeSequence) (added)
    const rules = {
      default: {action: 'copy', value: null},
      '00081140': {
        action: 'replace',
        value: [getCodeItem('113100'), getCodeItem('113105')]
      },
      '00120063': {action: 'replace', value: ['method-a', 'method-b']},
      '00120064': {
        action: 'replace',
        value: [getCodeItem('113100'), getCodeItem('113105')]
      }
    };
    const writer = new DicomWriter();
    writer.setRules(rules, true);
    const parser = new DicomParser();
    parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
    const newParser = new DicomParser();
    newParser.parse(writer.getBuffer(parser.getDicomElements()));
    const tags = newParser.getDicomElements();

    // multi-valued string
    assert.deepEqual(tags['00120063'].value, ['method-a', 'method-b'],
      'added multi-valued');
    // sequences with multiple items
    for (const key of ['00081140', '00120064']) {
      const items = tags[key].value;
      assert.equal(items.length, 2, `${key} length`);
      assert.equal(items[0]['00080100'].value[0], '113100', `${key} #0`);
      assert.equal(items[1]['00080100'].value[0], '113105', `${key} #1`);
    }
  });

  /**
   * Tests for {@link DicomWriter} rules applied to sequence items.
   */
  test('Write rules in sequence', () => {
    /**
     * Get a data element.
     *
     * @param {string} vr The element VR.
     * @param {string} value The element value.
     * @returns {DataElement} The data element.
     */
    const getElement = function (vr, value) {
      const element = new DataElement(vr);
      element.value = [value];
      return element;
    };

    const parser = new DicomParser();
    parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
    const elements = parser.getDicomElements();
    // patient tags in ReferencedImageSequence item
    const seqItem = elements['00081140'].value[0];
    seqItem['00100010'] = getElement('PN', 'seq^PatientName');
    seqItem['00100020'] = getElement('LO', 'seq-patient-id');
    seqItem['00100030'] = getElement('DA', '19830101');

    const rules = {
      default: {action: WriterRuleActions.copy, value: null},
      '00100010': {
        action: WriterRuleActions.replace,
        value: 'anonymise-name'
      },
      '00100020': {action: WriterRuleActions.clear, value: null},
      '0010': {action: WriterRuleActions.remove, value: null}
    };
    const writer = new DicomWriter();
    writer.setRules(rules);
    const newParser = new DicomParser();
    newParser.parse(writer.getBuffer(elements));
    const tags = newParser.getDicomElements();

    // top level
    assert.equal(tags['00100010'].value[0], 'anonymise-name', 'top name');
    assert.notOk(tags['00100030'], 'top birth date');
    // sequence item
    const item = tags['00081140'].value[0];
    assert.equal(item['00100010'].value[0], 'anonymise-name', 'seq name');
    assert.equal(item['00100020'].value[0], '', 'seq id');
    assert.notOk(item['00100030'], 'seq birth date');
    // other tags are kept
    assert.equal(item['00081155'].value[0],
      '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094',
      'seq other');
  });

  /**
   * Tests for {@link DicomWriter} anomnymisation and add tags.
   * Using remote file for CI integration.
   */
  test(
    // eslint-disable-next-line @stylistic/js/max-len
    'Write anonymised and add tags - #DWV-REQ-IO-05-002 Write anonymised DICOM file',
    () => {
      // parse test DICOM file
      let dicomParser = new DicomParser();
      dicomParser.parse(b64urlToArrayBuffer(dwvTestAnonymise));

      const patientsName = 'dwv^PatientName';
      const patientComments = '';
      const issuerOfPatientID = 'dwv.org';
      // rule with tag keys and non existing tag
      const rules = {
        default: {
          action: 'copy',
          value: null
        },
        '00104000': {
          action: 'replace',
          value: patientComments
        },
        // IssuerOfPatientID
        '00100021': {
          action: 'replace',
          value: issuerOfPatientID
        },
        // PatientBirthDateInAlternativeCalendar
        '00100033': {
          action: 'replace',
          value: null
        },
        BADKEY00: {
          action: 'replace',
          value: ''
        }
      };


      // initial tags
      let rawTags = dicomParser.getDicomElements();

      // check values
      assert.equal(
        rawTags['00100010'].value[0].trim(),
        patientsName,
        'patientsName #0');
      assert.notOk(rawTags['00100033'], 'null replace #0');
      assert.notOk(rawTags['00104000'], 'patientsComments #0');
      assert.notOk(rawTags['00100021'], 'issuerOfPatientID #0');

      // write buffer
      const dicomWriter = new DicomWriter();
      const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});
      dicomWriter.setRules(rules, true);
      const warnCalls = warnSpy.mock.calls;
      warnSpy.mockRestore();
      assert.deepEqual(
        warnCalls,
        [[
          'Writer rules not indexed by tag or group key: BADKEY00 ' +
          '(they will be ignored, use translateWriterRules for name ' +
          'based rules)'
        ]],
        'bad key warning logged'
      );
      const buffer = dicomWriter.getBuffer(rawTags);
      // parse new buffer
      dicomParser = new DicomParser();
      dicomParser.parse(buffer);
      rawTags = dicomParser.getDicomElements();

      // check values
      assert.equal(
        rawTags['00100010'].value[0],
        patientsName,
        'patientName #1');
      assert.notOk(rawTags['00100033'], 'null replace #1');
      assert.equal(
        rawTags['00104000'].value[0],
        patientComments,
        'patientComments #1');
      assert.equal(
        rawTags['00100021'].value[0],
        issuerOfPatientID,
        'issuerOfPatientID #1');
    }
  );

  /**
   * Compare JSON tags and DICOM elements.
   *
   * @param {object} jsonTags The JSON tags.
   * @param {object} dicomElements The DICOM elements.
   * @param {string} name The name of the test.
   * @param {object} comparator An object with an equal function (such as
   *   Qunit assert).
   */
  function compare(jsonTags, dicomElements, name, comparator) {
    // check content
    if (jsonTags === null || jsonTags === 0) {
      return;
    }
    const keys = Object.keys(jsonTags);
    for (let k = 0; k < keys.length; ++k) {
      const tagName = keys[k];
      const tag = getTagFromDictionary(tagName);
      const tagKey = tag.getKey();
      const element = dicomElements[tagKey];
      const value = element.value;
      if (element.vr !== 'SQ') {
        let jsonTag = jsonTags[tagName];
        // stringify possible array
        if (Array.isArray(jsonTag)) {
          jsonTag = jsonTag.join();
        }
        comparator.equal(
          value.join(),
          jsonTag,
          `${name} - ${tagName}`);
      } else {
        // check content
        if (jsonTags[tagName] === null || jsonTags[tagName] === 0) {
          continue;
        }
        const sqValue = jsonTags[tagName].value;
        if (typeof sqValue === 'undefined' ||
          sqValue === null) {
          continue;
        }
        // supposing same order of subkeys and indices...
        for (let i = 0; i < sqValue.length; ++i) {
          if (sqValue[i] !== 'undefinedLength') {
            compare(
              sqValue[i], value[i], name, comparator);
          }
        }
      }
    }
  }

  /**
   * Test a JSON config: write a DICOM file and read it back.
   *
   * @param {object} config A JSON config representing DICOM tags.
   * @param {Record<string, WriterRule>} [writerRules] Optional DICOM
   *   writer rules.
   * @param {object} [outConfig] Optional resulting JSON after
   *   applying writer rules.
   */
  function testWriteReadDataFromConfig(config, writerRules, outConfig) {
    // add private tags to dict if present
    let useUnVrForPrivateSq = false;
    let consoleSpy;
    if (typeof config.privateDictionary !== 'undefined') {
      // console warn spy
      consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

      const keys = Object.keys(config.privateDictionary);
      for (let i = 0; i < keys.length; ++i) {
        const group = keys[i];
        const tags = config.privateDictionary[group];
        dictionary[group] = tags;
      }
      if (typeof config.useUnVrForPrivateSq !== 'undefined') {
        useUnVrForPrivateSq = config.useUnVrForPrivateSq;
      }
    }
    // generate the data elements the way the synthetic data page does
    // (default patient tags, instance ids and dates, not in the configs)
    const writerOptions = {useUnVrForPrivateSq};
    if (typeof writerRules !== 'undefined') {
      writerOptions.writerRules = writerRules;
      writerOptions.addMissingTags = true;
    }
    let dicomBuffer;
    try {
      // data elements
      const dataElementsList = getStructureElementsList(
        config, config.tags.TransferSyntaxUID, singleSliceStructure
      );
      // buffer (only one)
      dicomBuffer = generateSliceBuffers(
        dataElementsList, writerOptions
      )[0];
    } catch (error) {
      assert.ok(false, `Caught error: ${error}`);
    }

    // parse the buffer
    const dicomParser = new DicomParser();
    dicomParser.parse(dicomBuffer);
    const elements = dicomParser.getDicomElements();

    if (typeof outConfig === 'undefined') {
      outConfig = config;
    }

    // compare contents
    compare(outConfig.tags, elements, config.name, assert);

    // reset spy
    if (typeof consoleSpy !== 'undefined') {
      // TODO could try to check message...
      // reset
      consoleSpy.mockReset();
    }
  }

  /**
   * Get writing rules #0 and resulting tags.
   *
   * @param {object} config A JSON config representing DICOM tags.
   * @returns {object} Rules and resulting tags.
   */
  function getRulesAndResult0(config) {
    const result = structuredClone(config);
    // action: remove
    delete result.tags.OtherPatientNames;
    // action: clear
    result.tags.PatientID = '';
    // action: replace
    result.tags.PatientName = 'Anonymized';
    // addMissingTags should be true for writer.setRules
    // -> these tags will be added if not present in input config
    result.tags.ReferringPhysicianName = 'Asclepius';
    result.tags.ReferringPhysicianIdentificationSequence = '';

    return {
      rules: translateWriterRules({
        default: {
          action: 'copy',
          value: null
        },
        OtherPatientNames: {
          action: 'remove',
          value: null
        },
        PatientID: {
          action: 'clear',
          value: null
        },
        PatientName: {
          action: 'replace',
          value: result.tags.PatientName
        },
        ReferringPhysicianName: {
          action: 'replace',
          value: result.tags.ReferringPhysicianName
        },
        ReferringPhysicianIdentificationSequence: {
          action: 'replace',
          value: result.tags.ReferringPhysicianIdentificationSequence
        }
      }),
      result
    };
  }

  /**
   * Tests write/read DICOM data with explicit encoding.
   * Using remote file for CI integration.
   */
  test(
    'Read-write synthetic explicit - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      for (const config of syntheticData) {
        config.tags.TransferSyntaxUID =
          transferSyntaxKeywords.ExplicitVRLittleEndian;
        testWriteReadDataFromConfig(config);
      }
    }
  );

  /**
   * Tests write with rules / read DICOM data with explicit encoding.
   * Using remote file for CI integration.
   */
  test(
    // eslint-disable-next-line @stylistic/js/max-len
    'Read-write synthetic explicit with rules - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      for (const config of syntheticData) {
        config.tags.TransferSyntaxUID =
          transferSyntaxKeywords.ExplicitVRLittleEndian;
        const r20 = getRulesAndResult0(config);
        testWriteReadDataFromConfig(
          config, r20.rules, r20.result
        );
      }
    }
  );

  /**
   * Tests write/read DICOM data with implicit encoding.
   * Using remote file for CI integration.
   */
  test(
    'Read-write synthetic implicit - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      for (const config of syntheticData) {
        config.tags.TransferSyntaxUID =
          transferSyntaxKeywords.ImplicitVRLittleEndian;
        testWriteReadDataFromConfig(config);
      }
    }
  );

  /**
   * Tests write with rules / read DICOM data with implicit encoding.
   * Using remote file for CI integration.
   */
  test(
    // eslint-disable-next-line @stylistic/js/max-len
    'Read-write synthetic implicit with rules - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      for (const config of syntheticData) {
        config.tags.TransferSyntaxUID =
          transferSyntaxKeywords.ImplicitVRLittleEndian;
        const r20 = getRulesAndResult0(config);
        testWriteReadDataFromConfig(
          config, r20.rules, r20.result
        );
      }
    }
  );

  /**
   * Tests write/read DICOM data with explicit big endian encoding.
   * Using remote file for CI integration.
   */
  test(
    // eslint-disable-next-line @stylistic/js/max-len
    'Read-write synthetic explicit big endian - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      for (const config of syntheticData) {
        config.tags.TransferSyntaxUID =
          transferSyntaxKeywords.ExplicitVRBigEndian;
        testWriteReadDataFromConfig(config);
      }
    }
  );

  /**
   * Tests write with rules / read DICOM data with explicit big endian encoding.
   * Using remote file for CI integration.
   */
  test(
    // eslint-disable-next-line @stylistic/js/max-len
    'Read-write synthetic explicit BE with rules - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      for (const config of syntheticData) {
        config.tags.TransferSyntaxUID =
          transferSyntaxKeywords.ExplicitVRBigEndian;
        const r20 = getRulesAndResult0(config);
        testWriteReadDataFromConfig(
          config, r20.rules, r20.result
        );
      }
    }
  );


  /**
   * Tests for {@link DicomWriter} Decimal String (DS) length.
   */
  test('Write DS length', () => {
    const parser = new DicomParser();
    parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
    const elements = parser.getDicomElements();
    // SliceThickness (DS), multi valued PixelSpacing (DS)
    const thickness = new DataElement('DS');
    thickness.value = [2137.121212121212];
    elements['00180050'] = thickness;
    const spacing = new DataElement('DS');
    spacing.value = [1 / 3, '12.5'];
    elements['00280030'] = spacing;

    const newParser = new DicomParser();
    newParser.parse(new DicomWriter().getBuffer(elements));
    const tags = newParser.getDicomElements();

    assert.equal(tags['00180050'].value[0], '2137.12121212121',
      'slice thickness length');
    assert.closeTo(Number(tags['00180050'].value[0]), 2137.121212121212,
      1e-10, 'slice thickness value');
    assert.ok(tags['00280030'].value[0].length <= 16,
      'pixel spacing length');
    assert.closeTo(Number(tags['00280030'].value[0]), 1 / 3, 1e-14,
      'pixel spacing value 0');
    assert.equal(Number(tags['00280030'].value[1]), 12.5,
      'pixel spacing value 1');
  });

  /**
   * Tests for {@link DicomWriter} and {@link DicomParser} float
   *   'O*' VRs (OF, OD).
   */
  test('Write-read OF and OD', () => {
    const ofValues = [1.5, -2.25, 3.125, 1e-3];
    const odValues = [1.5, -2.25, 1 / 3];

    const syntaxes = [
      transferSyntaxKeywords.ExplicitVRLittleEndian,
      transferSyntaxKeywords.ImplicitVRLittleEndian,
      transferSyntaxKeywords.ExplicitVRBigEndian
    ];
    for (const syntax of syntaxes) {
      const parser = new DicomParser();
      parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
      const elements = parser.getDicomElements();
      elements['00020010'].value = [syntax];
      // PointCoordinatesData (OF)
      const pointCoords = new DataElement('OF');
      pointCoords.tag = getTagFromKey('00660016');
      pointCoords.value = new Float32Array(ofValues);
      elements['00660016'] = pointCoords;
      // DoublePointCoordinatesData (OD), as a number array
      const doublePointCoords = new DataElement('OD');
      doublePointCoords.tag = getTagFromKey('00660022');
      doublePointCoords.value = odValues;
      elements['00660022'] = doublePointCoords;

      const newParser = new DicomParser();
      newParser.parse(new DicomWriter().getBuffer(elements));
      const tags = newParser.getDicomElements();

      const ofRead = tags['00660016'].value;
      assert.ok(ofRead instanceof Float32Array, `OF type (${syntax})`);
      assert.deepEqual(Array.from(ofRead), Array.from(pointCoords.value),
        `OF values (${syntax})`);
      const odRead = tags['00660022'].value;
      assert.ok(odRead instanceof Float64Array, `OD type (${syntax})`);
      assert.deepEqual(Array.from(odRead), odValues,
        `OD values (${syntax})`);
    }
  });

  test('Write-read UN elements with a dictionary VR', () => {
    const toBytes = (str) => new Uint8Array(
      Array.from(str).map((c) => c.charCodeAt(0)));
    // [key, raw bytes, expected value once fixed]
    const unElements = [
      // StudyDescription (LO): multiple values, trailing pad
      ['00081030', toBytes('ABC\\DE '), ['ABC', 'DE']],
      // PixelSpacing (DS): 16 characters max per value
      [
        '00280030',
        toBytes('0.48828125\\0.48828125 '),
        ['0.48828125', '0.48828125']
      ],
      // AcquisitionMatrix (US)
      ['00181310', new Uint8Array([1, 0, 2, 0, 3, 0, 4, 0]), [1, 2, 3, 4]]
    ];

    const syntaxes = [
      transferSyntaxKeywords.ExplicitVRLittleEndian,
      transferSyntaxKeywords.ImplicitVRLittleEndian
    ];
    for (const syntax of syntaxes) {
      const parser = new DicomParser();
      parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
      const elements = parser.getDicomElements();
      elements['00020010'].value =
        [transferSyntaxKeywords.ExplicitVRLittleEndian];
      for (const [key, bytes] of unElements) {
        const element = new DataElement('UN');
        element.tag = getTagFromKey(key);
        element.value = bytes;
        elements[key] = element;
      }
      // write them as UN and check they are read as UN
      const unWriter = new DicomWriter();
      unWriter.setFixUnknownVR(false);
      const unParser = new DicomParser();
      unParser.parse(unWriter.getBuffer(elements));
      const unTags = unParser.getDicomElements();
      for (const [key] of unElements) {
        assert.equal(unTags[key].vr, 'UN', `UN vr ${key}`);
      }

      // write them with their dictionary VR
      unTags['00020010'].value = [syntax];
      const newParser = new DicomParser();
      newParser.parse(new DicomWriter().getBuffer(unTags));
      const tags = newParser.getDicomElements();
      for (const [key, , expected] of unElements) {
        assert.deepEqual(tags[key].value, expected,
          `value ${key} (${syntax})`);
      }
    }
  });

  test('Write-read ambiguous VRs', () => {
    const syntaxes = [
      transferSyntaxKeywords.ExplicitVRLittleEndian,
      transferSyntaxKeywords.ImplicitVRLittleEndian,
      transferSyntaxKeywords.ExplicitVRBigEndian
    ];
    const addElement = function (elements, key, vr, value) {
      const element = new DataElement(vr);
      element.tag = getTagFromKey(key);
      element.value = value;
      elements[key] = element;
    };
    for (const syntax of syntaxes) {
      for (const bitsAllocated of [8, 16]) {
        const parser = new DicomParser();
        parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
        const elements = parser.getDicomElements();
        elements['00020010'].value = [syntax];
        if (bitsAllocated === 8) {
          const pixels = elements['7FE00010'];
          pixels.vr = 'OB';
          pixels.value = [new Uint8Array(pixels.value[0].length)];
          elements['00280100'].value = [8];
          elements['00280101'].value = [8];
          elements['00280102'].value = [7];
        }
        const patientName = elements['00100010'].value[0];
        // SmallestImagePixelValue (xs in the dictionary)
        addElement(elements, '00280106', 'US', [7]);
        // LUTData (xx in the dictionary)
        addElement(elements, '00283006', 'US', [1, 2, 3, 4]);
        // OverlayData (ox in the dictionary)
        const overlay = bitsAllocated === 8
          ? new Uint8Array([5, 6, 7, 8])
          : new Uint16Array([5, 6, 7, 8]);
        addElement(elements, '60003000',
          bitsAllocated === 8 ? 'OB' : 'OW', overlay);

        // write twice: once read, an implicit file has dictionary VRs
        let tags = elements;
        for (let i = 0; i < 2; ++i) {
          const newParser = new DicomParser();
          newParser.parse(new DicomWriter().getBuffer(tags));
          tags = newParser.getDicomElements();
        }

        const msg = `(${syntax}, ${bitsAllocated} bits)`;
        assert.deepEqual(Array.from(tags['00280106'].value), [7],
          `SmallestImagePixelValue ${msg}`);
        assert.deepEqual(Array.from(tags['00283006'].value), [1, 2, 3, 4],
          `LUTData ${msg}`);
        assert.deepEqual(Array.from(tags['60003000'].value), [5, 6, 7, 8],
          `OverlayData ${msg}`);
        assert.equal(tags['00100010'].value[0], patientName,
          `PatientName ${msg}`);
      }
    }
  });


  test('Write-read ambiguous VRs from an implicit file', () => {
    const syntaxes = [
      transferSyntaxKeywords.ExplicitVRLittleEndian,
      transferSyntaxKeywords.ImplicitVRLittleEndian,
      transferSyntaxKeywords.ExplicitVRBigEndian
    ];
    const getElement = function (vr, value) {
      const element = new DataElement(vr);
      element.value = value;
      return element;
    };
    for (const bitsAllocated of [8, 16]) {
      const parser = new DicomParser();
      parser.parse(b64urlToArrayBuffer(dwvTestAnonymise));
      const elements = parser.getDicomElements();
      elements['00020010'].value =
        [transferSyntaxKeywords.ImplicitVRLittleEndian];
      if (bitsAllocated === 8) {
        const pixels = elements['7FE00010'];
        pixels.vr = 'OB';
        pixels.value = [new Uint8Array(pixels.value[0].length)];
        elements['00280100'].value = [8];
        elements['00280101'].value = [8];
        elements['00280102'].value = [7];
      }
      // SmallestImagePixelValue, LUTData and OverlayData
      elements['00280106'] = getElement('xs', [7]);
      elements['00283006'] = getElement('xx', [1, 2, 3, 4]);
      elements['60003000'] = getElement('ox', [5, 6, 7, 8]);
      // CurveData: odd number of values
      elements['50003000'] = getElement('ox', [1, 2, 3]);
      // ChannelMinimumValue: typed array of the other size
      elements['54000110'] = getElement('ox', bitsAllocated === 8
        ? new Uint16Array([1, 2]) : new Uint8Array([1, 2, 3, 4]));
      // WaveformData in a WaveformSequence
      const waveformItem = {};
      waveformItem['54001010'] = getElement('ox', [9, 10, 11, 12]);
      elements['54000100'] = getElement('SQ', [waveformItem]);
      const implicitBuffer = new DicomWriter().getBuffer(elements);

      for (const syntax of syntaxes) {
        // once read, an implicit file has dictionary VRs
        const implicitParser = new DicomParser();
        implicitParser.parse(implicitBuffer);
        const implicitTags = implicitParser.getDicomElements();
        implicitTags['00020010'].value = [syntax];
        const newParser = new DicomParser();
        newParser.parse(new DicomWriter().getBuffer(implicitTags));
        const tags = newParser.getDicomElements();

        const msg = `(${syntax}, ${bitsAllocated} bits)`;
        const keys = [
          '00280106',
          '00283006',
          '60003000',
          '50003000',
          '54000110',
          '7FE00010'
        ];
        if (syntax !== transferSyntaxKeywords.ImplicitVRLittleEndian) {
          for (const key of keys) {
            assert.notInclude(['xs', 'xx', 'ox'], tags[key].vr,
              `${key} VR ${msg}`);
          }
        }
        assert.deepEqual(Array.from(tags['00280106'].value), [7],
          `SmallestImagePixelValue ${msg}`);
        assert.deepEqual(Array.from(tags['00283006'].value), [1, 2, 3, 4],
          `LUTData ${msg}`);
        assert.deepEqual(Array.from(tags['60003000'].value), [5, 6, 7, 8],
          `OverlayData ${msg}`);
        assert.deepEqual(Array.from(tags['50003000'].value),
          bitsAllocated === 8 ? [1, 2, 3, 0] : [1, 2, 3],
          `CurveData ${msg}`);
        assert.deepEqual(Array.from(tags['54000110'].value),
          bitsAllocated === 8 ? [1, 0, 2, 0] : [513, 1027],
          `ChannelMinimumValue ${msg}`);
        assert.deepEqual(
          Array.from(tags['54000100'].value[0]['54001010'].value),
          [9, 10, 11, 12], `WaveformData ${msg}`);
        assert.equal(tags['7FE00010'].value[0].length,
          elements['7FE00010'].value[0].length, `PixelData ${msg}`);
      }
    }
  });

});
