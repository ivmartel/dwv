// Image related typedefs, in their own file to allow exporting them
// without functions.
// Keep this file type only: typedefs and JSDoc `@import` only, no
// runtime import or code, so that it stays a leaf of the module graph
// and cannot create circular dependencies.

/**
 * @import {ImageHistogram} from './imageHistogram.js';
 * @import {Label} from './label.js';
 * @import {SourcedNumberValue} from '../math/types.js';
 * @import {Point3D} from '../math/point.js';
 * @import {MaskSegment} from '../dicom/dicomSegment.js';
 * @import {SimpleTagValues} from '../dicom/types.js';
 */

/**
 * Callback called on each Surface Sequence item of a DICOM Surface
 * Segmentation before its conversion to DICOM elements: it can modify
 * the item in place, for example to follow the requirements of
 * a specific reader. Its changes are not checked against the DICOM
 * standard.
 *
 * @callback SurfaceItemCallback
 * @param {SimpleTagValues} item The Surface Sequence item, the index
 *   list is a Uint16Array (TrianglePointIndexList) or a Uint32Array
 *   (LongTrianglePointIndexList) of 1-based indices.
 * @param {MaskSegment} segment The segment of the surface.
 * @param {number} surfaceNumber The surface number.
 * @returns {void}
 */

/**
 * DICOM Surface Segmentation write options.
 *
 * @typedef {object} SurfaceSegmentationWriteOptions
 * @property {boolean} [useTrianglePointIndexList] True to write the
 *   triangles of a surface of at most 65535 points in the 16 bit
 *   TrianglePointIndexList (0066,0023) instead of the 32 bit
 *   LongTrianglePointIndexList (0066,0041), for readers that expect it.
 *   TrianglePointIndexList was retired in 2015c (see the note of
 *   {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.27.4.html}).
 *   Defaults to false.
 * @property {SurfaceItemCallback} [surfaceItemCallback] Callback called
 *   on each Surface Sequence item before its conversion to DICOM elements.
 */

/**
 * Histogram of the segment voxels of a label.
 *
 * @typedef {object} LabelHistogram
 * @property {Label} label The label.
 * @property {ImageHistogram} histogram The label histogram.
 */

/**
 * Histogram of the voxels of a segment for one volume.
 *
 * @typedef {object} SegmentHistogram
 * @property {number} volume The volume index.
 * @property {ImageHistogram} histogram The segment histogram.
 * @property {LabelHistogram[]} [labelHistograms] One histogram per label
 *   of the segment, if available.
 */

/**
 * Volume id: the id of a volume (fourth dimension index) and an
 * optional associated value, for example
 * `{id: {value: 2, source: 'TemporalPositionIdentifier',
 * tagKey: '00200100'}, value: {value: 10, unit: 'unit.s',
 * source: 'AcquisitionTime', tagKey: '00080032'}}`.
 * Only the id is reliable: it groups, orders and locates the volumes
 * (it is the fourth dimension world coordinate). The associated value
 * is informative, for example the acquisition time of the volumes of
 * a temporal position identifier. Ids that are values (for example
 * an echo time) usually do not have one. Without source, the id is
 * a frame index (for example `{id: {value: 2}}`).
 *
 * @typedef {object} VolumeId
 * @property {SourcedNumberValue} id The volume id.
 * @property {SourcedNumberValue} [value] The associated value.
 */

/**
 * Coordinates in the patient coordinate system, as read from
 * a DICOM SR SCOORD3D.
 *
 * @typedef {object} PatientCoordinates
 * @property {string} graphicType The SCOORD3D graphic type, for ex
 *   'POLYLINE'.
 * @property {Point3D[]} points The points (mm).
 * @property {string} frameOfReferenceUID The frame of reference UID.
 */

/**
 * Geometry of an annotation in the patient coordinate system: used
 * to set its plane shape once a view with a matching plane is set.
 *
 * @typedef {object} PatientGeometry
 * @property {PatientCoordinates} shape The shape, the long axis
 *   for a bidimensional line.
 * @property {PatientCoordinates} [shortAxis] The short axis of a
 *   bidimensional line.
 * @property {PatientCoordinates} [labelPosition] The label position.
 * @property {PatientCoordinates} [referencePoints] The reference points.
 */

/**
 * Slab projection mode: 'none' for a plain slice, 'mip' for a maximum
 * intensity projection, 'minip' for a minimum intensity projection or
 * 'mean' for an average.
 *
 * @typedef {'none'|'mip'|'minip'|'mean'} SlabProjectionMode
 */

/**
 * A slab range along the plane normal, in (fractional) slice indices:
 * the slab covers the positions from `start` to `end`, both included.
 *
 * @typedef {object} SlabRange
 * @property {number} start The start position, in slices.
 * @property {number} end The end position, in slices.
 */

/**
 * Reason why an image is not suitable for multi-planar reformation.
 *
 * @typedef {'size'|'spacing'|'tilt'} MprUnsuitableReason
 */

/**
 * Multi-planar reformation (MPR) suitability check result.
 *
 * @typedef {object} MprSuitabilityResult
 * @property {boolean} suitable True if the image is suitable for MPR.
 * @property {MprUnsuitableReason} [reason] The reason if not suitable.
 * @property {string} [message] A human readable explanation.
 */

// ESM module marker
export {};
