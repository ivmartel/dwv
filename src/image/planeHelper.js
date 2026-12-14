import {Vector3D} from '../math/vector.js';
import {Point, Point3D, Point2D} from '../math/point.js';
import {isIdentityMat33} from '../math/matrix.js';
import {
  getCosinesFromOrientation,
  getTargetOrientation,
  getLegacyTargetOrientation
} from '../math/orientation.js';
import {getOrientedArray3D, getDeOrientedArray3D} from './geometry.js';

/**
 * @import {Index} from '../math/index.js';
 * @import {Geometry} from '../image/geometry.js';
 * @import {Matrix33} from '../math/matrix.js';
 * @import {Spacing} from './spacing.js';
 * @import {Scalar2D, Scalar3D} from '../math/scalar.js';
 */

/**
 * Plane geometry helper.
 */
export class PlaneHelper {

  /**
   * The image geometry.
   *
   * @type {Geometry}
   */
  #imageGeometry;

  /**
   * The associated spacing.
   *
   * @type {Spacing}
   */
  #spacing;

  /**
   * The image orientation.
   *
   * @type {Matrix33}
   */
  #imageOrientation;

  /**
   * The viewe orientation.
   *
   * @type {Matrix33}
   */
  #viewOrientation;

  /**
   * The target orientation.
   *
   * @type {Matrix33}
   */
  #targetOrientation;

  /**
   * @param {Geometry} imageGeometry The image geometry.
   * @param {Matrix33} viewOrientation The view orientation.
   */
  constructor(imageGeometry, viewOrientation) {
    this.#imageGeometry = imageGeometry;
    this.#spacing = imageGeometry.getRealSpacing();
    this.#imageOrientation = imageGeometry.getOrientation();
    this.#viewOrientation = viewOrientation;

    this.#targetOrientation = getTargetOrientation(
      this.#imageOrientation, viewOrientation);
  }

  /**
   * Get the view orientation.
   *
   * @returns {Matrix33} The orientation matrix.
   */
  getViewOrientation() {
    return this.#viewOrientation;
  }

  /**
   * Get the target orientation.
   *
   * @returns {Matrix33} The orientation matrix.
   */
  getTargetOrientation() {
    return this.#targetOrientation;
  }

