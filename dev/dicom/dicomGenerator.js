
import {getTypedArray} from '../../src/dicom/dicomParser.js';
import {getPixelDataTag, Tag} from '../../src/dicom/dicomTag.js';
import {
  getOrientationName,
  Orientation,
} from '../../src/math/orientation.js';
import {
  getElementsFromSimpleTagValues
} from '../../src/dicom/simpleTagValues.js';
import {
  DicomWriter,
  getUID
} from '../../src/dicom/dicomWriter.js';
import {transferSyntaxKeywords} from '../../src/dicom/dictionary.js';

import {
  BinaryPixGenerator
} from './binaryPixGenerator.js';
import {
  FilePixGenerator,
  fileCheckTags
} from './filePixGenerator.js';
import {
  GradSquarePixGenerator
} from './gradSquarePixGenerator.js';
import {
  MPRPixGenerator,
  mprCheckTags
} from './mprPixGenerator.js';
import {
  SquarePixGenerator
} from './squarePixGenerator.js';
import {
  StringPixGenerator
} from './stringPixGenerator.js';
import {encodeRleFrame} from './rleEncoder.js';

import JSZip from 'jszip';

/**
 * @import {DataElement} from '../../src/dicom/dataElement.js;
 * @import {SimpleTagValue} from '../../src/dicom/simpleTagValues.js;
 */

/**
 * @typedef {Object} GenerateOptions
 * @property {string} pixelGeneratorName The name of
 *   the pixel generator to use, defaults to gradSquare.
 * @property {number} numberOfSlices The number of files per time
 *   point, default to 1. Without frames3D, one file per spatial slice
 *   (ImagePositionPatient from the slice index). With frames3D, each
 *   file holds a full volume and the slice index is used as the
 *   frames TemporalPositionIndex (unless frameTemporalPositions
 *   is set).
 * @property {number} numberOfFrames The number of time points
 *   (generation outer loop), default to 1. The total number of
 *   generated files is numberOfFrames * numberOfSlices, ordered
 *   time point first then slice. Without frames3D and if greater
 *   than 1, each file gets the time point index (0-based) as
 *   TemporalPositionIdentifier. With frames3D, it only repeats the
 *   files, no time information is added. Not to be confused with
 *   the NumberOfFrames tag (number of frames per file, taken
 *   from the input tags).
 * @property {number} sliceNumber The slice number,
 *   default to 0.
 * @property {Array} images The images to pass to file
 *   capable generators.
 * @property {object} segmentSquares Per-segment square bounds
 *   keyed by segment number string. Each entry has
 *   {minI, maxI, minJ, maxJ}. The segment of a SEG frame is the
 *   ReferencedSegmentNumber of its per-frame functional groups (the
 *   frame number if not present).
 * @property {string} modality The DICOM modality to generate pixel
 *   data for, defaults to the tags' Modality.
 * @property {boolean} frames3D Add per-frame positions (frames
 *   as spatial slices).
 * @property {number[]} framePositionOrder With frames3D, the slice
 *   position of each frame, defaults to the frame number.
 * @property {number[]} frameTemporalPositions With frames3D, the
 *   TemporalPositionIndex of each frame, defaults to the time index.
 * @property {number[]} frameBValues With frames3D, the diffusion
 *   b-value of each frame (in a MRDiffusionSequence), defaults to none.
 */

/**
 * @typedef {Object} WriterOptions
 * @property {boolean} useUnVrForPrivateSq The use
 *   UN VR for private sequence flag..
 * @property {Object} writerRules The writer rules.
 * @property {boolean} addMissingTags Writer add missing flag.
 */

/**
 * Get the rank of each value in the sorted list of distinct values.
 *
 * @param {number[]} values The values.
 * @returns {number[]} The ranks.
 */
function getRanks(values) {
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  return values.map(value => sorted.indexOf(value));
}

// List of pixel generators
export const _pixelGenerators = {
  binary: {generator: BinaryPixGenerator},
  file: {generator: FilePixGenerator, checkTags: fileCheckTags},
  gradSquare: {generator: GradSquarePixGenerator},
  mpr: {generator: MPRPixGenerator, checkTags: mprCheckTags},
  square: {generator: SquarePixGenerator},
  string: {generator: StringPixGenerator}
};

