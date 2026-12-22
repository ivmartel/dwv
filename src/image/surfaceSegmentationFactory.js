import {
  getDicomSegmentDescriptionItem,
  getDicomCIELabValue
} from '../dicom/dicomSegment.js';
import {
  dateToDateObj,
  getDicomDate,
  dateToTimeObj,
  getDicomTime,
} from '../dicom/dicomDate.js';
import {
  getElementsFromSimpleTagValues,
  mergeTagValues
} from '../dicom/simpleTagValues.js';
import {transferSyntaxKeywords} from '../dicom/dictionary.js';
import {getDwvVersion} from '../dicom/dicomParser.js';
import {getUID} from '../dicom/dicomWriter.js';
import {getSegmentSurfaceMeshes} from './maskSurface.js';
import {Index} from '../math/index.js';
import {Point} from '../math/point.js';

/**
 * @import {Image} from './image.js';
 * @import {Geometry} from './geometry.js';
 * @import {MaskImage} from './maskImage.js';
 * @import {SurfaceMesh} from './maskSurface.js';
 * @import {SurfaceSegmentationWriteOptions} from './types.js';
 * @import {DataElement} from '../dicom/dataElement.js';
 * @import {MaskSegment} from '../dicom/dicomSegment.js';
 * @import {SimpleTagValues} from '../dicom/types.js';
 */

/**
 * Surface Segmentation Storage SOP Class UID.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part04/sect_B.5.html}.
 */
const SurfaceSegmentationSOPClassUID = '1.2.840.10008.5.1.4.1.1.66.5';

/**
 * Maximum number of points of a surface written with the 16 bit
 *   TrianglePointIndexList (0066,0023).
 */
const MaxShortIndexListPoints = 65535;

/**
 * Maximum P-Value of the Recommended Display Grayscale Value (0062,000C),
 *   white.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.27.html}.
 */
const MaxPValue = 0xFFFF;

/**
 * Tags copied from the source image: patient, general study, frame
 *   of reference. The type 2 ones are written with an empty value if
 *   the source image does not have them.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.57.3.html}.
 */
const SourceTagNames = [
  // patient
  'PatientName',
  'PatientID',
  'PatientBirthDate',
  'PatientSex',
  // general study
  'StudyDate',
  'StudyTime',
  'ReferringPhysicianName',
  'AccessionNumber',
  'StudyDescription',
  'StudyInstanceUID',
  'StudyID',
  // frame of reference
  'FrameOfReferenceUID',
  'PositionReferenceIndicator'
];

/**
 * Tags copied from the source image only if it has them.
 */
const OptionalSourceTagNames = [
  // sop common
  'SpecificCharacterSet',
  // general equipment
  'InstitutionName'
];

/**
 * Algorithm family of the surface generation: segmentation. CID 7162
 *   is extensible.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/sect_CID_7162.html}.
 */
const AlgorithmFamilyCodeItem = {
  CodeValue: '113076',
  CodingSchemeDesignator: 'DCM',
  CodeMeaning: 'Segmentation'
};

/**
 * Get the Surface Sequence item of a mesh.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.27.html}.
 *
 * @param {SurfaceMesh} mesh The mesh.
 * @param {MaskSegment} segment The segment of the mesh.
 * @param {number} surfaceNumber The surface number.
 * @param {boolean} useShortIndexList True to write the triangles of
 *   a surface of at most 65535 points in the 16 bit index list.
 * @returns {SimpleTagValues} The item.
 */
