import {addTagsToDictionary} from '../../src/dicom/dictionary.js';
import {
  addDates,
  addInstanceIds,
  addPatientInfo,
  generateDataElements,
  generateSliceBuffers
} from './dicomGenerator.js';

/**
 * MR Image Storage SOP class UID.
 */
const MRImageStorage = '1.2.840.10008.5.1.4.1.1.4';

/**
 * Enhanced MR Image Storage SOP class UID.
 */
const EnhancedMRImageStorage = '1.2.840.10008.5.1.4.1.1.4.1';

/**
 * Single file, single frame data structure.
 */
export const singleSliceStructure = {
  name: 'single-slice',
  short: 'ss',
  genOptions: {}
};

/**
 * Single file, frames with positions not in spatial order: the
 * frames need to be sorted to get the spatial slices.
 *
 * Test only: not part of {@link dataStructures}, so not listed
 * in the synthetic data page.
 */
export const unsortedMultiframeMultiSliceStructure = {
  name: 'unsorted multiframe multi-slice',
  numberOfFrames: 5,
  genOptions: {frames3D: true, framePositionOrder: [2, 0, 4, 1, 3]}
};

/**
 * Single file, several volumes: frames share positions and have
 * a different TemporalPositionIndex per volume. Frames are not in
 * spatial nor temporal order.
 *
 * Test only: not part of {@link dataStructures}, so not listed
 * in the synthetic data page.
 */
export const unsortedMultiframeMultiVolumeStructure = {
  name: 'unsorted multiframe multi-volume',
  numberOfFrames: 4,
  genOptions: {
    frames3D: true,
    framePositionOrder: [1, 0, 0, 1],
    frameTemporalPositions: [2, 2, 1, 1]
  }
};

/**
 * Single file, several volumes: frames share positions and have
 * a different diffusion b-value per volume (constant
 * TemporalPositionIndex). Frames are not in spatial nor b-value order.
 *
 * Test only: not part of {@link dataStructures}, so not listed
 * in the synthetic data page.
 */
export const unsortedMultiframeMultiVolumeBValueStructure = {
  name: 'unsorted multiframe multi-volume b-value',
  numberOfFrames: 4,
  genOptions: {
    frames3D: true,
    framePositionOrder: [1, 0, 0, 1],
    frameBValues: [1000, 1000, 50, 50]
  }
};

/**
 * Multi-file or multi-frame data structures: the ways an image can be
 * stored in one or more DICOM files.
 *
 * Each structure has:
 * - name: the structure name,
 * - short: the structure short name,
 * - numberOfFrames: the per file NumberOfFrames tag (undefined for
 *   single frame files),
 * - genOptions: the generateDataElements options (numberOfSlices and
 *   numberOfFrames being numbers of files, frames3D to add per-frame
 *   positions).
 */
export const dataStructures = {
  // one file, frames without position: time
  // (not valid DICOM: the MR Image IOD is single frame and has no
  // Multi-frame module)
  multiframe: {
    name: 'multiframe',
    short: 'mf',
    numberOfFrames: 3,
    genOptions: {}
  },
  // one file, frames with position: spatial slices
  multiframeMultiSlice: {
    name: 'multiframe multi-slice',
    short: 'mfms',
    numberOfFrames: 5,
    genOptions: {frames3D: true}
  },
  // one file, frames with position and temporal position: several
  // volumes (frames in volume then spatial order)
  multiframeMultiVolume: {
    name: 'multiframe multi-volume',
    short: 'mfmv',
    numberOfFrames: 10,
    genOptions: {
      frames3D: true,
      framePositionOrder: [0, 1, 2, 3, 4, 0, 1, 2, 3, 4],
      frameTemporalPositions: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2]
    }
  },
  // spatial slices, one file per slice
  multipleSingleSlice: {
    name: 'multiple single-slice',
    short: 'mss',
    genOptions: {numberOfSlices: 5}
  },
  // one single frame file per time point, same position
  multipleSingleFrame: {
    name: 'multiple single-frame',
    short: 'msf',
    genOptions: {numberOfFrames: 3}
  },
  // one multiframe multi-slice file per time point
  multipleMultiframeMultiSlice: {
    name: 'multiple multiframe multi-slice',
    short: 'mmfms',
    numberOfFrames: 5,
    genOptions: {frames3D: true, numberOfSlices: 3}
  }
};

/**
 * Get the number of files of a data structure.
 *
 * @param {object} structure The data structure,
 *   see {@link dataStructures}.
 * @returns {number} The number of files.
 */