// List of required tags for generating pixel data
const _requiredPixelTags = [
  'TransferSyntaxUID',
  'Rows',
  'Columns',
  'BitsAllocated',
  'SamplesPerPixel',
  'PhotometricInterpretation'
];

/**
 * Check a list of input tags against a required list.
 *
 * @param {Record<string, SimpleTagValue>} tags The tags to check.
 * @param {string[]} requiredTags Array of tag names.
 * @param {boolean} withLog Flag to log errors or not.
 * @returns {boolean} True if all required tags are present in the input.
 */
export function checkTags(tags, requiredTags, withLog) {
  if (typeof withLog === 'undefined') {
    withLog = false;
  }
  let check = true;
  for (let i = 0; i < requiredTags.length; ++i) {
    if (typeof tags[requiredTags[i]] === 'undefined') {
      if (withLog) {
        console.log(`Missing ${
          requiredTags[i] } for pixel generation.`);
      }
      check = false;
      break;
    }
  }
  return check;
}

/**
 * Get the DICOM pixel data from a DICOM tags object.
 *
 * @param {Record<string, SimpleTagValue>} tags The DICOM tags object.
 * @param {GenerateOptions} [genOptions] The options for pixel generation.
 * @returns {DataElement} The DICOM pixel data element.
 */
export function generatePixelDataFromJSONTags(
  tags, genOptions) {
  if (typeof genOptions === 'undefined') {
    genOptions = {};
  }
  // defaults
  if (typeof genOptions.pixelGeneratorName === 'undefined') {
    if (tags.Modality === 'SEG') {
      // simple binary generator
      genOptions.pixelGeneratorName = 'binary';
    } else {
      // grad square generator
      genOptions.pixelGeneratorName = 'string';
    }
  }
  if (typeof genOptions.sliceNumber === 'undefined') {
    genOptions.sliceNumber = 0;
  }
  if (typeof genOptions.numberOfSlices === 'undefined') {
    genOptions.numberOfSlices = 1;
  }
  if (typeof genOptions.modality === 'undefined') {
    genOptions.modality = tags.Modality;
  }

  // check tags
  if (!checkTags(tags, _requiredPixelTags, true)) {
    throw new Error('Missing meta data for dicom creation.');
  }
  // float pixel data: 32 bits without PixelRepresentation or 64 bits
  // (see the Floating Point Image Pixel module)
  const isFloat = tags.BitsAllocated === 64 ||
    (tags.BitsAllocated === 32 &&
      typeof tags.PixelRepresentation === 'undefined');
  if (!isFloat && !checkTags(tags, ['PixelRepresentation'], true)) {
    throw new Error('Missing meta data for dicom creation.');
  }
  // float pixel data cannot be encapsulated (see PS3.5 A.4)
  if (isFloat &&
    tags.TransferSyntaxUID === transferSyntaxKeywords.RLELossless) {
    throw new Error('Float pixel data cannot be RLE encoded.');
  }

  // extract info from tags
  const numberOfRows = tags.Rows;
  const numberOfColumns = tags.Columns;
  let numberOfFrames = 1;
  if (typeof tags.NumberOfFrames !== 'undefined') {
    numberOfFrames = tags.NumberOfFrames;
  }
  const bitsAllocated = tags.BitsAllocated;
  const pixelRepresentation = tags.PixelRepresentation;
  const samplesPerPixel = tags.SamplesPerPixel;
  // trim in case config contains padding
  const photometricInterpretation = tags.PhotometricInterpretation.trim();

  const sliceLength = numberOfRows * numberOfColumns;
  const dataLength = sliceLength * numberOfFrames * samplesPerPixel;

  // check values
  if (samplesPerPixel !== 1 && samplesPerPixel !== 3) {
    throw new Error(
      `Unsupported SamplesPerPixel for pixel generation: ${
        samplesPerPixel }`);
  }
  if ((samplesPerPixel === 1 && !(photometricInterpretation === 'MONOCHROME1' ||
    photometricInterpretation === 'MONOCHROME2')) ||
    (samplesPerPixel === 3 && photometricInterpretation !== 'RGB')) {
    throw new Error(
      `Unsupported PhotometricInterpretation for pixel generation: ${
        photometricInterpretation } with SamplesPerPixel: ${samplesPerPixel}`);
  }

  let numberOfSamples = 1;
  let numberOfColourPlanes = 1;
  if (samplesPerPixel === 3) {
    if (typeof tags.PlanarConfiguration === 'undefined') {
      throw new Error('Missing PlanarConfiguration for pixel generation.');
    }
    const planarConfiguration = tags.PlanarConfiguration;
    if (planarConfiguration !== 0 && planarConfiguration !== 1) {
      throw new Error(
        `Unsupported PlanarConfiguration for pixel generation: ${
          planarConfiguration }`);
    }
    if (planarConfiguration === 0) {
      numberOfSamples = 3;
    } else {
      numberOfColourPlanes = 3;
    }
  }

  // create pixel array
  let pixels;
  if (isFloat) {
    if (bitsAllocated === 32) {
      pixels = new Float32Array(dataLength);
    } else {
      pixels = new Float64Array(dataLength);
    }
  } else {
    pixels = getTypedArray(
      bitsAllocated, pixelRepresentation, dataLength);
  }

  // pixels generator
  if (typeof _pixelGenerators[genOptions.pixelGeneratorName] === 'undefined') {
    throw new Error(
      `Unknown PixelData generator: ${genOptions.pixelGeneratorName}`
    );
  }
  const GeneratorClass =
    _pixelGenerators[genOptions.pixelGeneratorName].generator;
  // SEG: segment number of each frame, from its per-frame functional
  // groups (SegmentIdentificationSequence)
  let frameSegmentNumbers;
  if (tags.Modality === 'SEG') {
    frameSegmentNumbers = tags.PerFrameFunctionalGroupsSequence?.value
      .map((item) => item.SegmentIdentificationSequence?.value[0]
        ?.ReferencedSegmentNumber);
  }
  // frames3D: frame volume index from the per frame volume ids
  let frameVolumes;
  if (typeof genOptions.frameTemporalPositions !== 'undefined') {
    frameVolumes = getRanks(genOptions.frameTemporalPositions);
  } else if (typeof genOptions.frameBValues !== 'undefined') {
    frameVolumes = getRanks(genOptions.frameBValues);
  }
  const generator = new GeneratorClass({
    numberOfColumns,
    numberOfRows,
    numberOfSlices: genOptions.numberOfSlices,
    numberOfFrames,
    numberOfSamples,
    numberOfColourPlanes,
    photometricInterpretation,
    imageOrientationPatient: tags.ImageOrientationPatient,
    segmentSquares: genOptions.segmentSquares,
    frameSegmentNumbers,
    modality: genOptions.modality,
    frames3D: genOptions.frames3D,
    framePositions: genOptions.framePositionOrder,
    frameVolumes
  });
  if (typeof generator.setImages !== 'undefined' &&
    typeof genOptions.images !== 'undefined') {
    generator.setImages(genOptions.images);
  }
  if (typeof generator.setNumberOfSlices !== 'undefined') {
    generator.setNumberOfSlices(genOptions.numberOfSlices);
  }
  generator.generate(
    pixels,
    genOptions.sliceNumber,
    genOptions.frameNumber
  );

  // float pixel data: dedicated tags, non integer values
  if (isFloat) {
    for (let i = 0; i < pixels.length; ++i) {
      pixels[i] /= 10;
    }
    let tag = new Tag('7FE0', '0008');
    let vr = 'OF';
    if (bitsAllocated === 64) {
      tag = new Tag('7FE0', '0009');
      vr = 'OD';
    }
    return {
      tag,
      vr,
      vl: pixels.byteLength,
      value: pixels
    };
  }

  // RLE: encapsulated pixel data, one fragment per frame
  if (tags.TransferSyntaxUID === transferSyntaxKeywords.RLELossless) {
    const frameLength = sliceLength * samplesPerPixel;
    const fragments = [];
    for (let f = 0; f < numberOfFrames; ++f) {
      const frame = pixels.subarray(f * frameLength, (f + 1) * frameLength);
      fragments.push(encodeRleFrame(frame, bitsAllocated,
        samplesPerPixel, tags.PlanarConfiguration));
    }
    return {
      tag: getPixelDataTag(),
      vr: 'OB',
      vl: 0,
      value: fragments,
      undefinedLength: true
    };
  }

  // create and return the DICOM element
  let vr = 'OW';
  if (bitsAllocated === 8) {
    vr = 'OB';
  }
  const pixVL = pixels.BYTES_PER_ELEMENT * dataLength;
  return {
    tag: getPixelDataTag(),
    vr,
    vl: pixVL,
    value: pixels
  };
};

