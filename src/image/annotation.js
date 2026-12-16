import {logger} from '../utils/logger.js';
import {getFlags, replaceFlags} from '../utils/string.js';
import {Point, Point2D, Point3D} from '../math/point.js';
import {getOrientationName} from '../math/orientation.js';
import {getDistanceToSegment} from '../math/line.js';
import {defaultToolOptions, toolOptions} from '../tools/toolOptions.js';
import {guid} from '../math/stats.js';
import {Index} from '../math/index.js';
import {getUID} from '../dicom/dicomWriter.js';
import {
  SpatialCoordinate,
  GraphicTypes,
  getShapeFromScoord,
  getBidimensionalFromScoords
} from '../dicom/dicomSpatialCoordinate.js';
import {Ellipse} from '../math/ellipse.js';
import {Circle} from '../math/circle.js';

/**
 * @import {NumberValue} from '../math/types.js';
 * @import {ViewController} from '../app/viewController.js';
 * @import {PlaneHelper} from './planeHelper.js';
 * @import {DicomCode} from '../dicom/dicomCode.js';
 * @import {PatientGeometry, PatientCoordinates} from './types.js';
 */

/**
 * Offset between annotation plane coordinates and image point
 * coordinates, along the two in-plane axes.
 *
 * Annotation shapes use the SCOORD Graphic Data convention: pixel i
 * covers [i, i+1), its center is i + 0.5
 * (ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.18.6.html#sect_C.18.6.1.1}).
 * Image point coordinates (as used by Geometry.pointToWorld) have the
 * center of pixel i at i, the Image Position (Patient) being the center
 * of the first pixel
 * (ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.7.6.2.html#sect_C.7.6.2.1.1}).
 * The view orientation is an axis permutation (no flip), so the offset
 * is the same for all views.
 */
const PIXEL_CENTER_OFFSET = 0.5;

/**
 * Image annotation.
 */
export class Annotation {
  /**
   * Tracking id, unique within domain.
   *
   * @type {string}
   */
  trackingId;

  /**
   * Tracking Unique id.
   *
   * @type {string}
   */
  trackingUid;

  /**
   * Referenced image SOP instance UID.
   *
   * @type {string}
   */
  referencedSopInstanceUID;

  /**
   * Referenced image SOP class UID.
   *
   * @type {string}
   */
  referencedSopClassUID;

  /**
   * Referenced frame number, 1-based as the DICOM
   * Referenced Frame Number: the frame of the referenced
   * multi-frame instance, undefined for a single frame instance.
   *
   * @type {number|undefined}
   */
  referencedFrameNumber;

  /**
   * Legacy referenced time index: the 0-based time index of the
   * referenced image read from a file written by dwv up to
   * v0.38.0-beta.2, that wrote it plus one as Referenced Frame Number.
   * It is replaced by the referenced frame number (if any) when the
   * annotation is associated to a view controller.
   *
   * @type {number|undefined}
   */
  legacyTimeIndex;

  /**
   * Mathematical shape.
   *
   * @type {object}
   */
  mathShape;

  /**
   * Additional points used to define the annotation.
   *
   * @type {Point2D[]|undefined}
   */
  referencePoints;

  /**
   * Colour: for example 'green', '#00ff00' or 'rgb(0,255,0)'.
   *
   * @type {string}
   */
  colour = '#ffff80';

  /**
   * Annotation quantification.
   *
   * @type {Record<string, NumberValue>|undefined}
   */
  quantification;

  /**
   * Text expression. Can contain variables surrounded with '{}' that will
   *   be extracted from the quantification object.
   *
   * @type {string}
   */
  textExpr = '';

  /**
   * Label position. If undefined, the default shape
   *   label position will be used.
   *
   * @type {Point2D|undefined}
   */
  labelPosition;

  /**
   * Plane origin: 3D position of index [0, 0, k].
   *
   * @type {Point3D|undefined}
   */
  planeOrigin;

  /**
   * A couple of points that help define the annotation plane.
   *
   * @type {Point3D[]|undefined}
   */
  planePoints;

