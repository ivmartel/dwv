import {Index} from '../math/index.js';
import {Vector3D} from '../math/vector.js';
import {Point2D} from '../math/point.js';
import {Point3D} from '../math/point.js';
import {isIdentityMat33} from '../math/matrix.js';
import {Size} from '../image/size.js';
import {Spacing} from '../image/spacing.js';
import {Image} from '../image/image.js';
import {MaskImage} from '../image/maskImage.js';
import {Geometry, SPATIAL_DIMS} from '../image/geometry.js';
import {PlaneHelper} from '../image/planeHelper.js';
import {
  getSliceIterator,
  getIteratorValues,
  getRegionSliceIterator,
  getVariableRegionSliceIterator
} from '../image/iterator.js';
import {PositionHelper} from '../image/positionHelper.js';
import {
  SlabProjectionModes,
  getMinimumSlabThickness,
  getProjectedValueAtIndex,
  getSlabSampler,
  getSlabSourceSlice,
  projectSlabValue
} from '../image/slab.js';
import {checkMprSuitability} from '../image/mprSuitability.js';

/**
 * @import {View} from '../image/view.js';
 * @import {WindowLevel} from '../image/windowLevel.js';
 * @import {WindowPreset} from '../image/windowPreset.js';
 * @import {Point} from '../math/point.js';
 * @import {Scalar2D} from '../math/scalar.js';
 * @import {Matrix33} from '../math/matrix.js';
 * @import {ViewLayer} from '../gui/viewLayer.js';
 * @import {MaskSegmentViewHelper} from '../image/maskSegmentViewHelper.js';
 * @import {
 *   SlabProjectionMode,
 *   SlabRange,
 *   MprSuitabilityResult
 * } from '../image/types.js';
 * @import {VolumeValue} from '../dicom/types.js';
 */

/**
 * View controller.
 */
export class ViewController {

  /**
   * Associated View.
   *
   * @type {View}
   */
  #view;

  /**
   * Plane helper.
   *
   * @type {PlaneHelper}
   */
  #planeHelper;

  /**
   * Third dimension player ID (created by setInterval).
   *
   * @type {number|undefined}
   */
  #playerID;

  /**
   * The view's initial slab projection mode and thickness (the ones
   * it had when this controller was created, ie after the view config
   * was applied), restored by {@link ViewController#resetSlab}.
   *
   * @type {{mode: SlabProjectionMode, thickness: number}}
   */
  #initialSlab;

  /**
   * @param {View} view The associated view.
   */
  constructor(view) {
    // check view
    if (typeof view.getImage() === 'undefined') {
      throw new Error('View does not have an image, cannot setup controller');
    }

    this.#view = view;

    // keep the initial slab for reset
    this.#initialSlab = {
      mode: view.getSlabProjectionMode(),
      thickness: view.getSlabThickness()
    };