/**
 * Extract the image data from an image.
 *
 * @param {Image} image The image to get the data from.
 * @returns {object} The image data buffer.
 */
export function getImageDataData(image) {
  // draw the image in the canvas in order to get its data
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  // get the image data
  const imageData = ctx.getImageData(0, 0, image.width, image.height);
  // data.data
  return imageData.data;
};

/**
 * Is an input modality an image modality.
 *
 * @param {string} modality The data modality
 * @returns {boolean} True if image type.
 */
export function isImageModality(modality) {
  let res = false;
  if (typeof modality !== 'undefined') {
    res = modality !== 'KO' && modality !== 'RTSTRUCT' && modality !== 'SR';
  }
  return res;
}

/**
 * Is an input modality a multi slice image modality.
 *
 * @param {string} modality The data modality
 * @returns {boolean} True if multi-slice type.
 */
export function isMultiSliceModality(modality) {
  let res = false;
  if (typeof modality !== 'undefined') {
    res = isImageModality(modality) && modality !== 'SEG';
  }
  return res;
}

/**
 * Generate dicom elements.
 *
 * @param {Record<string, SimpleTagValue>} tags The tags.
 * @param {GenerateOptions} [genOptions] The options for pixel generation.
 * @returns {Record<string, DataElement>} The data elements.
 */