  /**
   * Get a 3D offset from a plane one.
   *
   * @param {Scalar2D} offset2D The plane offset as {x,y}.
   * @returns {Vector3D} The 3D world offset.
   */
  getOffset3DFromPlaneOffset(offset2D) {
    // make 3D
    const planeOffset = new Vector3D(
      offset2D.x, offset2D.y, 0);
    // de-orient
    const pixelOffset = this.getTargetDeOrientedVector3D(planeOffset);
    // ~indexToWorld
    return new Vector3D(
      pixelOffset.getX() * this.#spacing.get(0),
      pixelOffset.getY() * this.#spacing.get(1),
      pixelOffset.getZ() * this.#spacing.get(2));
  }

  /**
   * Get a plane offset from a 3D one.
   *
   * @param {Scalar3D} offset3D The 3D offset as {x,y,z}.
   * @returns {Scalar2D} The plane offset as {x,y}.
   */
  getPlaneOffsetFromOffset3D(offset3D) {
    // ~worldToIndex
    const pixelOffset = new Vector3D(
      offset3D.x / this.#spacing.get(0),
      offset3D.y / this.#spacing.get(1),
      offset3D.z / this.#spacing.get(2));
    // orient
    const planeOffset = this.getTargetOrientedVector3D(pixelOffset);
    // make 2D
    return {
      x: planeOffset.getX(),
      y: planeOffset.getY()
    };
  }

  /**
   * Orient an input vector from real to target space.
   *
   * @param {Vector3D} vector The input vector.
   * @returns {Vector3D} The oriented vector.
   */
  getTargetOrientedVector3D(vector) {
    let planeVector = vector;
    if (typeof this.#targetOrientation !== 'undefined') {
      planeVector =
        this.#targetOrientation.getInverse().multiplyVector3D(vector);
    }
    return planeVector;
  }

  /**
   * De-orient an input vector from target to real space.
   *
   * @param {Vector3D} planeVector The input vector.
   * @returns {Vector3D} The de-orienteded vector.
   */
  getTargetDeOrientedVector3D(planeVector) {
    let vector = planeVector;
    if (typeof this.#targetOrientation !== 'undefined') {
      vector = this.#targetOrientation.multiplyVector3D(planeVector);
    }
    return vector;
  }

  /**
   * De-orient an input point from target to real space.
   *
   * @param {Point3D} planePoint The input point.
   * @returns {Point3D} The de-orienteded point.
   */
  getTargetDeOrientedPoint3D(planePoint) {
    let point = planePoint;
    if (typeof this.#targetOrientation !== 'undefined') {
      point = this.#targetOrientation.multiplyPoint3D(planePoint);
    }
    return point;
  }

  /**
   * Orient an input vector from target to image space.
   *
   * @param {Vector3D} planeVector The input vector.
   * @returns {Vector3D} The orienteded vector.
   */
  getImageOrientedVector3D(planeVector) {
    let vector = planeVector;
    if (typeof this.#viewOrientation !== 'undefined') {
      // image oriented => view de-oriented
      const values = getDeOrientedArray3D(
        [
          planeVector.getX(),
          planeVector.getY(),
          planeVector.getZ()
        ],
        this.#viewOrientation);
      vector = new Vector3D(
        values[0],
        values[1],
        values[2]
      );
    }
    return vector;
  }

  /**
   * Orient an input point from target to image space.
   *
   * @param {Point3D} planePoint The input vector.
   * @returns {Point3D} The orienteded vector.
   */
  getImageOrientedPoint3D(planePoint) {
    let point = planePoint;
    if (typeof this.#viewOrientation !== 'undefined') {
      // image oriented => view de-oriented
      const values = getDeOrientedArray3D(
        [
          planePoint.getX(),
          planePoint.getY(),
          planePoint.getZ()
        ],
        this.#viewOrientation);
      point = new Point3D(
        values[0],
        values[1],
        values[2]
      );
    }
    return point;
  }

  /**
   * De-orient an input vector from image to target space.
   *
   * @param {Vector3D} vector The input vector.
   * @returns {Vector3D} The de-orienteded vector.
   */
  getImageDeOrientedVector3D(vector) {
    let planeVector = vector;
    if (typeof this.#viewOrientation !== 'undefined') {
      // image de-oriented => view oriented
      const orientedValues = getOrientedArray3D(
        [
          vector.getX(),
          vector.getY(),
          vector.getZ()
        ],
        this.#viewOrientation);
      planeVector = new Vector3D(
        orientedValues[0],
        orientedValues[1],
        orientedValues[2]
      );
    }
    return planeVector;
  }

  /**
   * De-orient an input point from image to target space.
   *
   * @param {Point3D} point The input point.
   * @returns {Point3D} The de-orienteded point.
   */
  getImageDeOrientedPoint3D(point) {
    let planePoint = point;
    if (typeof this.#viewOrientation !== 'undefined') {
      // image de-oriented => view oriented
      const orientedValues = getOrientedArray3D(
        [
          point.getX(),
          point.getY(),
          point.getZ()
        ],
        this.#viewOrientation);
      planePoint = new Point3D(
        orientedValues[0],
        orientedValues[1],
        orientedValues[2]
      );
    }
    return planePoint;
  }

  /**
   * Get a world position from a 2D plane position.
   *
   * @param {Point2D} point2D The plane point.
   * @param {number} k The slice index.
   * @returns {Point3D} The world position.
   */
  getPositionFromPlanePoint(point2D, k) {
    const planePoint = new Point3D(point2D.getX(), point2D.getY(), k);
    // de-orient
    const point = this.getImageOrientedPoint3D(planePoint);
    // ~indexToWorld to not loose precision
    return this.#imageGeometry.pointToWorld(point);
  }

  /**
   * Get a 2D plane position from a world position.
   *
   * @param {Point} point The world position.
   * @returns {Point3D} The plane point.
   */
  getPlanePointFromPosition(point) {
    const point3D = this.#imageGeometry.worldToPoint(point);
    return this.getImageDeOrientedPoint3D(point3D);
  }

  /**
   * Get a 2D plane position from a world position as saved in
   *   annotations by previous versions: from the first origin and
   *   the mean slice spacing.
   *
   * @param {Point} point The world position.
   * @returns {Point3D} The plane point.
   */
  getLegacyPlanePointFromPosition(point) {
    const origin = this.#imageGeometry.getOrigin();
    const point3D = this.#imageGeometry.getOrientation().getInverse()
      .multiplyPoint3D(new Point3D(
        point.get(0) - origin.getX(),
        point.get(1) - origin.getY(),
        point.get(2) - origin.getZ()
      ));
    const spacing = this.#imageGeometry.getSpacing();
    return this.getImageDeOrientedPoint3D(new Point3D(
      point3D.getX() / spacing.get(0),
      point3D.getY() / spacing.get(1),
      point3D.getZ() / spacing.get(2)
    ));
  }

  /**
   * Get the cosines of this plane.
   *
   * @returns {number[]} The 2 cosines vectors (3D).
   */
  getCosines() {
    return getCosinesFromOrientation(this.#targetOrientation);
  }

  /**
   * Get the cosines of this plane as saved in annotations by
   *   previous versions, see getLegacyTargetOrientation.
   *
   * @returns {number[]} The 2 cosines vectors (3D).
   */
  getLegacyCosines() {
    return getCosinesFromOrientation(getLegacyTargetOrientation(
      this.#imageOrientation, this.#targetOrientation));
  }

  /**
   * Get the plane index of a plane origin given by getPlanePoints.
   *   Its native scroll value is the one of the closest image origin:
   *   on a non acquisition plane of an oblique image, it is not on
   *   the plane, the index then comes from its other values.
   *
   * @param {Point3D} planeOrigin The plane origin.
   * @returns {number} The plane index.
   */
  getPlaneIndex(planeOrigin) {
    const values = planeOrigin.getValues();
    const first = this.getPositionFromPlanePoint(
      new Point2D(0, 0), 0).getValues();
    const second = this.getPositionFromPlanePoint(
      new Point2D(0, 0), 1).getValues();
    // the other dimension with the largest plane step
    const scrollDimIndex = this.getNativeScrollDimIndex();
    const dim1 = (scrollDimIndex + 1) % 3;
    const dim2 = (scrollDimIndex + 2) % 3;
    const dim = Math.abs(second[dim1] - first[dim1]) >=
      Math.abs(second[dim2] - first[dim2]) ? dim1 : dim2;
    const step = second[dim] - first[dim];
    if (this.isAquisitionOrientation() || step === 0) {
      return this.getPlanePointFromPosition(new Point(values)).getZ();
    }
    return Math.round((values[dim] - first[dim]) / step);
  }

  /**
   * Get a list of points that define the plane at input position,
   *   given this classes orientation.
   *
   * @param {Point} position The position.
   * @returns {Point3D[]} An origin and 2 cosines vectors.
   */
  getPlanePoints(position) {
    // snap to grid
    const index = this.worldToIndex(position);
    const snapPosition = this.indexToWorld(index);
    // get plane point
    const planePoint = this.getPlanePointFromPosition(snapPosition);
    // get origin
    const planeOrigin = this.getPositionFromPlanePoint(
      new Point2D(0, 0), planePoint.getZ());
    // find image origin
    const origins = this.#imageGeometry.getOrigins();
    const closestOriginIndex = planeOrigin.getClosest(origins);
    const imageOrigin = origins[closestOriginIndex];

    // use image origin for scroll to cope with
    // possible irregular slice spacing
    const pValues = planeOrigin.getValues();
    const iValues = imageOrigin.getValues();
    const scrollDimIndex = this.getNativeScrollDimIndex();
    pValues[scrollDimIndex] = iValues[scrollDimIndex];

    // plane cosines
    const cosines = this.getCosines();

    return [
      new Point3D(pValues[0], pValues[1], pValues[2]),
      new Point3D(cosines[0], cosines[1], cosines[2]),
      new Point3D(cosines[3], cosines[4], cosines[5])
    ];
  }

  /**
   * Image world to index.
   *
   * @param {Point} point The input point.
   * @returns {Index} The corresponding index.
   */
  worldToIndex(point) {
    return this.#imageGeometry.worldToIndex(point);
  }

  /**
   * Image index to world.
   *
   * @param {Index} index The input index.
   * @returns {Point} The corresponding point.
   */
  indexToWorld(index) {
    return this.#imageGeometry.indexToWorld(index);
  }

  /**
   * Is this view in the same orientation as the image aquisition.
   *
   * @returns {boolean} True if in aquisition plane.
   */
  isAquisitionOrientation() {
    return isIdentityMat33(this.#viewOrientation);
  }

  /**
   * Reorder values to follow target orientation.
   *
   * @param {Scalar3D} values Values as {x,y,z}.
   * @returns {Scalar3D} Reoriented values as {x,y,z}.
   */
  getTargetOrientedPositiveXYZ(values) {
    const orientedValues = getOrientedArray3D(
      [
        values.x,
        values.y,
        values.z
      ],
      this.#targetOrientation);
    return {
      x: orientedValues[0],
      y: orientedValues[1],
      z: orientedValues[2]
    };
  }

  /**
   * Get the (view) scroll dimension index.
   *
   * @returns {number} The index.
   */
  getScrollDimIndex() {
    let index;
    if (typeof this.#viewOrientation !== 'undefined') {
      index = this.#viewOrientation.getThirdColMajorDirection();
    } else {
      index = 2;
    }
    return index;
  }

  /**
   * Get the native (image) scroll dimension index.
   *
   * @returns {number} The index.
   */
  getNativeScrollDimIndex() {
    let index;
    if (typeof this.#imageOrientation !== 'undefined') {
      index = this.#imageOrientation.getThirdColMajorDirection();
    } else {
      index = 2;
    }
    return index;
  }

} // class PlaneHelper
