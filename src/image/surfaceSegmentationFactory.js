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

/**
 * @import {Image} from './image.js';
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
  const colour = segment.displayRGBValue ?? {r: 255, g: 255, b: 255};
  return {
    SurfaceNumber: surfaceNumber,
    SurfaceComments: segment.label,
    RecommendedDisplayGrayscaleValue: 255,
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
 * {@link MaskImage} writer to DICOM Surface Segmentation.
 *
 * Each 26-connected component of a segment becomes a closed surface
 * created with marching cubes, in the patient coordinates of the
 * mask frame of reference.
 *
 * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.57.html}.
 *
 * The output differs from the standard on these points, to follow the
 * requirements of existing readers:
 *
 * - the Surface Points Normals Sequence (0066,0012) is not written,
 *   it is type 2,
 * - the Segment Sequence items have a Segment Algorithm Name (0062,0009),
 *   which is not part of the Surface Segmentation Module,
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
   * @throws {Error} If there is no source image, no segments or no
   *   segment voxels.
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
    const sourceInstances = [];
    const sourceSize = sourceImage.getGeometry().getSize();
    for (let k = 0; k < sourceSize.get(2); ++k) {
      sourceInstances.push({
        ReferencedSOPClassUID: sourceMeta.SOPClassUID,
        ReferencedSOPInstanceUID:
          sourceImage.getImageUid(new Index([0, 0, k]))
      });
    }
    tags.ReferencedSeriesSequence = {
      value: [{
        ReferencedInstanceSequence: {value: sourceInstances},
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
          SegmentSurfaceSourceInstanceSequence: {value: sourceInstances}
        });
      }
      const segmentItem = getDicomSegmentDescriptionItem(segment);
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

    return getElementsFromSimpleTagValues(tags);
  }
}