function generateSingleFileDataElements(tags0, genOptions) {
  const tags = structuredClone(tags0);
  if (typeof genOptions === 'undefined') {
    genOptions = {};
  }
  if (typeof genOptions.sliceNumber === 'undefined') {
    genOptions.sliceNumber = 0;
  }

  // image position
  let sliceSpacing = 1;
  if (typeof tags.SpacingBetweenSlices !== 'undefined') {
    sliceSpacing = tags.SpacingBetweenSlices;
  } else if (typeof tags.PixelSpacing !== 'undefined') {
    // assume cubic pixels
    sliceSpacing = tags.PixelSpacing[0];
  }
  const orientationName =
    getOrientationName(tags.ImageOrientationPatient);

  const getIpp = function (sliceNumber) {
    let ipp;
    if (orientationName === Orientation.Axial) {
      ipp = [0, 0, sliceNumber * sliceSpacing];
    } else if (orientationName === Orientation.Coronal) {
      ipp = [0, sliceNumber * sliceSpacing, 0];
    } else if (orientationName === Orientation.Sagittal) {
      ipp = [sliceNumber * sliceSpacing, 0, 0];
    }
    return ipp;
  };

  if (genOptions.frames3D) {
    // store in func groups
    const pixMesSq = {
      value: [{
        PixelSpacing: tags.PixelSpacing,
        SpacingBetweenSlices: sliceSpacing
      }]
    };
    const orientSq = {
      value: [{
        ImageOrientationPatient: tags.ImageOrientationPatient
      }]
    };
    tags.SharedFunctionalGroupsSequence = {
      value: [{
        PixelMeasuresSequence: pixMesSq,
        PlaneOrientationSequence: orientSq
      }]
    };

    const perFrameValues = [];
    for (let k = 0; k < tags.NumberOfFrames; ++k) {
      const perFrameValue = {
        FrameContentSequence: {
          value: [{
            DimensionIndexValues: [1, k, 1],
            TemporalPositionIndex:
              typeof genOptions.frameTemporalPositions !== 'undefined'
                ? genOptions.frameTemporalPositions[k] : genOptions.timeIndex
          }]
        },
        PlanePositionSequence: {
          value: [{
            ImagePositionPatient: getIpp(
              typeof genOptions.framePositionOrder !== 'undefined'
                ? genOptions.framePositionOrder[k] : k)
          }]
        }
      };
      if (typeof genOptions.frameBValues !== 'undefined') {
        perFrameValue.MRDiffusionSequence = {
          value: [{
            DiffusionBValue: genOptions.frameBValues[k]
          }]
        };
      }
      perFrameValues.push(perFrameValue);
    }
    tags.PerFrameFunctionalGroupsSequence = {
      value: perFrameValues
    };

  } else {
    // non image data (for ex RTSTRUCT) has no position and enhanced
    //   multi-frame data (for ex SEG) holds the positions in its
    //   per-frame functional groups, a top level one is not in their IOD
    if (isImageModality(tags.Modality) &&
      typeof tags.PerFrameFunctionalGroupsSequence === 'undefined') {
      tags.ImagePositionPatient = getIpp(genOptions.sliceNumber);
    }
    if (typeof genOptions.frameNumber !== 'undefined' &&
      typeof genOptions.numberOfFrames !== 'undefined' &&
      genOptions.numberOfFrames > 1
    ) {
      tags.TemporalPositionIdentifier = genOptions.frameNumber;
    }
  }

  // instance index: time point first then slice
  // (same order as generateDataElements)
  const numberOfSlices = genOptions.numberOfSlices ?? 1;
  const numberOfFrames = genOptions.numberOfFrames ?? 1;
  const frameNumber = genOptions.frameNumber ?? 0;
  const instanceIndex = frameNumber * numberOfSlices + genOptions.sliceNumber;
  if (numberOfSlices * numberOfFrames > 1) {
    tags.SOPInstanceUID = `${tags.SOPInstanceUID}.${instanceIndex}`;
    if (typeof tags.MediaStorageSOPInstanceUID !== 'undefined') {
      tags.MediaStorageSOPInstanceUID = tags.SOPInstanceUID;
    }
  }
  // instance number
  tags.InstanceNumber = instanceIndex.toString();

  // convert JSON to DICOM element object
  const dicomElements = getElementsFromSimpleTagValues(tags);
  // pixels
  if (isImageModality(tags.Modality)) {
    const pixelElement = generatePixelDataFromJSONTags(tags, genOptions);
    dicomElements[pixelElement.tag.getKey()] = pixelElement;
  }

  return dicomElements;
}