  /**
   * Geometry in patient coordinates, for annotations read from
   * a SCOORD3D: the math shape, plane points and referenced image
   * are set from it when a view with a matching plane is set.
   * The referenced image and plane points written with it by dwv are
   * read with it, they are available before a view is set and are
   * kept: the annotation is only set on a view that includes its
   * referenced image, with its plane orientation.
   *
   * @type {PatientGeometry|undefined}
   */
  patientGeometry;

  /**
   * Associated view controller: needed for quantification and label.
   *
   * @type {ViewController|undefined}
   */
  #viewController;

  /**
   * Time index (fourth dimension index) of the referenced image,
   * undefined if the image has no time dimension.
   *
   * @type {number|undefined}
   */
  #timeIndex;

  /**
   * Annotation meta data. Array of {concept:DicomCode, value:DicomCode}
   *   or {concept:DicomCode, value:string}.
   *
   * @type {object}
   */
  #meta = {};

  /**
   * Constructor: set default annotation id and uid.
   */
  constructor() {
    this.trackingId = guid();
    this.trackingUid = getUID();
  }

  /**
   * Get the concepts ids of the annotation meta data.
   *
   * @returns {string[]} The ids.
   */
  getMetaConceptIds() {
    return Object.keys(this.#meta);
  }

  /**
   * Get an annotation meta data.
   *
   * @param {string} conceptId The value of the concept dicom code.
   * @returns {object|undefined} The corresponding meta data item
   *   as {concept, value} or undefined.
   */
  getMetaItem(conceptId) {
    return this.#meta[conceptId];
  }

  /**
   * Add annotation meta data.
   *
   * @param {DicomCode} concept The concept code.
   * @param {DicomCode|string} value The value code.
   */
  addMetaItem(concept, value) {
    const conceptId = concept.value;
    if (typeof this.#meta[conceptId] !== 'undefined') {
      logger.warn(`Overwriting annotation meta with id=${conceptId}`);
    }
    this.#meta[concept.value] = {concept, value};
  }

  /**
   * Remove an annotation meta data.
   *
   * @param {string} conceptId The value of the concept dicom code.
   */
  removeMetaItem(conceptId) {
    if (typeof this.#meta[conceptId] !== 'undefined') {
      delete this.#meta[conceptId];
    }
  }

  /**
   * Get the orientation name for this annotation.
   *
   * @returns {string|undefined} The orientation name,
   *   undefined if same as reference data.
   */
  getOrientationName() {
    let res;
    if (typeof this.planePoints !== 'undefined') {
      const cosines = this.planePoints[1].getValues().concat(
        this.planePoints[2].getValues()
      );
      res = getOrientationName(cosines);
    }
    return res;
  }

  /**
   * Get the patient positions (mm) of points of the annotation plane.
   * Only for annotations on a non acquisition plane (that have plane
   * points) and an associated view controller.
   *
   * @param {Point2D[]} points The plane points, in the same coordinates
   *   as the annotation math shape.
   * @returns {Point3D[]|undefined} The patient positions, undefined if
   *   not possible.
   */
  getPlanePositions(points) {
    if (typeof this.planePoints === 'undefined' ||
      typeof this.#viewController === 'undefined') {
      return undefined;
    }
    const planeHelper = this.#viewController.getPlaneHelper();
    // plane index of the annotation plane
    const k = planeHelper.getPlaneIndex(this.planePoints[0]);
    // shape coordinates to image point coordinates
    return points.map(function (point) {
      return planeHelper.getPositionFromPlanePoint(new Point2D(
        point.getX() - PIXEL_CENTER_OFFSET,
        point.getY() - PIXEL_CENTER_OFFSET
      ), k);
    });
  }

  /**
   * Get the time index of the current position of a view controller.
   *
   * @param {ViewController} viewController The view controller.
   * @param {Point} position The position.
   * @returns {number|undefined} The time index, undefined if the
   *   image has no time dimension.
   */
  #getTimeIndexFromPosition(viewController, position) {
    let timeIndex;
    if (position.length() > 3) {
      timeIndex = viewController.getIndexFromPosition(position).get(3);
    }
    return timeIndex;
  }

  /**
   * Get the frame of reference UID of the referenced image.
   *
   * @returns {string|undefined} The UID, undefined if there is no
   *   associated view controller.
   */
  getFrameOfReferenceUID() {
    return this.#viewController?.getFrameOfReferenceUID();
  }