export function getStructureNumberOfFiles(structure) {
  let res = 1;
  if (typeof structure.genOptions.numberOfSlices !== 'undefined') {
    res *= structure.genOptions.numberOfSlices;
  }
  if (typeof structure.genOptions.numberOfFrames !== 'undefined') {
    res *= structure.genOptions.numberOfFrames;
  }
  return res;
}

/**
 * Date used for the generated data, shared by all calls so that
 * files generated separately for the same series have the same
 * study, series and content date and time.
 */
const generationDate = new Date();

/**
 * Generate the data elements of the files of a data structure.
 * Adds the default patient tags, instance ids and dates if not present
 * in the config, see {@link addPatientInfo}, {@link addInstanceIds}
 * and {@link addDates} (with a date shared by all calls).
 *
 * @param {object} config The data configuration (tags, and optional
 *   segmentSquares for SEG), as in tests/data/synthetic-*.json.
 * @param {string} syntax The transfer syntax.
 * @param {object} structure The data structure, see
 *   {@link singleSliceStructure} and {@link dataStructures}.
 * @returns {object[]} The list of data elements, one per file.
 */
export function getStructureElementsList(config, syntax, structure) {
  const tags = structuredClone(config.tags);
  tags.TransferSyntaxUID = syntax;
  // default patient tags, instance ids and dates (not in the configs)
  addPatientInfo(tags);
  addInstanceIds(tags);
  addDates(tags, generationDate);
  // per-frame functional groups are not part of the MR Image IOD:
  // use the Enhanced MR Image one
  if (structure.genOptions.frames3D &&
    tags.SOPClassUID === MRImageStorage) {
    tags.SOPClassUID = EnhancedMRImageStorage;
    tags.MediaStorageSOPClassUID = EnhancedMRImageStorage;
  }
  if (typeof structure.numberOfFrames !== 'undefined') {
    tags.NumberOfFrames = structure.numberOfFrames;
  }
  // generateDataElements modifies its options, use a copy
  // (no pixel generator name: use the modality default, the binary
  // squares for SEG)
  const genOptions = {
    segmentSquares: config.segmentSquares,
    ...structuredClone(structure.genOptions)
  };
  return generateDataElements(tags, genOptions);
}

/**
 * Generate the DICOM buffers of the files of a data structure.
 * Adds the config private tags to the dictionary if present.
 *
 * @param {object} config The data configuration (tags, and optional
 *   privateDictionary, useUnVrForPrivateSq and segmentSquares),
 *   as in tests/data/synthetic-*.json.
 * @param {string} syntax The transfer syntax.
 * @param {object} structure The data structure, see
 *   {@link singleSliceStructure} and {@link dataStructures}.
 * @returns {ArrayBuffer[]} The list of buffers, one per file.
 */
export function getStructureBuffers(config, syntax, structure) {
  // add private tags to dict if present
  let useUnVrForPrivateSq = false;
  if (typeof config.privateDictionary !== 'undefined') {
    for (const [group, tags] of Object.entries(config.privateDictionary)) {
      addTagsToDictionary(group, tags);
    }
    if (typeof config.useUnVrForPrivateSq !== 'undefined') {
      useUnVrForPrivateSq = config.useUnVrForPrivateSq;
    }
  }
  return generateSliceBuffers(
    getStructureElementsList(config, syntax, structure),
    {useUnVrForPrivateSq}
  );
}

/**
 * Get the image references of an image configuration for a given
 * structure: one per file or per frame, in file then frame order.
 *
 * @param {object} config The image configuration.
 * @param {object} structure The data structure, see
 *   {@link dataStructures}.
 * @returns {object[]} The list of references as
 *   {sopClassUid, sopInstanceUid, frameNumber, position}, with
 *   a 1-based frame number for multi-frame data.
 */
export function getImageReferences(config, structure) {
  // the references do not depend on the transfer syntax: default to
  // explicit VR little endian if the config has none
  const syntax = config.tags.TransferSyntaxUID ?? '1.2.840.10008.1.2.1';
  const elementsList = getStructureElementsList(config, syntax, structure);
  const res = [];
  for (const elements of elementsList) {
    const sopClassUid = elements['00080016'].value[0];
    const sopInstanceUid = elements['00080018'].value[0];
    // PerFrameFunctionalGroupsSequence
    const perFrame = elements['52009230'];
    if (typeof perFrame !== 'undefined') {
      for (let i = 0; i < perFrame.value.length; ++i) {
        // PlanePositionSequence: ImagePositionPatient
        const position = perFrame.value[i]['00209113']
          .value[0]['00200032'].value;
        res.push({sopClassUid, sopInstanceUid, frameNumber: i + 1, position});
      }
    } else {
      // ImagePositionPatient
      const position = elements['00200032'].value;
      // NumberOfFrames: frames without position share the file one
      const numberOfFrames = elements['00280008'];
      if (typeof numberOfFrames !== 'undefined') {
        const count = parseInt(numberOfFrames.value[0], 10);
        for (let i = 0; i < count; ++i) {
          res.push({sopClassUid, sopInstanceUid, frameNumber: i + 1, position});
        }
      } else {
        res.push({sopClassUid, sopInstanceUid, position});
      }
    }
  }
  return res;
}