/**
 * Generate dicom data elements.
 *
 * @param {Record<string, SimpleTagValue>} tags The tags.
 * @param {GenerateOptions} [genOptions] The options for pixel generation.
 * @returns {Record<string, DataElement>[]} The list of data elements.
 */
export function generateDataElements(tags, genOptions) {
  if (typeof genOptions === 'undefined') {
    genOptions = {};
  }
  let numberOfSlices = 1;
  if (typeof genOptions.numberOfSlices !== 'undefined') {
    numberOfSlices = genOptions.numberOfSlices;
  }
  let numberOfFrames = 1;
  if (typeof genOptions.numberOfFrames !== 'undefined') {
    numberOfFrames = genOptions.numberOfFrames;
  }
  const daList = [];
  for (let f = 0; f < numberOfFrames; ++f) {
    genOptions.frameNumber = f;
    for (let k = 0; k < numberOfSlices; ++k) {
      genOptions.sliceNumber = k;
      if (genOptions.frames3D) {
        genOptions.timeIndex = k;
      }
      const da = generateSingleFileDataElements(tags, genOptions);
      daList.push(da);
    }
  }
  return daList;
}

/**
 * Generate one slice buffer.
 *
 * @param {Record<string, DataElement>} dataElements The data elements.
 * @param {WriterOptions} [writerOptions] The options for dicom write.
 * @returns {ArrayBuffer} A buffer with the slice DICOM data.
 */
function generateSliceBuffer(
  dataElements, writerOptions) {
  // create writer
  const writer = new DicomWriter();
  if (typeof writerOptions !== 'undefined') {
    if (typeof writerOptions.useUnVrForPrivateSq !== 'undefined') {
      writer.setUseUnVrForPrivateSq(writerOptions.useUnVrForPrivateSq);
    }
    if (typeof writerOptions.writerRules !== 'undefined') {
      writer.setRules(writerOptions.writerRules, writerOptions.addMissingTags);
    }
  }
  return writer.getBuffer(dataElements);
}

/**
 * Generate multiple slice buffer.
 *
 * @param {Record<string, DataElement>} dataElementsList The list
 *   of data elements.
 * @param {WriterOptions} [writerOptions] The options for dicom write.
 * @returns {ArrayBuffer[]} An array of buffers with the slice DICOM data.
 */
export function generateSliceBuffers(
  dataElementsList, writerOptions) {
  const buffers = [];
  for (const da of dataElementsList) {
    buffers.push(generateSliceBuffer(da, writerOptions));
  }
  return buffers;
}