  /**
   * Initialise the annotation.
   *
   * @param {ViewController} viewController The associated view controller.
   */
  init(viewController) {
    if (typeof this.referencedSopInstanceUID !== 'undefined') {
      logger.debug('Cannot initialise annotation twice');
      return;
    }

    this.#viewController = viewController;
    const currentPosition = viewController.getCurrentPosition();
    // set UID
    this.referencedSopInstanceUID = viewController.getCurrentImageUid();
    this.referencedSopClassUID = viewController.getSopClassUid();
    this.referencedFrameNumber =
      viewController.getImageFrameNumberFromPosition(currentPosition);
    this.#timeIndex =
      this.#getTimeIndexFromPosition(viewController, currentPosition);
    // set plane origin (not saved with file), backup: the origin
    // at the drawing position
    this.planeOrigin = viewController.getOrigin(currentPosition);
    this.#setPlaneOrigin(viewController);
    // set plane points if not aquisition orientation
    // (planePoints are saved with file if present)
    if (!viewController.isAquisitionOrientation()) {
      this.planePoints = viewController.getPlanePoints(currentPosition);
    }
  }

  /**
   * Check if the annotation can be displayed: true if it has
   * an associated view controller.
   *
   * @returns {boolean} True if the annotation can be displayed.
   */
  canView() {
    return typeof this.#viewController !== 'undefined';
  }

  /**
   * Check if an input view is compatible with the annotation.
   *
   * @param {PlaneHelper} planeHelper The input view to check.
   * @returns {boolean} True if compatible view.
   */
  isCompatibleView(planeHelper) {
    let res = false;

    // TODO: add check for referenceSopUID

    if (typeof this.planePoints === 'undefined') {
      // non oriented view
      if (planeHelper.isAquisitionOrientation()) {
        res = true;
      }
    } else {
      // oriented view: compare cosines (independent of slice index),
      //   legacy ones for annotations saved by previous versions
      res = this.#hasPlaneCosines(planeHelper.getCosines()) ||
        this.#hasPlaneCosines(planeHelper.getLegacyCosines());
    }
    return res;
  }