function getSurfaceItem(mesh, segment, surfaceNumber, useShortIndexList) {
  const numberOfPoints = mesh.points.length / 3;
  // surface mesh primitives: only triangles, the other primitives
  //   are type 2 (present, empty)
  // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.27.4.html
  /** @type {SimpleTagValues} */
  const primitivesItem = {
    LongVertexPointIndexList: new Uint32Array(0),
    LongEdgePointIndexList: new Uint32Array(0),
    TriangleStripSequence: {value: []},
    TriangleFanSequence: {value: []},
    LineSequence: {value: []},
    FacetSequence: {value: []}
  };
  if (useShortIndexList && numberOfPoints <= MaxShortIndexListPoints) {
    // no empty long list: a reader could use it instead of the short one
    primitivesItem.TrianglePointIndexList = Uint16Array.from(mesh.triangles);
  } else {
    primitivesItem.LongTrianglePointIndexList = mesh.triangles;
  }
  // both display values are type 1: the grayscale value is a P-Value,
  //   white by default
  let grayscale = MaxPValue;
  let colour = segment.displayRGBValue;
  if (typeof colour === 'undefined') {
    if (typeof segment.displayValue !== 'undefined') {
      grayscale = segment.displayValue;
    }
    const gray = Math.round(grayscale * 255 / MaxPValue);
    colour = {r: gray, g: gray, b: gray};
  }
  return {
    SurfaceNumber: surfaceNumber,
    SurfaceComments: segment.label,
    RecommendedDisplayGrayscaleValue: grayscale,
    RecommendedDisplayCIELabValue: getDicomCIELabValue(colour),
    SurfaceProcessing: 'NO',
    RecommendedPresentationOpacity: 1,
    RecommendedPresentationType: 'SURFACE',
    // the mesh is closed: the components are padded
    FiniteVolume: 'YES',
    Manifold: mesh.manifold ? 'YES' : 'NO',
    SurfacePointsSequence: {
      value: [{
        NumberOfSurfacePoints: numberOfPoints,
        PointCoordinatesData: mesh.points
      }]
    },
    SurfaceMeshPrimitivesSequence: {
      value: [primitivesItem]
    }
  };
}

/**
 * Source image references.
 */
class SourceReferences {
  /**
   * The source image.
   *
   * @type {Image}
   */
  #image;
  /**
   * The source image SOP class UID.
   *
   * @type {string}
   */
  #sopClassUID;
  /**
   * The source slice SOP instance UIDs, indexed by slice index.
   *
   * @type {string[]}
   */
  #uids = [];
  /**
   * The source slice frame numbers (undefined for a single frame
   *   instance), indexed by slice index.
   *
   * @type {Array<number|undefined>}
   */
  #frameNumbers = [];

  /**
   * @param {Image} image The source image.
   */
  constructor(image) {
    this.#image = image;
    this.#sopClassUID = image.getMeta().SOPClassUID;
    const size = image.getGeometry().getSize();
    for (let k = 0; k < size.get(2); ++k) {
      const index = new Index([0, 0, k]);
      this.#uids.push(image.getImageUid(index));
      this.#frameNumbers.push(image.getImageFrameNumber(index));
    }
  }

  /**
   * Get the source slice indices that a mask slice range covers.
   *
   * @param {Geometry} geometry The mask geometry.
   * @param {number[]} sliceRange The first and last mask slice indices.
   * @returns {number[]} The source slice indices, all of them if
   *   the mask slices are not found in the source.
   */
  getSourceSlices(geometry, sliceRange) {
    const sourceGeometry = this.#image.getGeometry();
    const origins = geometry.getOrigins();
    const slices = new Set();
    for (let k = sliceRange[0]; k <= sliceRange[1]; ++k) {
      const origin = origins[k];
      const index = sourceGeometry.worldToIndex(
        new Point([origin.getX(), origin.getY(), origin.getZ()]));
      const sourceSlice = index.get(2);
      if (sourceSlice >= 0 && sourceSlice < this.#uids.length) {
        slices.add(sourceSlice);
      }
    }
    if (slices.size === 0) {
      return this.#uids.map((_uid, k) => k);
    }
    return [...slices].sort((a, b) => a - b);
  }

  /**
   * Get the Image SOP Instance Reference Macro items of source slices:
   *   one item per SOP instance, with the referenced frame numbers if
   *   the instance is multi-frame (the loaded frames may not be all the
   *   frames of the instance).
   *
   * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_10.3.html}.
   *
   * @param {number[]} [slices] The source slice indices, defaults
   *   to all.
   * @returns {SimpleTagValues[]} The items.
   */
  getItems(slices) {
    if (typeof slices === 'undefined') {
      slices = this.#uids.map((_uid, k) => k);
    }
    /** @type {Map<string, number[]>} */
    const instanceFrames = new Map();
    for (const k of slices) {
      const uid = this.#uids[k];
      let frames = instanceFrames.get(uid);
      if (typeof frames === 'undefined') {
        frames = [];
        instanceFrames.set(uid, frames);
      }
      const frameNumber = this.#frameNumbers[k];
      if (typeof frameNumber !== 'undefined') {
        frames.push(frameNumber);
      }
    }
    const items = [];
    for (const [uid, frames] of instanceFrames) {
      /** @type {SimpleTagValues} */
      const item = {
        ReferencedSOPClassUID: this.#sopClassUID,
        ReferencedSOPInstanceUID: uid
      };
      if (frames.length !== 0) {
        item.ReferencedFrameNumber = frames
          .sort((a, b) => a - b)
          .map((frame) => frame.toString());
      }
      items.push(item);
    }
    return items;
  }
}

