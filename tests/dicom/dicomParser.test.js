// @vitest-environment jsdom
import {describe, test, assert, vi} from 'vitest';
import {safeGet} from '../../src/dicom/dataElement.js';
import {logger} from '../../src/utils/logger.js';
import {
  getDwvVersion,
  getDwvVersionUI,
  getDwvUIDPrefix,
  getImplementationClassUID,
  getDwvVersionFromImplementationClassUID,
  compareVersions,
  isVersionInBounds,
  cleanString,
  hasDicomPrefix,
  getTypedArrayLike,
  getTransferSyntaxName,
  getSyntaxDecompressionName,
  DicomParser
} from '../../src/dicom/dicomParser.js';
import {
  Tag,
  getPixelDataTag,
  getAnyPixelDataElement
} from '../../src/dicom/dicomTag.js';
import {getFileListFromDicomDir} from '../../src/dicom/dicomDir.js';
import {DicomWriter} from '../../src/dicom/dicomWriter.js';
import {
  dictionary,
  transferSyntaxKeywords
} from '../../src/dicom/dictionary.js';
import {generateDataElements} from '../../dev/dicom/dicomGenerator.js';
import {
  getStructureElementsList,
  singleSliceStructure
} from '../../dev/dicom/dataStructures.js';
import syntheticImgData from '/tests/data/synthetic-img.json';
import {b64urlToArrayBuffer} from './utils.js';

import dwvTestSimple from '../data/dwv-test-simple.dcm?inline';
import dwvTestSequence from '../data/dwv-test-sequence.dcm?inline';
import dwvDicomDir from '../data/DICOMDIR?inline';

/**
 * @file Tests for the 'dicom/dicomParser.js' file.
 */