/**
 * Generate multipe slices and create zip.
 *
 * @param {ArrayBuffer[]} buffers The dicom buffers.
 * @param {Function} zipCallback Callback once zip is ready.
 */
export function zipBuffers(
  buffers,
  zipCallback) {
  const zip = new JSZip();
  // generate slices
  for (let k = 0; k < buffers.length; ++k) {
    const blob = new Blob([buffers[k]], {type: 'application/dicom'});
    zip.file(`dwv-generated-slice${k}.dcm`, blob);
  }
  // finish
  zip.generateAsync({type: 'blob'}).then(zipCallback);
}

/**
 * Add a date and time to input tags if not present:
 * study, series and content date and time (structure set date and
 * time for an RTSTRUCT).
 *
 * @param {Record<string, SimpleTagValue>} tags The tags.
 * @param {Date} [now] Optional date to use, defaults to the current date.
 */
export function addDates(tags, now) {
  if (typeof now === 'undefined') {
    now = new Date();
  }
  const dateStr = now.getFullYear().toString() +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0');
  const timeStr = now.getHours().toString().padStart(2, '0') +
    now.getMinutes().toString().padStart(2, '0') +
    now.getSeconds().toString().padStart(2, '0');

  // study
  if (typeof tags.StudyDate === 'undefined') {
    tags.StudyDate = dateStr;
  }
  if (typeof tags.StudyTime === 'undefined') {
    tags.StudyTime = timeStr;
  }

  // series
  if (typeof tags.SeriesDate === 'undefined') {
    tags.SeriesDate = dateStr;
  }
  if (typeof tags.SeriesTime === 'undefined') {
    tags.SeriesTime = timeStr;
  }

  // content: an RT structure set has no content date and time,
  //   its own date and time are in the Structure Set Module
  // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.8.5.html
  if (tags.Modality === 'RTSTRUCT') {
    if (typeof tags.StructureSetDate === 'undefined') {
      tags.StructureSetDate = dateStr;
    }
    if (typeof tags.StructureSetTime === 'undefined') {
      tags.StructureSetTime = timeStr;
    }
  } else {
    if (typeof tags.ContentDate === 'undefined') {
      tags.ContentDate = dateStr;
    }
    if (typeof tags.ContentTime === 'undefined') {
      tags.ContentTime = timeStr;
    }
  }
}

/**
 * Default patient related tags: patient names, id, birth date and sex
 * from the Patient Module
 * {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.7.html#sect_C.7.1.1},
 * and the referring physician name from the General Study Module
 * {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.7.2.html#sect_C.7.2.1}.
 */
export const defaultPatientInfo = {
  PatientName: 'dwv^PatientName',
  PatientID: '0123456',
  PatientBirthDate: '19700101',
  PatientSex: 'O',
  OtherPatientNames: 'dwv^PatientOtherName',
  ReferringPhysicianName: 'dwv^ReferringPhysicianName'
};

/**
 * Add default patient related tags to input tags if not present.
 *
 * @param {Record<string, SimpleTagValue>} tags The tags.
 */
export function addPatientInfo(tags) {
  for (const [name, value] of Object.entries(defaultPatientInfo)) {
    if (typeof tags[name] === 'undefined') {
      tags[name] = value;
    }
  }
}

/**
 * Add default instance identifiers to input tags if not present:
 * a StudyID, a SeriesNumber, a new SOPInstanceUID and
 * a MediaStorageSOPInstanceUID equal to it, and a MediaStorageSOPClassUID
 * equal to the SOPClassUID.
 *
 * @param {Record<string, SimpleTagValue>} tags The tags.
 */
export function addInstanceIds(tags) {
  if (typeof tags.StudyID === 'undefined') {
    tags.StudyID = '1';
  }
  if (typeof tags.SeriesNumber === 'undefined') {
    tags.SeriesNumber = 1;
  }
  if (typeof tags.SOPInstanceUID === 'undefined') {
    tags.SOPInstanceUID = getUID();
  }
  if (typeof tags.MediaStorageSOPInstanceUID === 'undefined') {
    tags.MediaStorageSOPInstanceUID = tags.SOPInstanceUID;
  }
  if (typeof tags.MediaStorageSOPClassUID === 'undefined' &&
    typeof tags.SOPClassUID !== 'undefined') {
    tags.MediaStorageSOPClassUID = tags.SOPClassUID;
  }
}