    // setup the plane helper
    this.#planeHelper = new PlaneHelper(
      view.getImage().getGeometry(),
      view.getOrientation()
    );
  }

  /**
   * Get the plane helper.
   *
   * @returns {PlaneHelper} The helper.
   */
  getPlaneHelper() {
    return this.#planeHelper;
  }

  /**
   * Update the plane helper if there is a change in the image geometry.
   */
  updatePlaneHelper() {
    this.#planeHelper = new PlaneHelper(
      this.#view.getImage().getGeometry(),
      this.#view.getOrientation()
    );
  }

  /**
   * Check is the associated image is a mask.
   *
   * @returns {boolean} True if the associated image is a mask.
   */
  isMask() {
    return this.#view.isMask();
  }

  /**
   * Initialise the controller.
   */
  initialise() {
    // set window/level to first preset
    this.resetWindowLevel();
    // default position
    this.resetPosition();
  }

  /**
   * Reset the window level.
   */
  resetWindowLevel() {
    // set window/level to first preset
    this.setWindowLevelPresetById(0);
  }

  /**
   * Reset the position.
   */
  resetPosition() {
    // default position
    this.setCurrentPosition(this.getPositionFromPlanePoint(
      new Point2D(0, 0)
    ));
  }

  /**
   * Reset the slab projection mode and thickness to their initial
   * values: the ones the view had when it was created (a plain slice
   * unless the view config set a slab).
   */
  resetSlab() {
    this.setSlabThickness(this.#initialSlab.thickness);
    this.setSlabProjectionMode(this.#initialSlab.mode);
  }

  /**
   * Get the image modality.
   *
   * @returns {string} The modality.
   */
  getModality() {
    return this.#view.getImage().getMeta().Modality;
  }

  /**
   * Get the image SOP class UID.
   *
   * @returns {string|undefined} The uid.
   */
  getSopClassUid() {
    return this.#view.getImage().getMeta().SOPClassUID;
  }

  /**
   * Get the image UID at a position.
   *
   * @param {Point} position The position.
   * @returns {string} The UID.
   */
  getImageUidFromPosition(position) {
    return this.#view.getImage().getImageUid(
      this.getIndexFromPosition(position));
  }

  /**
   * Get the DICOM frame number, in its multi-frame instance, of the
   * image at a position.
   *
   * @param {Point} position The position.
   * @returns {number|undefined} The 1-based frame number, undefined
   *   for a single frame instance.
   */
  getImageFrameNumberFromPosition(position) {
    return this.#view.getImage().getImageFrameNumber(
      this.getIndexFromPosition(position));
  }

  /**
   * Get the image frame of reference UID.
   *
   * @returns {string|undefined} The uid.
   */
  getFrameOfReferenceUID() {
    return this.#view.getImage().getMeta().FrameOfReferenceUID;
  }

  /**
   * Get the window/level presets names.
   *
   * @returns {string[]} The presets names.
   */
  getWindowLevelPresetsNames() {
    return this.#view.getWindowPresetsNames();
  }

  /**
   * Add window/level presets to the view.
   *
   * @param {Record<string, WindowPreset>} presets A preset object.
   * @returns {object} The list of presets.
   */
  addWindowLevelPresets(presets) {
    return this.#view.addWindowPresets(presets);
  }

  /**
   * Set the window level to the preset with the input name.
   *
   * @param {string} name The name of the preset to activate.
   */
  setWindowLevelPreset(name) {
    this.#view.setWindowLevelPreset(name);
  }

  /**
   * Set the window level to the preset with the input id.
   *
   * @param {number} id The id of the preset to activate.
   */
  setWindowLevelPresetById(id) {
    this.#view.setWindowLevelPresetById(id);
  }

  /**
   * Check if the controller is playing.
   *
   * @returns {boolean} True if the controler is playing.
   */
  isPlaying() {
    return (typeof this.#playerID !== 'undefined');
  }

  /**
   * Get a position helper: returns a new helper
   * based on the current view.
   *
   * @returns {PositionHelper} The helper.
   */
  getPositionHelper() {
    return new PositionHelper(this.#view);
  }

  /**
   * Get the current position.
   *
   * @returns {Point} The position.
   */
  getCurrentPosition() {
    return this.#view.getCurrentPosition();
  }

  /**
   * Get the current index.
   *
   * @returns {Index} The current index.
   */
  getCurrentIndex() {
    return this.#view.getCurrentIndex();
  }

  /**
   * Check if the volume of this view can follow the one of another view.
   *
   * @param {ViewController} viewController The view controller to follow.
   * @param {number} value The volume id value to follow.
   * @returns {boolean} True if the volume can follow.
   */
  canSyncVolume(viewController, value) {
    return this.#view.getImage().getGeometry().canSyncVolume(
      viewController.#view.getImage().getGeometry(), value);
  }

  /**
   * Get the SOP image UID of the current image.
   *
   * @returns {string} The UID.
   */
  getCurrentImageUid() {
    return this.#view.getCurrentImageUid();
  }

  /**
   * Get the image origin for a image UID.
   *
   * @param {string} uid The UID.
   * @param {number} [frameNumber] The 1-based DICOM frame number,
   *   to find the frame of a multi-frame instance.
   * @returns {Point3D|undefined} The origin.
   */
  getOriginForImageUid(uid, frameNumber) {
    return this.#view.getOriginForImageUid(uid, frameNumber);
  }

  /**
   * Check if the input UID and, for multi-frame instances, frame number
   * reference a single image of the view image. False if the UID is
   * repeated over slices (not DICOM conformant) or not present.
   *
   * @param {string} uid The image UID (SOP Instance UID).
   * @param {number} [frameNumber] The 1-based DICOM frame number.
   * @returns {boolean} True if the reference is unique.
   */
  isImageUidUnique(uid, frameNumber) {
    return this.#view.getImage().isImageUidUnique(uid, frameNumber);
  }

  /**
   * Get the DICOM frame number of the image with the input UID:
   * the lowest frame number of the UID images, in the input volume
   * if provided.
   *
   * @param {string} uid The image UID (SOP Instance UID).
   * @param {number} [volumeIndex] The volume index (4th dimension).
   * @returns {number|undefined} The 1-based frame number, undefined
   *   for a single frame instance or if the UID is not part of
   *   the image.
   */
  getImageFrameNumberForImageUid(uid, volumeIndex) {
    return this.#view.getImage().getImageFrameNumberForImageUid(
      uid, volumeIndex);
  }

  /**
   * Get the volume index (4th dimension) of the image with the input UID.
   *
   * @param {string} uid The image UID (SOP Instance UID).
   * @param {number} [frameNumber] The 1-based DICOM frame number,
   *   to find the frame of a multi-frame instance.
   * @returns {number|undefined} The volume index, undefined if the
   *   UID is not part of the image.
   */
  getVolumeIndexForImageUid(uid, frameNumber) {
    return this.#view.getImage().getVolumeIndexForImageUid(uid, frameNumber);
  }

  /**
   * Check if the image includes an UID.
   *
   * @param {string} uid The UID.
   * @returns {boolean} True if present.
   */
  includesImageUid(uid) {
    return this.#view.includesImageUid(uid);
  }

  /**
   * Get the current oriented index.
   *
   * @returns {Index} The index.
   */
  getCurrentOrientedIndex() {
    let res = this.getCurrentIndex();
    if (typeof this.#view.getOrientation() !== 'undefined') {
      // view oriented => image de-oriented
      const vector = this.#planeHelper.getImageDeOrientedVector3D(
        new Vector3D(res.get(0), res.get(1), res.get(2))
      );
      res = new Index([
        vector.getX(),
        vector.getY(),
        vector.getZ()
      ]);
    }
    return res;
  }

  /**
   * Get the scroll dimension index.
   *
   * @returns {number} The index.
   */
  getScrollDimIndex() {
    return this.#view.getScrollDimIndex();
  }

  /**
   * Get the current index scroll value.
   *
   * @returns {number} The value.
   */
  getCurrentIndexScrollValue() {
    return this.getCurrentIndex().get(this.#view.getScrollDimIndex());
  }

  /**
   * Get the first origin or at a given position.
   *
   * @param {Point} [position] Optional position.
   * @returns {Point3D} The origin.
   */
  getOrigin(position) {
    return this.#view.getOrigin(position);
  }

  /**
   * Is this view in the same orientation as the image aquisition.
   *
   * @returns {boolean} True if in aquisition plane.
   */
  isAquisitionOrientation() {
    return this.#view.isAquisitionOrientation();
  }

  /**
   * Get the view orientation.
   *
   * @returns {Matrix33|undefined} The orientation matrix, undefined for
   *   the data aquisition orientation.
   */
  getOrientation() {
    return this.#view.getOrientation();
  }

  /**
   * Get a list of points that define the plane at input position,
   *   given this classes orientation.
   *
   * @param {Point} position The position.
   * @returns {Point3D[]} An origin and 2 cosines vectors.
   */
  getPlanePoints(position) {
    return this.#planeHelper.getPlanePoints(position);
  }

  /**
   * Get the current scroll position value.
   *
   * @returns {number} The value.
   */
  getCurrentScrollPosition() {
    const scrollDimIndex = this.#view.getScrollDimIndex();
    return this.#view.getCurrentPosition().get(scrollDimIndex);
  }

  /**
   * Generate display image data to be given to a canvas.
   *
   * @param {ImageData} array The array to fill in.
   * @param {Index} [index] Optional index at which to generate,
   *   otherwise generates at current index.
   */
  generateImageData(array, index) {
    this.#view.generateImageData(array, index);
  }

  /**
   * Set the associated image.
   *
   * @param {Image} img The associated image.
   */
  setImage(img) {
    // geometries to check
    const geometry0 = this.#view.getImage().getGeometry();
    const geometry1 = img.getGeometry();

    this.#view.setImage(img);

    // update if geometry changes
    if (!geometry0.equals(geometry1)) {
      // update helpers
      this.updatePlaneHelper();
    }
  }

  /**
   * Get the current view (2D) spacing.
   *
   * @returns {Scalar2D} The spacing as a 2D array.
   */
  get2DSpacing() {
    const spacing = this.#view.getImage().getGeometry().getSpacing(
      this.#view.getOrientation());
    return spacing.get2D();
  }

  /**
   * Get the image rescaled value at the input position.
   *
   * @param {Point} position The input position.
   * @returns {number|undefined} The image value or undefined if out of bounds
   *   or no quantifiable (for ex RGB).
   */
  getRescaledImageValue(position) {
    const image = this.#view.getImage();
    if (!image.canQuantify()) {
      return;
    }
    const geometry = image.getGeometry();
    const index = geometry.worldToIndex(position);
    let value;
    if (geometry.isIndexInBounds(index)) {
      value = image.getRescaledValueAtIndex(index);
    }
    return value;
  }

  /**
   * Get the numbers of the mask segments at the input position.
   *
   * @param {Point} position The input position.
   * @returns {number[]} The list of segment numbers, empty if the image
   *   is not a mask, for background or if out of bounds.
   */
  getSegmentNumbersAtPosition(position) {
    const image = this.#view.getImage();
    if (!(image instanceof MaskImage)) {
      return [];
    }
    const geometry = image.getGeometry();
    const index = geometry.worldToIndex(position);
    if (!geometry.isIndexInBounds(index)) {
      return [];
    }
    return image.getSegmentNumbersAtIndex(index);
  }

  /**
   * Get the image pixel unit.
   *
   * @returns {string} The unit.
   */
  getPixelUnit() {
    return this.#view.getImage().getMeta().pixelUnit;
  }

  /**
   * Get the image length unit.
   *
   * @returns {string} The unit.
   */
  getLengthUnit() {
    return this.#view.getImage().getMeta().lengthUnit;
  }

  /**
   * Get the image length reference: the plane where the lengths are
   *   valid when it is not the patient, for example 'detector' for
   *   projection images with an uncorrected Imager Pixel Spacing.
   *
   * @returns {string|undefined} The reference.
   */
  getLengthReference() {
    return this.#view.getImage().getMeta().lengthReference;
  }

  /**
   * Extract a slice from an image at the given index and orientation.
   *
   * @param {Image} image The image to parse.
   * @param {Index} index The index at which to get the
   *   image values.
   * @param {boolean} isRescaled Flag for rescaled values (default false).
   * @param {Matrix33} orientation The desired orientation.
   * @returns {Image} The extracted slice.
   */
  #getSlice(image, index, isRescaled, orientation) {
    // generate slice values
    const sliceIter = getSliceIterator(
      image,
      index,
      isRescaled,
      orientation
    );
    const sliceValues = getIteratorValues(sliceIter);
    // oriented geometry
    const orientedSize = image.getGeometry().getSize(orientation);
    const sizeValues = orientedSize.getValues();
    sizeValues[2] = 1;
    const sliceSize = new Size(sizeValues);
    const orientedSpacing = image.getGeometry().getSpacing(orientation);
    const spacingValues = orientedSpacing.getValues();
    spacingValues[2] = 1;
    const sliceSpacing = new Spacing(spacingValues);
    const sliceOrigin = new Point3D(0, 0, 0);
    const sliceGeometry =
      new Geometry([sliceOrigin], sliceSize, sliceSpacing);
    // slice image
    // @ts-expect-error -- sliceValues is a number[], Image expects a TypedArray
    return new Image(sliceGeometry, sliceValues);
  }

  /**
   * Get some values from the associated image in a region.
   *
   * @param {Point2D} min Minimum point.
   * @param {Point2D} max Maximum point.
   * @param {Index} index The index at which to get the
   *   image values (combined with min/max).
   * @returns {Array} A list of values.
   */
  getImageRegionValues(min, max, index) {
    let image = this.#view.getImage();
    const orientation = this.#view.getOrientation();
    let imageIndex = index;
    let rescaled = true;

    // create oriented slice if needed
    if (!isIdentityMat33(orientation)) {
      image = this.#getSlice(image, imageIndex, rescaled, orientation);
      // update position
      imageIndex = new Index([0, 0, 0]);
      rescaled = false;
    }

    // get region values
    const iter = getRegionSliceIterator(
      image, imageIndex, rescaled, min, max);
    let values = [];
    if (iter) {
      values = getIteratorValues(iter);
    }
    return values;
  }

  /**
   * Get some values from the associated image in variable regions.
   *
   * @param {number[][][]} regions A list of [x, y] pairs (min, max).
   * @param {Index} index The index at which to get the
   *   image values (combined with regions min/max).
   * @returns {Array} A list of values.
   */
  getImageVariableRegionValues(regions, index) {
    let image = this.#view.getImage();
    const orientation = this.#view.getOrientation();
    let imageIndex = index;
    let rescaled = true;

    // create oriented slice if needed
    if (!isIdentityMat33(orientation)) {
      image = this.#getSlice(image, imageIndex, rescaled, orientation);
      // update position
      imageIndex = new Index([0, 0, 0]);
      rescaled = false;
    }

    // get region values
    const iter = getVariableRegionSliceIterator(
      image, imageIndex, rescaled, regions);
    let values = [];
    if (iter) {
      values = getIteratorValues(iter);
    }
    return values;
  }

  /**
   * Can the image values be quantified?
   *
   * @returns {boolean} True if possible.
   */
  canQuantifyImage() {
    return this.#view.getImage().canQuantify();
  }

  /**
   * Can window and level be applied to the data?
   *
   * @returns {boolean} True if possible.
   * @deprecated Since v0.33, please use isMonochrome instead.
   */
  canWindowLevel() {
    return this.isMonochrome();
  }

  /**
   * Is the data monochrome.
   *
   * @returns {boolean} True if the data is monochrome.
   */
  isMonochrome() {
    return this.#view.getImage().isMonochrome();
  }

  /**
   * Check if this view's image can be slab projected (MIP, MinIP or
   * Mean). Only monochrome, non mask images are supported.
   *
   * @returns {{canProject: boolean, reason: string|undefined}} The result.
   */
  canProjectSlab() {
    if (this.#view.canSlabProject()) {
      return {canProject: true, reason: undefined};
    }
    const reason = this.isMask()
      ? 'mask images do not support slab projection'
      : 'slab projection is only supported for monochrome images';
    return {canProject: false, reason};
  }

  /**
   * Get the current slab projection mode.
   *
   * @returns {SlabProjectionMode} The mode.
   */
  getSlabProjectionMode() {
    return this.#view.getSlabProjectionMode();
  }

  /**
   * Set the slab projection mode.
   *
   * @param {SlabProjectionMode} mode The mode: 'none', 'mip', 'minip'
   *   or 'mean'.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   */
  setSlabProjectionMode(mode, silent) {
    this.#view.setSlabProjectionMode(mode, silent);
  }

  /**
   * Get the wanted slab thickness, in mm.
   *
   * @returns {number} The thickness, in mm.
   */
  getSlabThickness() {
    return this.#view.getSlabThickness();
  }

  /**
   * Set the slab thickness, in mm, centred on the current slice.
   *
   * @param {number} thickness The thickness, in mm.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   */
  setSlabThickness(thickness, silent) {
    this.#view.setSlabThickness(thickness, silent);
  }

  /**
   * Get the actual slab thickness, in mm, used for the current slab
   * thickness and mode: the value passed to
   * {@link ViewController#setSlabThickness} when projecting, one slice
   * spacing otherwise.
   *
   * @returns {number} The actual thickness, in mm.
   */
  getActualSlabThickness() {
    return this.#view.getActualSlabThickness();
  }

  /**
   * Check if this view is currently showing a slab projection (as
   * opposed to a plain slice).
   *
   * @returns {boolean} True if projecting.
   */
  isSlabProjection() {
    return this.#view.isSlabProjection();
  }

  /**
   * Get the slab half extent used for the current slab thickness and
   * mode: the distance, in (fractional) slices, from the current slice
   * to each slab edge (for ex 2.5 for a 5mm slab with a 1mm spacing).
   *
   * @returns {number} The half extent, 0 if not projecting.
   */
  getSlabHalfExtent() {
    return this.#view.getSlabHalfExtent();
  }

  /**
   * Get the slice spacing along this view's plane normal (ie the
   * scroll direction), derived from the image geometry (not the
   * SliceThickness tag).
   *
   * @returns {number} The spacing, in mm.
   */
  getSlabSpacing() {
    return this.#view.getSlabSpacing();
  }

  /**
   * Get the minimum usable slab thickness, in mm (the
   * `custom.minimumSlabThickness` override, or one slice spacing along
   * the plane normal by default).
   *
   * @returns {number} The minimum thickness, in mm.
   */
  getMinSlabThickness() {
    return getMinimumSlabThickness(this.#view.getSlabSpacing());
  }

  /**
   * Get the maximum usable slab thickness, in mm: the full extent of
   * the volume along the current plane normal.
   *
   * @returns {number} The maximum thickness, in mm.
   */
  getMaxSlabThickness() {
    return this.#view.getMaxSlabThickness();
  }

  /**
   * Get the slab-projected rescaled value at the input index, using the
   * view's current slab projection mode and thickness (identical to
   * `image.getRescaledValueAtIndex` when the view is not projecting).
   *
   * @param {Index} index The input index.
   * @returns {number|undefined} The value, or undefined if out of bounds
   *   or the image cannot be quantified.
   */
  getProjectedValueAtIndex(index) {
    return getProjectedValueAtIndex(
      this.#view.getImage(),
      index,
      this.#view.getSlabProjectionMode(),
      this.#view.getSlabHalfExtent(),
      this.#view.getScrollDimIndex()
    );
  }

  /**
   * Get the slab range around an index and a function returning the
   * rescaled value of a slice at the same in-plane position.
   *
   * @param {number[]} posValues The index values.
   * @returns {{range: SlabRange, getSliceValue: Function}} The slab
   *   range and the slice value function (called with a slice index).
   */
  #getSlabSampler(posValues) {
    return getSlabSampler(
      this.#view.getImage(),
      posValues,
      this.#view.getScrollDimIndex(),
      this.#view.getSlabHalfExtent()
    );
  }

  /**
   * Get the slab-projected rescaled values of all volumes (4th
   * dimension) at a position, using the view's current slab projection
   * mode and thickness (identical to `image.getRescaledValuesAtPosition`
   * when the view is not projecting).
   *
   * @param {Point} position The world position, only its first three
   *   dimensions are used.
   * @returns {VolumeValue[]} The values with their unit and volume id,
   *   ordered by volume index, empty if out of bounds or not
   *   quantifiable.
   */
  getProjectedValuesAtPosition(position) {
    const image = this.#view.getImage();
    const halfExtent = this.#view.getSlabHalfExtent();
    if (halfExtent === 0) {
      return image.getRescaledValuesAtPosition(position);
    }

    const result = [];
    if (!image.canQuantify()) {
      return result;
    }
    const geometry = image.getGeometry();
    const size = geometry.getSize();
    const values = geometry.worldToIndex(position)
      .getValues().slice(0, SPATIAL_DIMS);
    const hasVolumes = size.length() > SPATIAL_DIMS;
    if (hasVolumes) {
      values.push(0);
    }
    if (!geometry.isIndexInBounds(new Index(values))) {
      return result;
    }
    const nVolumes = hasVolumes ? size.get(3) : 1;
    let volumeIds = geometry.getVolumeIds();
    if (volumeIds?.length !== nVolumes) {
      volumeIds = undefined;
    }
    const unit = image.getMeta().pixelUnit;
    const mode = this.#view.getSlabProjectionMode();

    for (let v = 0; v < nVolumes; ++v) {
      if (hasVolumes) {
        values[3] = v;
      }
      const {range, getSliceValue} = this.#getSlabSampler(values.slice());
      const volumeId = typeof volumeIds !== 'undefined'
        ? {...volumeIds[v]} : {id: {value: v}};
      result.push({
        volumeId,
        pixValue: {
          value: projectSlabValue(mode, range, getSliceValue),
          unit
        }
      });
    }
    return result;
  }

  /**
   * Get the 3D world position of the source voxel used by the current
   * slab projection at a 2D plane point: the brightest voxel for MIP,
   * the darkest for MinIP, or the slab centre for Mean (there is no
   * single source slice for an average).
   *
   * @param {Point2D} planePoint The 2D plane point.
   * @returns {Point} The source voxel's world position, the plane
   *   point's world position if not projecting or outside of the volume.
   */
  getSlabSourcePosition(planePoint) {
    const worldPosition = this.getPositionFromPlanePoint(planePoint);
    const halfExtent = this.#view.getSlabHalfExtent();
    const mode = this.#view.getSlabProjectionMode();
    const image = this.#view.getImage();
    if (halfExtent === 0 || mode === SlabProjectionModes.mean ||
      !image.canQuantify()) {
      return worldPosition;
    }

    const geometry = image.getGeometry();
    const index = geometry.worldToIndex(worldPosition);
    // no data to sample outside of the volume
    if (!geometry.isIndexInBounds(index)) {
      return worldPosition;
    }
    const posValues = index.getValues();
    const {range, getSliceValue} = this.#getSlabSampler(posValues);
    const sourceValues = posValues.slice();
    sourceValues[this.#view.getScrollDimIndex()] =
      getSlabSourceSlice(mode, range, getSliceValue);
    return geometry.indexToWorld(new Index(sourceValues));
  }

  /**
   * Check if this view's image is suitable for multi-planar
   * reformation (MPR): flags not enough slices, inconsistent slice
   * spacing, and gantry tilt.
   *
   * @returns {MprSuitabilityResult} The result.
   */
  checkMprSuitability() {
    return checkMprSuitability(this.#view.getImage());
  }

  /**
   * Can the data be scrolled?
   *
   * @returns {boolean} True if the data has either the third dimension
   * or above greater than one.
   */
  canScroll() {
    return this.#view.getImage().canScroll(this.#view.getOrientation());
  }

  /**
   * Get the oriented image size.
   *
   * @returns {Size} The size.
   */
  getImageSize() {
    return this.#view.getImage().getGeometry().getSize(
      this.#view.getOrientation());
  }

  /**
   * Get the oriented image spacing.
   *
   * @returns {Spacing} The spacing.
   */
  getImageSpacing() {
    return this.#view.getImage().getGeometry().getSpacing(
      this.#view.getOrientation());
  }

  /**
   * Is the data size larger than one in the given dimension?
   *
   * @param {number} dim The dimension.
   * @returns {boolean} True if the image size is larger than one
   *   in the given dimension.
   */
  moreThanOne(dim) {
    return this.getImageSize().moreThanOne(dim);
  }

  /**
   * Get the image world (mm) 2D size.
   *
   * @returns {Scalar2D} The 2D size as {x,y}.
   */
  getImageWorldSize() {
    const geometry = this.#view.getImage().getGeometry();
    const size = geometry.getSize(this.#view.getOrientation()).get2D();
    const spacing = geometry.getSpacing(this.#view.getOrientation()).get2D();
    return {
      x: size.x * spacing.x,
      y: size.y * spacing.y
    };
  }

  /**
   * Get the image rescaled data range.
   *
   * @returns {object} The range as {min, max}.
   */
  getImageRescaledDataRange() {
    return this.#view.getImage().getRescaledDataRange();
  }

  /**
   * Compare the input meta data to the associated image one.
   *
   * @param {object} meta The meta data.
   * @returns {boolean} True if the associated image has equal meta data.
   */
  equalImageMeta(meta) {
    const imageMeta = this.#view.getImage().getMeta();
    // loop through input meta keys
    const metaKeys = Object.keys(meta);
    for (let i = 0; i < metaKeys.length; ++i) {
      const metaKey = metaKeys[i];
      if (typeof imageMeta[metaKey] === 'undefined') {
        return false;
      }
      if (imageMeta[metaKey] !== meta[metaKey]) {
        return false;
      }
    }
    return true;
  }

  /**
   * Check if the current position (default) or
   * the provided position is in bounds.
   *
   * @param {Point} [position] Optional position.
   * @returns {boolean} True is the position is in bounds.
   */
  isPositionInBounds(position) {
    return this.#view.isPositionInBounds(position);
  }

  /**
   * Set the current position.
   *
   * @param {Point} pos The position.
   * @param {boolean} [silent] If true, does not fire a
   *   positionchange event.
   * @returns {boolean} False if not in bounds.
   */
  setCurrentPosition(pos, silent) {
    return this.#view.setCurrentPosition(pos, silent);
  }

  /**
   * Get a world position from a 2D plane position.
   *
   * @param {Point2D} point2D The input point.
   * @param {number} [k] Optional slice index,
   *   if undefined, uses the current one.
   * @returns {Point} The associated position.
   */
  getPositionFromPlanePoint(point2D, k) {
    // keep third direction
    if (typeof k === 'undefined') {
      k = this.getCurrentIndexScrollValue();
    }
    const planePoint = new Point3D(point2D.getX(), point2D.getY(), k);
    // de-orient
    const point = this.#planeHelper.getImageOrientedPoint3D(planePoint);
    // ~indexToWorld to not loose precision
    const geometry = this.#view.getImage().getGeometry();
    const point3D = geometry.pointToWorld(point);
    // merge with current position to keep extra dimensions
    return this.getCurrentPosition().mergeWith3D(point3D);
  }

  /**
   * Check if an input plane point is in the geometrys' bounds.
   *
   * @param {Point2D} point2D The point to check.
   * @returns {boolean} True if in bounds.
   */
  validatePlanePoint(point2D) {
    const pos = this.getPositionFromPlanePoint(point2D);
    const geometry = this.#view.getImage().getGeometry();
    return geometry.isInBounds(pos);
  }

  /**
   * Get a 2D plane position from a world position.
   *
   * @param {Point} point The 3D position.
   * @returns {Point2D} The 2D position.
   */
  getPlanePositionFromPosition(point) {
    // orient
    const geometry = this.#view.getImage().getGeometry();
    // ~worldToIndex to not loose precision
    const point3D = geometry.worldToPoint(point);
    const planePoint = this.#planeHelper.getImageDeOrientedPoint3D(point3D);
    // return
    return new Point2D(
      planePoint.getX(),
      planePoint.getY(),
    );
  }

  /**
   * Get the index of a world position.
   *
   * @param {Point} point The 3D position.
   * @returns {Index} The index.
   */
  getIndexFromPosition(point) {
    // orient
    const geometry = this.#view.getImage().getGeometry();
    // ~worldToIndex to not loose precision
    return geometry.worldToIndex(point);
  }

  /**
   * Get the (unrounded) image point of a world position: like
   * {@link ViewController#getIndexFromPosition} but without flooring or
   * snapping to a slice, so that fractional voxel positions are kept.
   *
   * @param {Point} point The 3D position.
   * @returns {Point3D} The image point, in voxel units.
   */
  getPointFromPosition(point) {
    const geometry = this.#view.getImage().getGeometry();
    return geometry.worldToPoint(point);
  }

  /**
   * Get the world position of an index.
   *
   * @param {Index} index The index.
   * @returns {Point} The position.
   */
  getPositionFromIndex(index) {
    const geometry = this.#view.getImage().getGeometry();
    return geometry.indexToWorld(index);
  }

  /**
   * Set the current index.
   *
   * @param {Index} index The index.
   * @param {boolean} [silent] If true, does not fire a positionchange event.
   * @returns {boolean} False if not in bounds.
   */
  setCurrentIndex(index, silent) {
    return this.#view.setCurrentIndex(index, silent);
  }

  /**
   * Get a plane 3D position from a plane 2D position: does not compensate
   *   for the image origin. Needed for setting the scale center...
   *
   * @param {Point2D} point2D The 2D position.
   * @returns {Point3D} The 3D point.
   */
  getPlanePositionFromPlanePoint(point2D) {
    // keep third direction
    const k = this.getCurrentIndexScrollValue();
    const planePoint = new Point3D(point2D.getX(), point2D.getY(), k);
    // de-orient
    const point = this.#planeHelper.getTargetDeOrientedPoint3D(planePoint);
    // ~indexToWorld to not loose precision
    const geometry = this.#view.getImage().getGeometry();
    const spacing = geometry.getRealSpacing();
    return new Point3D(
      point.getX() * spacing.get(0),
      point.getY() * spacing.get(1),
      point.getZ() * spacing.get(2));
  }

  /**
   * Get a 3D offset from a plane one.
   *
   * @param {Scalar2D} offset2D The plane offset as {x,y}.
   * @returns {Vector3D} The 3D world offset.
   */
  getOffset3DFromPlaneOffset(offset2D) {
    return this.#planeHelper.getOffset3DFromPlaneOffset(offset2D);
  }

  /**
   * Scroll play: loop through all slices.
   */
  play() {
    // ensure data is scrollable: dim >= 3
    if (!this.canScroll()) {
      return;
    }
    if (typeof this.#playerID === 'undefined') {
      const image = this.#view.getImage();
      const recommendedDisplayFrameRate =
        image.getMeta().RecommendedDisplayFrameRate;
      const milliseconds = this.#view.getPlaybackMilliseconds(
        recommendedDisplayFrameRate);
      const size = image.getGeometry().getSize();
      const canScroll3D = size.canScroll3D();
      const helper = this.getPositionHelper();

      const playerID = setInterval(() => {
        let canDoMore;
        if (canScroll3D) {
          canDoMore = helper.incrementPositionAlongScroll();
        } else {
          canDoMore = helper.incrementPosition(3);
        }
        // end of scroll, loop back
        if (!canDoMore) {
          const pos1 = this.getCurrentIndex();
          const values = pos1.getValues();
          const orientation = this.#view.getOrientation();
          if (canScroll3D) {
            values[orientation.getThirdColMajorDirection()] = 0;
          } else {
            values[3] = 0;
          }
          const index = new Index(values);
          const geometry = this.#view.getImage().getGeometry();
          this.setCurrentPosition(geometry.indexToWorld(index));
        }
      }, milliseconds);
      // setInterval returns a number with the DOM types but a
      // NodeJS.Timeout with the node ones (for ex in the IDE)
      this.#playerID = /** @type {number} */ (
        /** @type {unknown} */ (playerID));
    } else {
      this.stop();
    }
  }

  /**
   * Stop scroll playing.
   */
  stop() {
    if (typeof this.#playerID !== 'undefined') {
      clearInterval(this.#playerID);
      this.#playerID = undefined;
    }
  }

  /**
   * Get the window/level.
   *
   * @returns {WindowLevel} The window and level.
   */
  getWindowLevel() {
    return this.#view.getWindowLevel();
  }

  /**
   * Get the current window level preset name.
   *
   * @returns {string} The preset name.
   */
  getCurrentWindowPresetName() {
    return this.#view.getCurrentWindowPresetName();
  }

  /**
   * Set the window and level.
   *
   * @param {WindowLevel} wl The window and level.
   */
  setWindowLevel(wl) {
    this.#view.setWindowLevel(wl);
  }

  /**
   * Get the colour map.
   *
   * @returns {string} The colour map name.
   */
  getColourMap() {
    return this.#view.getColourMap();
  }

  /**
   * Set the colour map.
   *
   * @param {string} name The colour map name.
   */
  setColourMap(name) {
    this.#view.setColourMap(name);
  }

  /**
   * @callback alphaFn
   * @param {number[]|number} value The pixel value.
   * @param {number} index The values' index.
   * @returns {number} The opacity of the input value.
   */

  /**
   * Set the view per value alpha function.
   *
   * @param {alphaFn} func The function.
   */
  setViewAlphaFunction(func) {
    this.#view.setAlphaFunction(func);
  }

  /**
   * Set the mask segment view helper to handle
   *   hidden segments.
   *
   * @param {MaskSegmentViewHelper} helper The helper.
   */
  setMaskViewHelper(helper) {
    this.#view.setMaskViewHelper(helper);
  }

  /**
   * Get the segment highlight.
   *
   * @returns {{segmentNumber: number, opacity: number}|undefined}
   *   The highlighted segment number and its opacity factor.
   */
  getSegmentHighlight() {
    return this.#view.getSegmentHighlight();
  }

  /**
   * Set the segment highlight: the opacity of the given segment
   *   is multiplied by the input factor. Only one segment can be
   *   highlighted at a time.
   * This only has an effect on segmentation views.
   *
   * @param {number} [segmentNumber] The segment number,
   *   undefined to remove the highlight.
   * @param {number} [opacity] The opacity factor (between 0 and 1),
   *   defaults to 1.
   */
  setSegmentHighlight(segmentNumber, opacity) {
    this.#view.setSegmentHighlight(segmentNumber, opacity);
  }

  /**
   * Get the fill opacity relative to the global opacity.
   *
   * @returns {number} The fill opacity (between 0 and 1).
   */
  getFillOpacity() {
    return this.#view.getFillOpacity();
  }

  /**
   * Set the fill opacity relative to the global opacity.
   * This only has an effect on segmentation views, or any other alpha
   * function that makes use of it.
   *
   * @param {number} opacity The fill opacity (between 0 and 1).
   */
  setFillOpacity(opacity) {
    this.#view.setFillOpacity(opacity);
  }

  /**
   * Get the thickness of the contour in pixels.
   *
   * @returns {number} The contour thickness (integer >= 1).
   */
  getContourThickness() {
    return this.#view.getContourThickness();
  }

  /**
   * Set the thickness of the contour in pixels.
   * This only has an effect on segmentation views, or any other alpha
   * function that makes use of it.
   *
   * @param {number} thickness The contour thickness (integer >= 1).
   */
  setContourThickness(thickness) {
    this.#view.setContourThickness(thickness);
  }

  /**
   * Bind the view image to the provided layer.
   *
   * @param {ViewLayer} viewLayer The layer to bind.
   */
  bindImageAndLayer(viewLayer) {
    const image = this.#view.getImage();
    image.addEventListener('imagecontentchange',
      viewLayer.onimagecontentchange
    );
    image.addEventListener('imagegeometrychange',
      viewLayer.onimagegeometrychange
    );
    image.addEventListener('imageresampled',
      viewLayer.onimageresampled
    );
  }

  /**
   * Unbind the view image to the provided layer. Also stops the view
   * listening to its image (the view is not used after its layer is
   * unbound), so that the image does not keep it in memory.
   *
   * @param {ViewLayer} viewLayer The layer to unbind.
   */
  unbindImageAndLayer(viewLayer) {
    this.#view.unbindImage();
    const image = this.#view.getImage();
    image.removeEventListener('imagecontentchange',
      viewLayer.onimagecontentchange
    );
    image.removeEventListener('imagegeometrychange',
      viewLayer.onimagegeometrychange
    );
    image.removeEventListener('imageresampled',
      viewLayer.onimageresampled
    );
  }

} // class ViewController