/**
 * Structures of the referenced image of the SEG variants: besides the
 * single slice one, each SEG is also generated for a multi-frame (one
 * file, frames without position), a multi-slice (one file per slice),
 * a multi-frame multi-slice (one file, one frame per slice) and a
 * multi-frame multi-volume (one file, one frame per slice and volume)
 * referenced image, see {@link getStructureSegConfig}.
 */
export const segReferenceStructures = [
  dataStructures.multiframe,
  dataStructures.multipleSingleSlice,
  dataStructures.multiframeMultiSlice,
  dataStructures.multiframeMultiVolume
];

/**
 * Get the slice (or frame) range of a segment when the segments are
 * spread over the slices (or frames) of an image: they are split in one
 * range per segment, consecutive ranges sharing their border slice (for
 * ex with 2 segments and 5 slices: slices 0 to 2 and 2 to 4).
 *
 * @param {number} index The segment index (0-based).
 * @param {number} numberOfSegments The number of segments.
 * @param {number} numberOfSlices The number of slices (or frames).
 * @returns {number[]} The first and last slice (or frame) indices.
 */
export function getSegmentSliceRange(index, numberOfSegments, numberOfSlices) {
  const step = (numberOfSlices - 1) / numberOfSegments;
  return [Math.round(index * step), Math.round((index + 1) * step)];
}

/**
 * Get the configuration of a SEG referencing an image in a given
 * structure, from the configuration of a SEG referencing its single
 * slice image.
 *
 * The segments are spread over the slices of the first time point (or
 * volume) of the image, in file then frame order (see
 * {@link getSegmentSliceRange}): dwv masks are 3D, a segmentation
 * referencing several time points would have its frames at the same
 * position merged when loaded. A segment has one frame per slice of its
 * range, with its position, the dimension index values [segment number,
 * slice index + 1] and its source image (and frame for multi-frame
 * data). The frames are in segment then slice order. The referenced
 * series lists the referenced instances. The SEG gets new UIDs.
 *
 * @param {object} config The SEG configuration.
 * @param {object} refConfig The configuration of the referenced image.
 * @param {object} structure The structure of the referenced image,
 *   see {@link segReferenceStructures}.
 * @param {number} index The structure index, used to create the UIDs.
 * @returns {object} The SEG configuration.
 */
export function getStructureSegConfig(config, refConfig, structure, index) {
  const res = structuredClone(config);
  const tags = res.tags;
  // the references of the first time point (or volume): the first
  // one at each position
  const allRefs = getImageReferences(refConfig, structure);
  const refs = allRefs.filter((ref, i) => allRefs.findIndex((item) =>
    item.position.join() === ref.position.join()) === i);

  // new UIDs
  // (the SOP instance UID is generated if not in the config)
  const suffix = `.${index + 1}`;
  if (typeof tags.SOPInstanceUID !== 'undefined') {
    tags.SOPInstanceUID += suffix;
    tags.MediaStorageSOPInstanceUID = tags.SOPInstanceUID;
  }
  tags.SeriesInstanceUID += suffix;
  tags.SeriesDescription += ` [${structure.name}]`;

  // referenced instances
  const instanceItems = refs
    .filter((ref, i) => refs.findIndex((item) =>
      item.sopInstanceUid === ref.sopInstanceUid) === i)
    .map((ref) => ({
      ReferencedSOPClassUID: ref.sopClassUid,
      ReferencedSOPInstanceUID: ref.sopInstanceUid
    }));
  tags.ReferencedSeriesSequence.value[0]
    .ReferencedInstanceSequence.value = instanceItems;

  // frames: one per segment slice, using the first input frame
  // as template
  const template = tags.PerFrameFunctionalGroupsSequence.value[0];
  const segments = tags.SegmentSequence.value;
  const frames = [];
  for (let s = 0; s < segments.length; ++s) {
    const segmentNumber = segments[s].SegmentNumber;
    const [first, last] =
      getSegmentSliceRange(s, segments.length, refs.length);
    for (let k = first; k <= last; ++k) {
      const ref = refs[k];
      const frame = structuredClone(template);
      frame.FrameContentSequence.value[0].DimensionIndexValues =
        [segmentNumber, k + 1];
      frame.PlanePositionSequence.value[0].ImagePositionPatient =
        ref.position;
      frame.SegmentIdentificationSequence.value[0].ReferencedSegmentNumber =
        segmentNumber;
      const source = frame.DerivationImageSequence.value[0]
        .SourceImageSequence.value[0];
      source.ReferencedSOPClassUID = ref.sopClassUid;
      source.ReferencedSOPInstanceUID = ref.sopInstanceUid;
      if (typeof ref.frameNumber !== 'undefined') {
        source.ReferencedFrameNumber = ref.frameNumber;
      }
      frames.push(frame);
    }
  }
  tags.PerFrameFunctionalGroupsSequence.value = frames;
  tags.NumberOfFrames = frames.length;

  return res;
}