  /**
   * Check if the plane points have the input cosines.
   *
   * @param {number[]} cosines The 2 cosines vectors (3D).
   * @returns {boolean} True if same cosines.
   */
  #hasPlaneCosines(cosines) {
    const cosine1 = new Point3D(cosines[0], cosines[1], cosines[2]);
    const cosine2 = new Point3D(cosines[3], cosines[4], cosines[5]);
    return cosine1.equals(this.planePoints[1]) &&
      cosine2.equals(this.planePoints[2]);
  }

  /**
   * Set the associated view controller if it is compatible.
   *
   * @param {ViewController} viewController The view controller.
   */
  setViewController(viewController) {
    // annotation in patient coordinates: set its plane geometry,
    // only on a view with its referenced image and plane orientation
    // if they were read (the plane geometry depends on the view image)
    if (typeof this.mathShape === 'undefined' &&
      typeof this.patientGeometry !== 'undefined') {
      if (typeof this.referencedSopInstanceUID !== 'undefined' &&
        !viewController.includesImageUid(this.referencedSopInstanceUID)) {
        return;
      }
      if (typeof this.planePoints !== 'undefined' &&
        !this.isCompatibleView(viewController.getPlaneHelper())) {
        return;
      }
      if (!this.#setPlaneGeometry(viewController)) {
        return;
      }
    }
    // check uid
    if (!viewController.includesImageUid(this.referencedSopInstanceUID)) {
      logger.warn(`Cannot view annotation with reference UID: ${
        this.referencedSopInstanceUID }`);
      return;
    }
    // check if same view
    const planeHelper = viewController.getPlaneHelper();
    if (!this.isCompatibleView(planeHelper)) {
      return;
    }
    this.#viewController = viewController;

    // replace legacy plane cosines
    if (typeof this.planePoints !== 'undefined') {
      const cosines = planeHelper.getCosines();
      if (!this.#hasPlaneCosines(cosines)) {
        this.planePoints = [
          this.planePoints[0],
          new Point3D(cosines[0], cosines[1], cosines[2]),
          new Point3D(cosines[3], cosines[4], cosines[5])
        ];
      }
    }

    const uid = this.referencedSopInstanceUID;
    if (typeof this.legacyTimeIndex !== 'undefined') {
      // legacy file: the time index gives the frame of a multi-frame
      // instance (the frame of its first slice in that volume)
      this.referencedFrameNumber =
        viewController.getImageFrameNumberForImageUid(
          uid, this.legacyTimeIndex);
    } else if (typeof this.referencedFrameNumber !== 'undefined' &&
      typeof viewController.getImageFrameNumberForImageUid(uid) ===
      'undefined') {
      // no frame number for a single frame instance
      this.referencedFrameNumber = undefined;
    }

    // time index (not saved with file)
    if (viewController.getCurrentPosition().length() > 3) {
      if (typeof this.legacyTimeIndex !== 'undefined') {
        this.#timeIndex = this.legacyTimeIndex;
      } else if (typeof this.#timeIndex === 'undefined') {
        this.#timeIndex = viewController.getVolumeIndexForImageUid(
          uid, this.referencedFrameNumber);
      }
    }
    this.legacyTimeIndex = undefined;

    // set plane origin (not saved with file)
    this.#setPlaneOrigin(viewController);
  }

  /**
   * Set the plane origin: the origin of the referenced image. If the
   * reference is not unique (UID repeated over slices), keep the
   * existing plane origin if defined (set from the drawing position),
   * use the first image with the reference otherwise.
   *
   * @param {ViewController} viewController The view controller.
   */
  #setPlaneOrigin(viewController) {
    const uid = this.referencedSopInstanceUID;
    if (typeof this.planeOrigin === 'undefined' ||
      viewController.isImageUidUnique(uid, this.referencedFrameNumber)) {
      this.planeOrigin = viewController.getOriginForImageUid(
        uid, this.referencedFrameNumber);
    }
  }

  /**
   * Set the math shape, plane points and, if not read with it, the
   * referenced image from the patient geometry if all its points are
   * on a plane of the input view.
   *
   * @param {ViewController} viewController The view controller.
   * @returns {boolean} True if the geometry is on a plane of the view.
   */
  #setPlaneGeometry(viewController) {
    const geometry = this.patientGeometry;
    if (geometry.shape.frameOfReferenceUID !==
      viewController.getFrameOfReferenceUID()) {
      return false;
    }

    const planeHelper = viewController.getPlaneHelper();
    // points saved by previous versions, see
    //   PlaneHelper.getLegacyPlanePointFromPosition
    const isLegacy = geometry.legacy === true;
    /**
     * Get the plane points (x, y, plane index) of patient coordinates,
     * x and y in the annotation shape coordinates.
     *
     * @param {PatientCoordinates} coords The patient coordinates.
     * @returns {Point3D[]} The plane points.
     */
    const toPlane = function (coords) {
      return coords.points.map(function (point) {
        const position = new Point([point.getX(), point.getY(), point.getZ()]);
        const planePoint = isLegacy
          ? planeHelper.getLegacyPlanePointFromPosition(position)
          : planeHelper.getPlanePointFromPosition(position);
        // image point coordinates to shape coordinates
        return new Point3D(
          planePoint.getX() + PIXEL_CENTER_OFFSET,
          planePoint.getY() + PIXEL_CENTER_OFFSET,
          planePoint.getZ()
        );
      });
    };
    const shapePoints = toPlane(geometry.shape);
    const allPoints = [shapePoints];
    for (const coords of [
      geometry.shortAxis,
      geometry.labelPosition,
      geometry.referencePoints
    ]) {
      if (typeof coords !== 'undefined') {
        allPoints.push(toPlane(coords));
      }
    }
    // all points on the same plane of the view
    const planeIndex = shapePoints[0].getZ();
    const tolerance = 1e-3;
    for (const point of allPoints.flat()) {
      if (Math.abs(point.getZ() - planeIndex) > tolerance) {
        return false;
      }
    }

    /**
     * Get a SCOORD from patient coordinates on the view plane.
     *
     * @param {PatientCoordinates} coords The patient coordinates.
     * @returns {SpatialCoordinate} The plane SCOORD.
     */
    const toScoord = function (coords) {
      const scoord = new SpatialCoordinate();
      // a closed 2D polyline is a 3D polygon
      scoord.graphicType = coords.graphicType === 'POLYGON'
        ? GraphicTypes.polyline : coords.graphicType;
      scoord.graphicData = [];
      for (const point of toPlane(coords)) {
        scoord.graphicData.push(
          point.getX().toString(), point.getY().toString());
      }
      return scoord;
    };

    // math shape
    let shape;
    if (typeof geometry.shortAxis !== 'undefined') {
      shape = getBidimensionalFromScoords(
        toScoord(geometry.shape), toScoord(geometry.shortAxis));
    } else {
      shape = getShapeFromScoord(toScoord(geometry.shape));
      // a 3D circle is an ellipse with equal axes
      if (shape instanceof Ellipse &&
        Math.abs(shape.getA() - shape.getB()) <= tolerance * shape.getA()) {
        shape = new Circle(shape.getCenter(), shape.getA());
      }
    }
    if (typeof shape === 'undefined') {
      return false;
    }
    this.mathShape = shape;
    if (typeof geometry.labelPosition !== 'undefined') {
      const point = toPlane(geometry.labelPosition)[0];
      this.labelPosition = new Point2D(point.getX(), point.getY());
    }
    if (typeof geometry.referencePoints !== 'undefined') {
      this.referencePoints = toPlane(geometry.referencePoints).map(
        function (point) {
          return new Point2D(point.getX(), point.getY());
        });
    }

    // plane and, if not read, referenced image: position of the
    // first point at the current view time position
    const values = viewController.getCurrentPosition().getValues();
    let first = geometry.shape.points[0];
    if (isLegacy) {
      first = planeHelper.getPositionFromPlanePoint(new Point2D(
        shapePoints[0].getX() - PIXEL_CENTER_OFFSET,
        shapePoints[0].getY() - PIXEL_CENTER_OFFSET
      ), planeIndex);
    }
    values[0] = first.getX();
    values[1] = first.getY();
    values[2] = first.getZ();
    const position = new Point(values);
    if (typeof this.referencedSopInstanceUID === 'undefined') {
      this.referencedSopInstanceUID =
        viewController.getImageUidFromPosition(position);
      this.referencedFrameNumber =
        viewController.getImageFrameNumberFromPosition(position);
      this.#timeIndex =
        this.#getTimeIndexFromPosition(viewController, position);
      // plane origin backup, see #setPlaneOrigin
      this.planeOrigin = viewController.getOrigin(position);
    }
    if (typeof this.referencedSopClassUID === 'undefined') {
      this.referencedSopClassUID = viewController.getSopClassUid();
    }
    if (!viewController.isAquisitionOrientation()) {
      this.planePoints = viewController.getPlanePoints(position);
    }

    // now in plane coordinates
    this.patientGeometry = undefined;
    return true;
  }

  /**
   * Get the index of the plane origin.
   *
   * @returns {Index|undefined} The index.
   */
  #getOriginIndex() {
    let res;
    if (typeof this.#viewController !== 'undefined') {
      let origin = this.planeOrigin;
      if (typeof this.planePoints !== 'undefined') {
        // origin on the plane, see PlaneHelper.getPlaneIndex
        const planeHelper = this.#viewController.getPlaneHelper();
        origin = planeHelper.getPositionFromPlanePoint(new Point2D(0, 0),
          planeHelper.getPlaneIndex(this.planePoints[0]));
      }
      const values = [origin.getX(), origin.getY(), origin.getZ()];
      const timeIndex = this.getTimeIndex();
      if (typeof timeIndex !== 'undefined') {
        values.push(this.#getTimePositionValue(timeIndex));
      }
      const originPoint = new Point(values);
      res = this.#viewController.getIndexFromPosition(originPoint);
    }
    return res;
  }

  /**
   * Get the centroid of the math shape.
   *
   * @returns {Point|undefined} The 3D centroid point.
   */
  getCentroid() {
    let res;
    if (typeof this.#viewController !== 'undefined' &&
      typeof this.mathShape.getCentroid !== 'undefined' &&
      typeof this.mathShape.getCentroid() !== 'undefined') {
      // find the slice index of the annotation origin
      const originIndex = this.#getOriginIndex();
      const scrollDimIndex = this.#viewController.getScrollDimIndex();
      const k = originIndex.getValues()[scrollDimIndex];
      // shape center converted to 3D
      const planePoint = this.mathShape.getCentroid();
      res = this.#viewController.getPositionFromPlanePoint(planePoint, k);
      // add time if defined
      const timeIndex = this.getTimeIndex();
      if (typeof timeIndex !== 'undefined') {
        const values = res.getValues();
        values[3] = this.#getTimePositionValue(timeIndex);
        res = new Point(values);
      }
    }
    return res;
  }

  /**
   * Get the time index (fourth dimension index) of the referenced
   * image.
   *
   * @returns {number|undefined} The index, undefined if there is no
   *   associated view controller or if the image has no time dimension.
   *   Set from the drawing position or, for a read annotation, from
   *   the referenced image.
   */
  getTimeIndex() {
    if (typeof this.#viewController === 'undefined') {
      return undefined;
    }
    return this.#timeIndex;
  }

  /**
   * Get the fourth dimension position value of a time index:
   *   the volume id if the image has some, the index otherwise.
   *
   * @param {number} timeIndex The time index.
   * @returns {number} The position value.
   */
  #getTimePositionValue(timeIndex) {
    const values = this.#viewController.getCurrentIndex().getValues();
    values[3] = timeIndex;
    return this.#viewController.getPositionFromIndex(
      new Index(values)).get(3);
  }

  /**
   * Check if a plane point is on the annotation math shape,
   *   within a tolerance.
   *
   * @param {Point2D} point The plane point to check.
   * @param {number} [tolerance] Optional maximum distance to the shape,
   *   defaults to 0.
   * @returns {boolean} True if the point is on the shape.
   */
  contains(point, tolerance = 0) {
    // arrow: the math shape is the tip and the reference point the tail
    if (this.mathShape instanceof Point2D &&
      typeof this.referencePoints?.[0] !== 'undefined') {
      return getDistanceToSegment(
        point, this.mathShape, this.referencePoints[0]) <= tolerance;
    }
    if (typeof this.mathShape?.contains !== 'function') {
      return false;
    }
    return this.mathShape.contains(point, tolerance);
  }

  /**
   * Set the annotation text expression.
   *
   * @param {Record<string, string>} labelText The list of label
   *   texts indexed by modality.
   */
  setTextExpr(labelText) {
    if (typeof this.#viewController !== 'undefined') {
      const modality = this.#viewController.getModality();

      if (typeof labelText[modality] !== 'undefined') {
        this.textExpr = labelText[modality];
      } else {
        this.textExpr = labelText['*'];
      }
    } else {
      logger.warn('Cannot set text expr without a view controller');
    }
  }

  /**
   * Get the annotation label text by applying the
   *   text expression on the current quantification.
   *
   * @returns {string} The resulting text.
   */
  getText() {
    return replaceFlags(this.textExpr, this.quantification);
  }

  /**
   * Update the annotation quantification.
   */
  updateQuantification() {
    if (typeof this.#viewController !== 'undefined' &&
      typeof this.mathShape !== 'undefined' &&
      typeof this.mathShape.quantify !== 'undefined') {
      this.quantification = this.mathShape.quantify(
        this.#viewController,
        this.#getOriginIndex(),
        getFlags(this.textExpr)
      );
    }
  }

  /**
   * Get the math shape associated draw factory.
   *
   * @returns {object|undefined} The factory.
   */
  getFactory() {
    let fac;
    // no factory if no mathShape
    if (typeof this.mathShape === 'undefined') {
      return fac;
    }
    // check in user provided factories
    if (typeof toolOptions.draw !== 'undefined') {
      for (const factoryName in toolOptions.draw) {
        const factory = toolOptions.draw[factoryName];
        if (factory.supports(this.mathShape)) {
          fac = new factory();
          break;
        }
      }
    }
    // check in default factories
    if (typeof fac === 'undefined') {
      for (const factoryName in defaultToolOptions.draw) {
        const factory = defaultToolOptions.draw[factoryName];
        if (factory.supports(this.mathShape)) {
          fac = new factory();
          break;
        }
      }
    }
    if (typeof fac === 'undefined') {
      logger.warn('No shape factory found for math shape');
    }
    return fac;
  }
}