/**
 * {@link MaskImage} writer to DICOM Surface Segmentation.
 *
 * Each 26-connected component of a segment becomes a closed surface
 * created with marching cubes, in the patient coordinates of the
 * mask frame of reference. All the source images are referenced in
 * the Referenced Series Sequence, each surface references the source
 * images of its slices.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.57.html}.
 *
 * The output differs from the standard on these points, to follow the
 * requirements of existing readers:
 *
 * - the Surface Points Normals Sequence (0066,0012) is not written,
 *   it is type 2,
 * - the Segment Sequence items have a Segment Algorithm Name (0062,0009),
 *   which is not part of the Surface Segmentation Module: it is the
 *   segment one, empty if not set, whatever the algorithm type,
 * - with the `useTrianglePointIndexList` option, the retired 16 bit
 *   Triangle Point Index List (0066,0023) is used for the surfaces of
 *   at most 65535 points (retired in 2015c, see the note of
 *   {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.27.4.html}).
 *
 * Other changes to the Surface Sequence items can be done with the
 * `surfaceItemCallback` option.
 */
export class SurfaceSegmentationFactory {

  /**
   * Convert a mask image into a DICOM Surface Segmentation object.
   *
   * The equipment tags default to dwv ones and, as all the other tags,
   * can be overwritten with the extra tags. The extra tags are merged
   * before the segments and surfaces are created: the algorithm name
   * and version of the surface generation are the merged
   * ManufacturerModelName and SoftwareVersions, the content date and
   * time default to the series ones and the content description to the
   * series description.
   *
   * The image meta is not modified.
   *
   * @param {MaskImage} image The mask image.
   * @param {MaskSegment[]|undefined} segments The mask segments, defaults
   *   to the image meta segments if undefined. The segments without
   *   voxels are not written.
   * @param {Image} sourceImage The source image, used for the patient,
   *   study and frame of reference tags and for the references to the
   *   segmented series and images.
   * @param {SimpleTagValues} [extraTags] Optional list of extra tags,
   *   for example the equipment tags (Manufacturer, ManufacturerModelName,
   *   DeviceSerialNumber, SoftwareVersions) of the embedding application,
   *   they default to dwv ones.
   * @param {SurfaceSegmentationWriteOptions} [options] Optional write
   *   options.
   * @returns {Record<string, DataElement>} The DICOM data elements.
   * @throws {Error} If there is no source image, no segments, no
   *   segment voxels or a non MANUAL segment without algorithm name.
   */
  toDicom(image, segments, sourceImage, extraTags, options) {
    // the referenced series is needed to load the result
    if (typeof sourceImage === 'undefined') {
      throw new Error(
        'Cannot create DICOM Surface Segmentation without source image');
    }
    // use image segments if not provided as input
    if (typeof segments === 'undefined') {
      segments = image.getMeta().custom?.segments;
    }
    if (typeof segments === 'undefined') {
      throw new Error(
        'Cannot create DICOM Surface Segmentation without segments');
    }

    // surface meshes
    const geometry = image.getGeometry();
    const roiBuffers =
      image.getSegmentCollection().getSegmentBuffers(segments);
    /** @type {Array<{segment: MaskSegment, meshes: SurfaceMesh[]}>} */
    const segmentMeshes = [];
    for (const segment of segments) {
      const sliceBuffers = roiBuffers[segment.number - 1];
      if (typeof sliceBuffers === 'undefined') {
        continue;
      }
      const meshes = getSegmentSurfaceMeshes(sliceBuffers, geometry);
      if (meshes.length !== 0) {
        segmentMeshes.push({segment, meshes});
      }
    }
    if (segmentMeshes.length === 0) {
      throw new Error(
        'Cannot create DICOM Surface Segmentation without segment voxels');
    }

    const sourceMeta = sourceImage.getMeta();

    /** @type {SimpleTagValues} */
    const tags = {
      TransferSyntaxUID: transferSyntaxKeywords.ExplicitVRLittleEndian,
      MediaStorageSOPClassUID: SurfaceSegmentationSOPClassUID,
      SOPClassUID: SurfaceSegmentationSOPClassUID
    };

    // patient, study and frame of reference: from the source image
    for (const name of SourceTagNames) {
      tags[name] = sourceMeta[name] ?? '';
    }
    for (const name of OptionalSourceTagNames) {
      if (typeof sourceMeta[name] !== 'undefined') {
        tags[name] = sourceMeta[name];
      }
    }

    // segmentation series: a new one
    const now = new Date();
    tags.Modality = 'SEG';
    tags.SeriesDate = getDicomDate(dateToDateObj(now));
    tags.SeriesTime = getDicomTime(dateToTimeObj(now));
    tags.SeriesInstanceUID = getUID();
    tags.SeriesNumber = '1';

    // equipment: the one that produces this instance, the embedding
    //   application can set its own via the extra tags
    // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.7.5.2.html
    tags.Manufacturer = 'dwv';
    tags.ManufacturerModelName = 'DWV';
    tags.DeviceSerialNumber = '1';
    tags.DeviceUID = getUID();
    tags.SoftwareVersions = getDwvVersion();

    // content identification
    // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_10.9.html
    tags.InstanceNumber = '1';
    tags.ContentLabel = 'SURFACE';
    tags.ContentCreatorName = '';

    // instance: each call creates a new SOP instance
    tags.SOPInstanceUID = getUID();

    // common instance reference: all the source images
    // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.12.2.html
    const sourceReferences = new SourceReferences(sourceImage);
    tags.ReferencedSeriesSequence = {
      value: [{
        ReferencedInstanceSequence: {value: sourceReferences.getItems()},
        SeriesInstanceUID: sourceMeta.SeriesInstanceUID ?? ''
      }]
    };

    // merge extra tags if provided, before creating the tags that
    //   depend on them
    if (typeof extraTags !== 'undefined') {
      mergeTagValues(tags, extraTags);
    }
    if (typeof tags.ContentDate === 'undefined') {
      tags.ContentDate = tags.SeriesDate;
    }
    if (typeof tags.ContentTime === 'undefined') {
      tags.ContentTime = tags.SeriesTime;
    }
    if (typeof tags.ContentDescription === 'undefined') {
      tags.ContentDescription = tags.SeriesDescription ?? '';
    }

    // segments and surfaces
    // https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.23.html
    const algorithmItem = {
      AlgorithmFamilyCodeSequence: {value: [AlgorithmFamilyCodeItem]},
      AlgorithmName: tags.ManufacturerModelName,
      AlgorithmVersion: tags.SoftwareVersions
    };
    const useShortIndexList = options?.useTrianglePointIndexList ?? false;
    const segmentItems = [];
    const surfaceItems = [];
    for (const {segment, meshes} of segmentMeshes) {
      const referencedSurfaces = [];
      for (const mesh of meshes) {
        const surfaceNumber = surfaceItems.length + 1;
        const surfaceItem = getSurfaceItem(
          mesh, segment, surfaceNumber, useShortIndexList);
        if (typeof options?.surfaceItemCallback !== 'undefined') {
          options.surfaceItemCallback(surfaceItem, segment, surfaceNumber);
        }
        surfaceItems.push(surfaceItem);
        referencedSurfaces.push({
          ReferencedSurfaceNumber: surfaceNumber,
          SegmentSurfaceGenerationAlgorithmIdentificationSequence: {
            value: [algorithmItem]
          },
          // the source images of the surface slices
          SegmentSurfaceSourceInstanceSequence: {
            value: sourceReferences.getItems(
              sourceReferences.getSourceSlices(geometry, mesh.sliceRange))
          }
        });
      }
      const segmentItem = getDicomSegmentDescriptionItem(segment);
      // written for all segments, empty if not set (see class doc)
      segmentItem.SegmentAlgorithmName = segment.algorithmName ?? '';
      segmentItem.SurfaceCount = meshes.length;
      segmentItem.ReferencedSurfaceSequence = {value: referencedSurfaces};
      segmentItems.push(segmentItem);
    }
    tags.SegmentSequence = {value: segmentItems};
    tags.NumberOfSurfaces = surfaceItems.length;
    tags.SurfaceSequence = {value: surfaceItems};

    // file meta: same instance as the dataset
    tags.MediaStorageSOPInstanceUID = tags.SOPInstanceUID;

    // character set: UTF-8 if not ASCII (skip the typed arrays,
    //   the mesh data)
    const text = JSON.stringify(
      tags, (_key, value) => ArrayBuffer.isView(value) ? undefined : value);
    // eslint-disable-next-line no-control-regex
    if (/[^\x00-\x7F]/.test(text)) {
      tags.SpecificCharacterSet = 'ISO_IR 192';
    }

    return getElementsFromSimpleTagValues(tags);
  }
}