/**
 * Structures of the referenced image of the RTSTRUCT variants: besides
 * the single slice one, each RTSTRUCT is also generated for a
 * multi-frame (one file, frames without position), a multi-slice (one
 * file per slice), a multi-frame multi-slice (one file, one frame per
 * slice) and a multi-frame multi-volume (one file, one frame per slice
 * and volume) referenced image, see {@link getStructureRtssConfig}.
 */
export const rtssReferenceStructures = [
  dataStructures.multiframe,
  dataStructures.multipleSingleSlice,
  dataStructures.multiframeMultiSlice,
  dataStructures.multiframeMultiVolume
];

/**
 * Get the configuration of a RTSTRUCT referencing an image in a given
 * structure, from the configuration of a RTSTRUCT referencing its single
 * slice image.
 *
 * The ROIs are spread over the slices of the first time point (or
 * volume) of the image, in file then frame order (see
 * {@link getSegmentSliceRange}): as for SEG, dwv masks are 3D. An ROI
 * has a copy of its input contours on each slice of its range,
 * translated to the slice position, that reference the image (and frame
 * for multi-frame data) of their slice. The referenced series lists the
 * referenced instances. The RTSTRUCT gets new UIDs.
 *
 * @param {object} config The RTSTRUCT configuration.
 * @param {object} refConfig The configuration of the referenced image.
 * @param {object} structure The structure of the referenced image,
 *   see {@link rtssReferenceStructures}.
 * @param {number} index The structure index, used to create the UIDs.
 * @returns {object} The RTSTRUCT configuration.
 */
export function getStructureRtssConfig(config, refConfig, structure, index) {
  const res = structuredClone(config);
  const tags = res.tags;
  // the references of the first time point (or volume): the first
  // one at each position
  const allRefs = getImageReferences(refConfig, structure);
  const refs = allRefs.filter((ref, i) => allRefs.findIndex((item) =>
    item.position.join() === ref.position.join()) === i);
  const getSopItem = (ref, withFrame) => {
    const item = {
      ReferencedSOPClassUID: ref.sopClassUid,
      ReferencedSOPInstanceUID: ref.sopInstanceUid
    };
    if (withFrame && typeof ref.frameNumber !== 'undefined') {
      item.ReferencedFrameNumber = ref.frameNumber;
    }
    return item;
  };

  // new UIDs
  // (the SOP instance UID is generated if not in the config)
  const suffix = `.${index + 1}`;
  if (typeof tags.SOPInstanceUID !== 'undefined') {
    tags.SOPInstanceUID += suffix;
    tags.MediaStorageSOPInstanceUID = tags.SOPInstanceUID;
  }
  tags.SeriesInstanceUID += suffix;
  tags.SeriesDescription += ` [${structure.name}]`;

  // referenced instances
  const instanceItems = refs
    .filter((ref, i) => refs.findIndex((item) =>
      item.sopInstanceUid === ref.sopInstanceUid) === i)
    .map((ref) => getSopItem(ref, false));
  tags.ReferencedFrameOfReferenceSequence.value[0]
    .RTReferencedStudySequence.value[0]
    .RTReferencedSeriesSequence.value[0]
    .ContourImageSequence.value = instanceItems;

  // contours: a copy of the input ones per ROI slice
  const origin = refConfig.tags.ImagePositionPatient ?? [0, 0, 0];
  const roiContours = tags.ROIContourSequence.value;
  for (let r = 0; r < roiContours.length; ++r) {
    const inputContours = roiContours[r].ContourSequence.value;
    const [first, last] =
      getSegmentSliceRange(r, roiContours.length, refs.length);
    const contours = [];
    for (let k = first; k <= last; ++k) {
      const ref = refs[k];
      for (const inputContour of inputContours) {
        const contour = structuredClone(inputContour);
        contour.ContourImageSequence.value = [getSopItem(ref, true)];
        contour.ContourData = contour.ContourData.map((value, j) =>
          value + ref.position[j % 3] - origin[j % 3]);
        contours.push(contour);
      }
    }
    roiContours[r].ContourSequence.value = contours;
  }

  return res;
}