describe('dicom', () => {

  /**
   * Tests for {@link getImplementationClassUID}.
   */
  test('getImplementationClassUID', () => {
    // check UI
    const versionUI = getDwvVersionUI();
    const regex = /[a-zA-Z]/g;
    assert.equal(versionUI.search(regex), -1, 'No letters in vr=UI');

    // test #0: get and parse
    const version00 = getDwvVersion();
    // dot and possible '-' for beta
    const classUID0 = getImplementationClassUID();
    const version01 = getDwvVersionFromImplementationClassUID(classUID0);
    assert.deepEqual(version00, version01, 'Implementation class test #0');

    // test #1: basic
    const version10 = '1.2.3';
    const classUID10 = `${getDwvUIDPrefix()}.${ version10}`;
    const version11 = getDwvVersionFromImplementationClassUID(classUID10);
    assert.deepEqual(version10, version11, 'Implementation class test #1');

    // test #2: with beta
    const version20 = '4.5.6-beta.19';
    const classUID20 = `${getDwvUIDPrefix()}.4.5.6.99.19`;
    const version21 = getDwvVersionFromImplementationClassUID(classUID20);
    assert.deepEqual(version20, version21, 'Implementation class test #2');

    // test #3: with rc
    const version30 = '4.5.6-rc.2';
    const classUID30 = `${getDwvUIDPrefix()}.4.5.6.98.2`;
    const version31 = getDwvVersionFromImplementationClassUID(classUID30);
    assert.deepEqual(version30, version31, 'Implementation class test #3');

    // test #4: no confusion with a 99 version number
    const version40 = '0.99.0';
    const classUID40 = `${getDwvUIDPrefix()}.0.99.0`;
    const version41 = getDwvVersionFromImplementationClassUID(classUID40);
    assert.deepEqual(version40, version41, 'Implementation class test #4');
  });

  /**
   * Tests for {@link compareVersions}.
   */
  test('compareVersions', () => {
    const versions00 = '0.0.0';
    assert.equal(
      compareVersions(versions00, versions00), 0, 'compare version #00');

    const testVersions = function (version0, versions, id) {
      for (let i = 0; i < versions.length; ++i) {
        assert.equal(compareVersions(version0, versions[i]), -1,
          `compare version #${id}-${i}0`);
        assert.equal(compareVersions(versions[i], version0), 1,
          `compare version #${id}-${i}1`);
      }
    };
    const versions01 = [
      '0.0.1',
      '0.1.0',
      '1.0.0',
      '0.0.1-beta.1',
      '0.1.0-beta.1',
      '1.0.0-beta.1'
    ];
    testVersions('0.0.0', versions01, '01');
    testVersions('0.0.0-beta.2', versions01, '02');

    // with sort
    const versions10 = [
      '0.1.5',
      '1.5.0',
      '0.1.5-beta.3',
      '1.5.0-beta.2',
      '0.1.5-beta.4',
      '0.0.6',
      '0.0.6-beta.3',
      '0.1.5-rc.1',
      '0.1.5-rc.2'
    ];
    const theoVersions10 = [
      '0.0.6-beta.3',
      '0.0.6',
      '0.1.5-beta.3',
      '0.1.5-beta.4',
      '0.1.5-rc.1',
      '0.1.5-rc.2',
      '0.1.5',
      '1.5.0-beta.2',
      '1.5.0'
    ];
    assert.deepEqual(
      versions10.sort(compareVersions), theoVersions10, 'compare version #10');
  });

  /**
   * Tests for {@link isVersionInBounds}.
   */
  test('isVersionInBounds', () => {
    assert.ok(
      isVersionInBounds('0.1.1', '0.1.0', '0.1.2'),
      'isVersionInBounds #00');
    // inclusive bounds
    assert.ok(
      isVersionInBounds('0.1.1', '0.1.1', '0.1.1'),
      'isVersionInBounds #01');
    // with beta
    assert.ok(
      isVersionInBounds('0.1.0', '0.0.5-beta.3', '0.2.0'),
      'isVersionInBounds #02');
  });


  /**
   * Tests for {@link DicomParser} using simple DICOM data.
   * Using remote file for CI integration.
   */
  test('Simple DICOM parsing - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      const buffer = b64urlToArrayBuffer(dwvTestSimple);

      assert.ok(hasDicomPrefix(buffer), 'Response has DICOM prefix.');

      // parse DICOM
      const dicomParser = new DicomParser();
      dicomParser.parse(buffer);

      const numRows = 32;
      const numCols = 32;

      // raw tags
      const rawTags = dicomParser.getDicomElements();
      // check values
      assert.equal(rawTags['00280010'].value[0], numRows,
        'Number of rows (raw)');
      assert.equal(
        rawTags['00280011'].value[0], numCols, 'Number of columns (raw)');
      // ReferencedImageSequence - ReferencedSOPInstanceUID
      assert.equal(rawTags['00081140'].value[0]['00081155'].value[0],
        '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094',
        'ReferencedImageSequence SQ (raw)');

      // wrapped tags
      const tags = dicomParser.getDicomElements();
      // wrong key
      assert.ok(typeof tags['12345678'] === 'undefined',
        'Wrong key fails if test');
      // empty key
      assert.ok(typeof tags[''] === 'undefined',
        'Empty key fails if test');
      // good key
      assert.ok(typeof tags['00280010'] !== 'undefined',
        'Good key passes if test');

      // zero value (passes test since it is a string)
      assert.equal(tags['00181318'].value[0], 0, 'Good key, zero value');
      // check values
      assert.equal(tags['00280010'].value[0], numRows, 'Number of rows');
      assert.equal(tags['00280011'].value[0], numCols, 'Number of columns');
      // ReferencedImageSequence - ReferencedSOPInstanceUID
      // only one item value -> returns the object directly
      // (no need for tags["ReferencedImageSequence")[0])
      assert.equal(tags['00081140'].value[0]['00081155'].value[0],
        '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094',
        'ReferencedImageSequence SQ');
    }
  );

  /**
   * Tests for {@link DicomParser} using simple DICOM data.
   * Using remote file for CI integration.
   */
  test('Simple DICOM parsing until tag',
    () => {
      const buffer = b64urlToArrayBuffer(dwvTestSimple);

      assert.ok(hasDicomPrefix(buffer), 'Response has DICOM prefix.');

      const getRefUID = function (tags) {
        return safeGet(safeGet(tags, '00081140'), '00081155');
      };

      const patientNameKey = '00100010';
      const patientIdKey = '00100020';
      const rowsKey = '00280010';
      const colsKey = '00280011';

      const patientName = 'dwv^PatientName';
      const patientId = 'dwv-patient-id123';
      const numRows = 32;
      const numCols = 32;
      const refUID = '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094';

      // test #0: parse until patient id
      const dicomParser0 = new DicomParser();
      const untilTag0 = new Tag('0010', '0020'); // patient id
      dicomParser0.parse(buffer, untilTag0);
      const tags0 = dicomParser0.getDicomElements();
      // check values
      assert.equal(
        dicomParser0.safeGet(patientNameKey), patientName, '#0 Patient name');
      assert.ok(
        typeof tags0[untilTag0.getKey()] === 'undefined',
        '#0 Until tag is not defined');
      assert.ok(
        typeof tags0[rowsKey] === 'undefined', '#0 Number of rows');
      assert.ok(
        typeof tags0[colsKey] === 'undefined', '#0 Number of columns');

      // test #1: parse until pixel data
      const dicomParser1 = new DicomParser();
      const untilTag1 = getPixelDataTag();
      dicomParser1.parse(buffer, untilTag1);
      const tags1 = dicomParser1.getDicomElements();
      // check values
      assert.equal(
        dicomParser1.safeGet(patientNameKey), patientName, '#1 Patient name');
      assert.equal(
        dicomParser1.safeGet(patientIdKey), patientId, '#1 Patient id');
      assert.equal(
        dicomParser1.safeGet(rowsKey), numRows, '#1 Number of rows');
      assert.equal(
        dicomParser1.safeGet(colsKey), numCols, '#1 Number of columns');
      assert.equal(
        getRefUID(tags1), refUID, '#1 ReferencedImageSequence SQ');
      assert.ok(
        typeof tags1[untilTag1.getKey()] === 'undefined',
        '#1 Until tag is not defined');
    }
  );

  /**
   * Tests for {@link DicomParser} using sequence test DICOM data.
   * Using remote file for CI integration.
   */
  test('DICOM sequence parsing - #DWV-REQ-IO-01-001 Load DICOM file(s)',
    () => {
      const buffer = b64urlToArrayBuffer(dwvTestSequence);

      assert.ok(hasDicomPrefix(buffer), 'Response has DICOM prefix.');

      // parse DICOM
      const dicomParser = new DicomParser();
      dicomParser.parse(buffer);
      // raw tags
      const tags = dicomParser.getDicomElements();
      assert.ok((Object.keys(tags).length !== 0), 'Got raw tags.');

      // ReferencedImageSequence: explicit sequence
      const seq00 = tags['00081140'].value;
      assert.equal(seq00.length, 3, 'ReferencedImageSequence length');
      assert.equal(seq00[0]['00081155'].value[0],
        '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094',
        'ReferencedImageSequence - item0 - ReferencedSOPInstanceUID');
      assert.equal(seq00[1]['00081155'].value[0],
        '1.3.12.2.1107.5.2.32.35162.2012021515511286933854090',
        'ReferencedImageSequence - item1 - ReferencedSOPInstanceUID');

      // SourceImageSequence: implicit sequence
      const seq01 = tags['00082112'].value;
      assert.equal(seq01.length, 3, 'SourceImageSequence length');
      assert.equal(seq01[0]['00081155'].value[0],
        '1.3.12.2.1107.5.2.32.35162.2012021515511672669154094',
        'SourceImageSequence - item0 - ReferencedSOPInstanceUID');
      assert.equal(seq01[1]['00081155'].value[0],
        '1.3.12.2.1107.5.2.32.35162.2012021515511286933854090',
        'SourceImageSequence - item1 - ReferencedSOPInstanceUID');

      // ReferencedPatientSequence: explicit empty sequence
      const seq10 = tags['00081120'].value;
      assert.equal(seq10.length, 0, 'ReferencedPatientSequence length');

      // ReferencedOverlaySequence: implicit empty sequence
      const seq11 = tags['00081130'].value;
      assert.equal(seq11.length, 0, 'ReferencedOverlaySequence length');

      // ReferringPhysicianIdentificationSequence: explicit empty item
      const seq12 = tags['00080096'].value;
      assert.equal(seq12[0].FFFEE000.value.length, 0,
        'ReferringPhysicianIdentificationSequence item length');

      // ConsultingPhysicianIdentificationSequence: implicit empty item
      const seq13 = tags['0008009D'].value;
      assert.equal(seq13.length, 0,
        'ConsultingPhysicianIdentificationSequence item length');

      // ReferencedStudySequence: explicit sequence of sequence
      const seq20 = tags['00081110'].value;
      // just one element
      //assert.equal(seq20.length, 2, "ReferencedStudySequence length");
      assert.equal(seq20[0]['0040A170'].value[0]['00080100'].value[0],
        '123456',
        'ReferencedStudySequence - seq - item0 - CodeValue');

      // ReferencedSeriesSequence: implicit sequence of sequence
      const seq21 = tags['00081115'].value;
      // just one element
      //assert.equal(seq21.length, 2, "ReferencedSeriesSequence length");
      assert.equal(seq21[0]['0040A170'].value[0]['00080100'].value[0],
        '789101',
        'ReferencedSeriesSequence - seq - item0 - CodeValue');

      // ReferencedInstanceSequence: explicit empty sequence of sequence
      const seq30 = tags['0008114A'].value;
      assert.equal(seq30[0]['0040A170'].value.length, 0,
        'ReferencedInstanceSequence - seq - length');

      // ReferencedVisitSequence: implicit empty sequence of sequence
      const seq31 = tags['00081125'].value;
      assert.equal(seq31[0]['0040A170'].value.length, 0,
        'ReferencedVisitSequence - seq - length');
    }
  );

  /**
   * Concatenate strings (as ASCII codes) and byte arrays.
   *
   * @param {...(string|number[])} parts The parts to concatenate.
   * @returns {number[]} The bytes.
   */
  const toBytes = (...parts) => parts.flatMap((part) =>
    typeof part === 'string'
      ? Array.from(part, (c) => c.charCodeAt(0))
      : part
  );

  /**
   * Get an explicit VR little endian DICOM element.
   *
   * @param {number} group The tag group.
   * @param {number} element The tag element.
   * @param {string} vr The VR (with a 16 bits VL).
   * @param {number[]} value The value bytes.
   * @returns {number[]} The element bytes.
   */
  const toElementBytes = (group, element, vr, value) => {
    if (value.length % 2 !== 0) {
      value = value.concat(0x20);
    }
    const tag = [group & 0xff, group >> 8, element & 0xff, element >> 8];
    const vl = [value.length & 0xff, value.length >> 8];
    return toBytes(tag, vr, vl, value);
  };

  /**
   * Get an explicit VR little endian DICOM buffer with a
   * SpecificCharacterSet and a PatientName.
   *
   * @param {string} charSet The SpecificCharacterSet value.
   * @param {number[]} nameBytes The PatientName value bytes.
   * @returns {ArrayBuffer} The DICOM buffer.
   */
  const getCharSetBuffer = (charSet, nameBytes) => {
    const meta = toElementBytes(0x0002, 0x0010, 'UI',
      toBytes('1.2.840.10008.1.2.1 '));
    const bytes = toBytes(
      new Array(128).fill(0),
      'DICM',
      toElementBytes(0x0002, 0x0000, 'UL', [meta.length, 0, 0, 0]),
      meta,
      toElementBytes(0x0008, 0x0005, 'CS', toBytes(charSet)),
      toElementBytes(0x0010, 0x0010, 'PN', nameBytes)
    );
    return new Uint8Array(bytes).buffer;
  };

  /**
   * Tests for SpecificCharacterSet ISO 2022 IR 149 (Korean) with
   * code extensions.
   */
  test('SpecificCharacterSet ISO 2022 IR 149 with code extensions', () => {
    const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});

    // korean: ISO 2022 IR 149, G1 designated with ESC $ ) C
    const escC = [0x1b, 0x24, 0x29, 0x43];
    const koreanName = toBytes(
      'Hong^Gildong=',
      escC, [0xfb, 0xf3], '^',
      escC, [0xd1, 0xce, 0xd4, 0xd7], '=',
      escC, [0xc8, 0xab], '^',
      escC, [0xb1, 0xe6, 0xb5, 0xbf]
    );
    const koreanParser = new DicomParser();
    koreanParser.parse(getCharSetBuffer('ISO 2022 IR 149', koreanName));
    assert.equal(
      koreanParser.getDicomElements()['00100010'].value[0],
      'Hong^Gildong=洪^吉洞=홍^길동',
      'Korean PatientName'
    );

    assert.equal(warnSpy.mock.calls.length, 0, 'No warning');
    warnSpy.mockRestore();
  });

  /**
   * Tests for {@link DicomParser} with a File Meta Information without
   * its group length (0002,0000).
   */
  test('Missing meta group length - ' +
    '#DWV-REQ-IO-08-001 Load DICOM without meta group length', () => {
    const warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});

    const sopClass = '1.2.840.10008.5.1.4.1.1.4';
    const name = 'Doe^John';
    // implicit VR little endian dataset element
    const nameValue = toBytes(name);
    const implicitName = toBytes(
      [0x10, 0x00, 0x10, 0x00],
      [nameValue.length, 0, 0, 0],
      nameValue
    );
    const bytes = toBytes(
      new Array(128).fill(0),
      'DICM',
      // no (0002,0000) nor (0002,0001)
      toElementBytes(0x0002, 0x0002, 'UI', toBytes(sopClass)),
      toElementBytes(0x0002, 0x0010, 'UI',
        toBytes(transferSyntaxKeywords.ImplicitVRLittleEndian)),
      implicitName
    );

    const dicomParser = new DicomParser();
    dicomParser.parse(new Uint8Array(bytes).buffer);
    const tags = dicomParser.getDicomElements();
    assert.ok(typeof tags['00020000'] === 'undefined', 'No group length');
    assert.equal(tags['00020002'].value[0], sopClass,
      'MediaStorageSOPClassUID');
    assert.equal(tags['00020010'].value[0],
      transferSyntaxKeywords.ImplicitVRLittleEndian, 'TransferSyntaxUID');
    assert.equal(tags['00100010'].value[0], name, 'PatientName');

    assert.equal(warnSpy.mock.calls.length, 1, 'One warning');
    warnSpy.mockRestore();
  });

  /**
   * Get the little endian bytes of a 32 bits unsigned integer.
   *
   * @param {number} value The value.
   * @returns {number[]} The bytes.
   */
  const toUint32Bytes = (value) => [
    value & 0xff,
    (value >> 8) & 0xff,
    (value >> 16) & 0xff,
    (value >>> 24) & 0xff
  ];

  /**
   * Get a sequence item, with an explicit length or with an undefined
   *   length and an item delimitation item.
   * Ref: [Item encoding]{@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_7.5.html#sect_7.5.1}.
   *
   * @param {string} uid The item ReferencedSOPInstanceUID.
   * @param {boolean} undefinedLength True for an undefined length item.
   * @returns {number[]} The item bytes.
   */
  const toItemBytes = (uid, undefinedLength) => {
    const value = toElementBytes(0x0008, 0x1155, 'UI', toBytes(uid));
    const itemTag = [0xfe, 0xff, 0x00, 0xe0];
    if (undefinedLength) {
      const itemDelim = [0xfe, 0xff, 0x0d, 0xe0, 0, 0, 0, 0];
      return toBytes(itemTag, toUint32Bytes(0xffffffff), value, itemDelim);
    }
    return toBytes(itemTag, toUint32Bytes(value.length), value);
  };

  /**
   * Get an explicit VR little endian DICOM buffer with a
   * ReferencedImageSequence followed by a PatientName.
   *
   * @param {number[]} items The sequence items bytes.
   * @param {boolean} undefinedLength True for an undefined length sequence.
   * @returns {ArrayBuffer} The DICOM buffer.
   */
  const getSequenceBuffer = (items, undefinedLength) => {
    const meta = toElementBytes(0x0002, 0x0010, 'UI',
      toBytes('1.2.840.10008.1.2.1 '));
    let sequence;
    if (undefinedLength) {
      const seqDelim = [0xfe, 0xff, 0xdd, 0xe0, 0, 0, 0, 0];
      sequence = toBytes([0x08, 0x00, 0x40, 0x11], 'SQ', [0, 0],
        toUint32Bytes(0xffffffff), items, seqDelim);
    } else {
      sequence = toBytes([0x08, 0x00, 0x40, 0x11], 'SQ', [0, 0],
        toUint32Bytes(items.length), items);
    }
    const bytes = toBytes(
      new Array(128).fill(0),
      'DICM',
      toElementBytes(0x0002, 0x0000, 'UL', [meta.length, 0, 0, 0]),
      meta,
      sequence,
      toElementBytes(0x0010, 0x0010, 'PN', toBytes('Doe^John'))
    );
    return new Uint8Array(bytes).buffer;
  };

  /**
   * Tests for {@link DicomParser} with sequences mixing explicit and
   *   undefined length items.
   * Ref: [Sequence delimitation]{@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_7.5.2.html}.
   */
  test('DICOM sequence parsing with mixed length items', () => {
    const uids = ['1.2.3.1', '1.2.3.22', '1.2.3.333', '1.2.3.4444'];
    const items = toBytes(
      toItemBytes(uids[0], false),
      toItemBytes(uids[1], true),
      toItemBytes(uids[2], false),
      toItemBytes(uids[3], true)
    );
    for (const undefinedLength of [true, false]) {
      const parser = new DicomParser();
      parser.parse(getSequenceBuffer(items, undefinedLength));
      const elements = parser.getDicomElements();
      const name = undefinedLength ? 'undefined' : 'explicit';

      const seq = elements['00081140'].value;
      assert.equal(seq.length, uids.length, `${name} sequence length`);
      for (let i = 0; i < uids.length; ++i) {
        assert.equal(seq[i]['00081155'].value[0], uids[i],
          `${name} sequence item${i} ReferencedSOPInstanceUID`);
        assert.equal(seq[i].FFFEE000.undefinedLength === true, i % 2 === 1,
          `${name} sequence item${i} undefined length`);
      }
      // the element after the sequence is read correctly
      assert.equal(elements['00100010'].value[0], 'Doe^John',
        `${name} sequence following PatientName`);

      // write and parse again
      const writer = new DicomWriter();
      const roundTripParser = new DicomParser();
      roundTripParser.parse(writer.getBuffer(elements));
      const roundTripSeq =
        roundTripParser.getDicomElements()['00081140'].value;
      assert.equal(roundTripSeq.length, uids.length,
        `${name} round trip sequence length`);
      for (let i = 0; i < uids.length; ++i) {
        assert.equal(roundTripSeq[i]['00081155'].value[0], uids[i],
          `${name} round trip item${i} ReferencedSOPInstanceUID`);
      }
    }
  });

  /**
   * Tests for {@link cleanString}.
   */
  test('cleanString', () => {
    // undefined
    assert.throws(function () {
      cleanString();
    },
    TypeError,
    'Cannot read properties of undefined (reading \'replace\')',
    'cleanstring undefined throws.');
    // null
    assert.throws(function () {
      cleanString(null);
    },
    TypeError,
    'Cannot read properties of null (reading \'replace\')',
    'cleanstring null throws.');
    // number
    assert.throws(function () {
      cleanString(3);
    },
    TypeError,
    'inputStr.replace is not a function',
    'cleanstring number throws.');
    // empty
    assert.equal(cleanString(''), '', 'Clean empty');
    // short
    assert.equal(cleanString('a'), 'a', 'Clean short');
    // special
    const special = '\0';
    assert.equal(cleanString(special), '', 'Clean just special');
    // regular
    let str = ' El cielo azul ';
    let refStr = 'El cielo azul';
    assert.equal(cleanString(str), refStr, 'Clean regular');
    // regular with special
    str = ` El cielo azul${special}`;
    refStr = 'El cielo azul';
    assert.equal(
      cleanString(str), refStr, 'Clean regular with special');
    // regular with special and ending space
    str = ` El cielo azul ${special}`;
    refStr = 'El cielo azul';
    assert.equal(
      cleanString(str), refStr, 'Clean regular with special 2');
    // regular with special before ending space
    str = ` El cielo azul${special} `;
    refStr = 'El cielo azul';
    assert.equal(
      cleanString(str), refStr, 'Clean regular with special 3');
    // regular with multiple specials
    str = `El cielo${special} azul${special}${special}`;
    refStr = 'El cielo azul';
    assert.equal(
      cleanString(str), refStr, 'Clean regular with multiple specials');
  });

  /**
   * Tests for {@link DicomParser} using DICOMDIR data.
   * Using remote file for CI integration.
   */
  test('DICOMDIR parsing - #DWV-REQ-IO-02-004 Load DICOMDIR URL',
    () => {
      // get the file list
      const list = getFileListFromDicomDir(
        b64urlToArrayBuffer(dwvDicomDir)
      );

      // check file list
      const nFilesSeries0Study0 = 23;
      const nFilesSeries1Study0 = 20;
      const nFilesSeries0Study1 = 1;
      assert.equal(list.length, 2, 'Number of study');
      assert.equal(list[0].length, 2, 'Number of series in first study');
      assert.equal(list[1].length, 1, 'Number of series in second study');
      assert.equal(
        list[0][0].length,
        nFilesSeries0Study0,
        'Study#0:Series#0 number of files');
      assert.equal(
        list[0][1].length,
        nFilesSeries1Study0,
        'Study#0:Series#1 number of files');
      assert.equal(
        list[1][0].length,
        nFilesSeries0Study1,
        'Study#1:Series#0 number of files'
      );

      // files
      const files00 = [];
      let iStart = 0;
      let iEnd = nFilesSeries0Study0;
      for (let i = iStart; i < iEnd; ++i) {
        files00.push(`IMAGES/IM${i}`);
      }
      assert.deepEqual(list[0][0], files00, 'Study#0:Series#0 file names');
      const files01 = [];
      iStart = iEnd;
      iEnd += nFilesSeries1Study0;
      for (let i = iStart; i < iEnd; ++i) {
        files01.push(`IMAGES/IM${i}`);
      }
      assert.deepEqual(list[0][0], files00, 'Study#0:Series#1 file names');
      const files10 = [];
      iStart = iEnd;
      iEnd += nFilesSeries0Study1;
      for (let i = iStart; i < iEnd; ++i) {
        files10.push(`IMAGES/IM${i}`);
      }
      assert.deepEqual(list[0][0], files00, 'Study#1:Series#0 file names');
    }
  );

  /**
   * Write then parse data elements with the input pixel data.
   *
   * @param {number} pixelRepresentation The pixel representation.
   * @param {string} pixelTagKey The pixel data tag key.
   * @param {object} pixelElement The pixel data element.
   * @returns {object} The parsed pixel data element.
   */
  const writeAndParsePixels = function (
    pixelRepresentation, pixelTagKey, pixelElement) {
    const tags = {
      Modality: 'RTDOSE',
      SOPClassUID: '1.2.840.10008.5.1.4.1.1.481.2',
      MediaStorageSOPClassUID: '1.2.840.10008.5.1.4.1.1.481.2',
      SOPInstanceUID: '1.2.826.0.1.3680043.9.7278.1.3333.1',
      MediaStorageSOPInstanceUID: '1.2.826.0.1.3680043.9.7278.1.3333.1',
      StudyInstanceUID: '1.2.826.0.1.3680043.9.7278.1.1111.1',
      SeriesInstanceUID: '1.2.826.0.1.3680043.9.7278.1.2222.1',
      TransferSyntaxUID: transferSyntaxKeywords.ExplicitVRLittleEndian,
      PhotometricInterpretation: 'MONOCHROME2',
      SamplesPerPixel: 1,
      PixelRepresentation: pixelRepresentation,
      Rows: 2,
      Columns: 2,
      BitsAllocated: 32,
      BitsStored: 32,
      HighBit: 31
    };
    const elements = generateDataElements(tags)[0];
    delete elements['7FE00010'];
    elements[pixelTagKey] = pixelElement;

    const parser = new DicomParser();
    parser.parse(new DicomWriter().getBuffer(elements));
    return parser.getDicomElements()[pixelTagKey];
  };

  /**
   * Tests for 32 bits integer pixel data parsing.
   */
  test('32 bits integer pixel data parsing', () => {
    // unsigned: values above 16 bits
    const uValues = new Uint32Array([0, 65536, 123456789, 4294967295]);
    const uElement = writeAndParsePixels(0, '7FE00010', {
      tag: getPixelDataTag(),
      vr: 'OW',
      vl: uValues.byteLength,
      value: uValues
    });
    assert.ok(uElement.value[0] instanceof Uint32Array, 'unsigned type');
    assert.deepEqual(Array.from(uElement.value[0]), Array.from(uValues),
      'unsigned values');

    // signed
    const sValues = new Int32Array([-2147483648, -1, 70000, 2147483647]);
    const sElement = writeAndParsePixels(1, '7FE00010', {
      tag: getPixelDataTag(),
      vr: 'OW',
      vl: sValues.byteLength,
      value: sValues
    });
    assert.ok(sElement.value[0] instanceof Int32Array, 'signed type');
    assert.deepEqual(Array.from(sElement.value[0]), Array.from(sValues),
      'signed values');
  });

  /**
   * Tests for float pixel data parsing.
   */
  test('Float pixel data parsing', () => {
    const values = new Float32Array([-1.5, 0, 0.25, 1234.5]);
    const element = writeAndParsePixels(0, '7FE00008', {
      tag: new Tag('7FE0', '0008'),
      vr: 'OF',
      vl: values.byteLength,
      value: values
    });
    assert.ok(element.value[0] instanceof Float32Array, 'float type');
    assert.deepEqual(Array.from(element.value[0]), Array.from(values),
      'float values');
  });

  /**
   * Tests for {@link getTypedArrayLike}.
   */
  test('getTypedArrayLike', () => {
    const arrays = [
      new Uint8Array(1),
      new Int8Array(1),
      new Uint16Array(1),
      new Int16Array(1),
      new Uint32Array(1),
      new Int32Array(1),
      new Float32Array(1),
      new Float64Array(1)
    ];
    for (const array of arrays) {
      const res = getTypedArrayLike(array, 3);
      assert.equal(res.constructor, array.constructor,
        `${array.constructor.name} type`);
      assert.equal(res.length, 3, `${array.constructor.name} length`);
    }
  });

  /**
   * Tests for {@link getTransferSyntaxName} and
   *   {@link getSyntaxDecompressionName}.
   */
  test('transferSyntax', () => {
    // known syntax
    assert.equal(
      getTransferSyntaxName(transferSyntaxKeywords.JPEGBaseline8Bit),
      'JPEG Baseline (Process 1)', 'jpeg baseline name');
    assert.equal(
      getSyntaxDecompressionName(transferSyntaxKeywords.JPEG2000),
      'jpeg2000', 'jpeg 2000 decompression');
    // syntax added in 2024a: named but not decoded
    assert.equal(
      getTransferSyntaxName(transferSyntaxKeywords.HTJ2KLossless),
      'High-Throughput JPEG 2000 Image Compression (Lossless Only)',
      'htj2k lossless name');
    for (const syntax of [
      transferSyntaxKeywords.HTJ2KLossless,
      transferSyntaxKeywords.HTJ2KLosslessRPCL,
      transferSyntaxKeywords.HTJ2K
    ]) {
      assert.isUndefined(getSyntaxDecompressionName(syntax),
        `no decompression for ${syntax}`);
    }
    // unknown syntax
    assert.equal(getTransferSyntaxName('1.2.3'), 'Unknown', 'unknown name');
  });

  /**
   * Tests for the dictionary edition.
   */
  test('dictionary', () => {
    // FrameType (0008,9007) VM is 4-5 since 2024a
    assert.equal(dictionary['0008']['9007'][1], '4-5', 'FrameType VM');
  });

  // 8 bits colour data with an odd number of bytes: the written pixel
  // data ends with a padding byte that the parser must not return
  test('padded 8 bits colour pixel data', () => {
    const config = structuredClone(syntheticImgData[2]);
    config.tags.Rows = 5;
    config.tags.Columns = 7;
    const elements = getStructureElementsList(
      config, '1.2.840.10008.1.2.1', singleSliceStructure)[0];
    const values = getAnyPixelDataElement(elements).value;
    assert.equal(values.length, 5 * 7 * 3, 'unpadded generated values');

    const buffer = new DicomWriter().getBuffer(elements);
    const dicomParser = new DicomParser();
    dicomParser.parse(buffer);
    const parsed = dicomParser.getDicomElements()['7FE00010'].value[0];
    assert.deepEqual(
      Array.from(parsed), Array.from(values),
      'pixel data without the padding byte');
  });

  // a compressed item that is one byte longer than the image size
  // is not padded, the parser must return all of it
  test('encapsulated 8 bits colour pixel data', () => {
    const config = structuredClone(syntheticImgData[2]);
    config.tags.Rows = 5;
    config.tags.Columns = 7;
    // JPEG baseline
    const elements = getStructureElementsList(
      config, '1.2.840.10008.1.2.4.50', singleSliceStructure)[0];
    const fragment = new Uint8Array(5 * 7 * 3 + 1).fill(1);
    // end of image marker
    fragment.set([0xFF, 0xD9], fragment.length - 2);
    const pixelElement = getAnyPixelDataElement(elements);
    pixelElement.vr = 'OB';
    pixelElement.undefinedLength = true;
    pixelElement.value = [fragment];

    const buffer = new DicomWriter().getBuffer(elements);
    const dicomParser = new DicomParser();
    dicomParser.parse(buffer);
    const parsed = dicomParser.getDicomElements()['7FE00010'].value;
    // first item is the basic offset table
    assert.deepEqual(
      Array.from(parsed[parsed.length - 1]), Array.from(fragment),
      'complete compressed item');
  });

});
