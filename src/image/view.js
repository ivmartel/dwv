import {Index} from '../math/index.js';
import {ModalityLut, isLutBitsStored} from './modalityLut.js';
import {WindowLut} from './windowLut.js';
import {luts} from './luts.js';
import {VoiLut, VoiLutFunctionNames} from './voiLut.js';
import {
  WindowLevel,
  equalWl,
  validateWindowLevel
} from './windowLevel.js';
import {WindowPreset} from './windowPreset.js';
import {generateImageDataMonochrome} from './viewMonochrome.js';
import {
  generateImageDataPaletteColor,
  generateImageDataPaletteColorBlend
} from './viewPaletteColor.js';
import {generateImageDataRgb} from './viewRgb.js';
import {generateImageDataYbrFull} from './viewYbrFull.js';
import {ViewFactory} from './viewFactory.js';
import {MaskImage} from './maskImage.js';
import {isIdentityMat33} from '../math/matrix.js';
import {
  arrayIterator,
  getSliceIterator
} from '../image/iterator.js';
import {projectSlab} from '../image/slabProjection.js';
import {
  SlabProjectionModes,
  getActualSlabThickness,
  getMinimumSlabThickness,
  getProjectedValueAtIndex,
  getSlabHalfExtent,
  isSlabProjectionMode
} from '../image/slab.js';

import {RescaleSlopeAndIntercept} from './rsi.js';
import {MaskSegmentViewHelper} from '../image/maskSegmentViewHelper.js';
import {MAX_CONTOUR_SIZE} from './imageContour.js';

/**
 * @import {Image} from './image.js';
 * @import {ColourMap} from './luts.js';
 * @import {Matrix33} from '../math/matrix.js';
 * @import {Point, Point3D} from '../math/point.js';
 * @import {DataElement} from '../dicom/dataElement.js';
 * @import {SlabProjectionMode} from './types.js';
 */

/**
 * List of view event names.
 *
 * @type {string[]}
 */
export const viewEventNames = [
  'wlchange',
  'wlpresetadd',
  'colourmapchange',
  'positionchange',
  'opacitychange',
  'alphafuncchange',
  'maskviewchange',
  'slabthicknesschange',
  'slabmodechange'
];

/**
 * Image events that change its data, and so invalidate the slab
 * projection cache of a view: content (for ex a progressive load),
 * geometry (for ex appended slices, that change the slab clipping) and
 * resampling (rewrites the buffer).
 *
 * @type {string[]}
 */
const slabCacheImageEventNames = [
  'imagecontentchange',
  'imagegeometrychange',
  'imageresampled'
];

/**
 * Demo View creation from DICOM elements and image.
 *
 * Warning: not to be used in production code.
 *
 * @param {Record<string, DataElement>} elements The DICOM elements.
 * @param {Image} image The associated image.
 * @returns {View} The View object.
 */
export function demoCreateView(elements, image) {
  const factory = new ViewFactory();
  return factory.create(elements, image);
}

/**
 * View class.
 *
 * Need to set the window lookup table once created
 * (either directly or with helper methods).
 *
 * @example
 * import {DicomParser, demoCreateImage, demoCreateView} from '//esm.sh/dwv';
 * // XMLHttpRequest onload callback
 * const onload = function (event) {
 *   // parse the dicom buffer
 *   const dicomParser = new DicomParser();
 *   dicomParser.parse(event.target.response);
 *   // create the image object
 *   const image = demoCreateImage(dicomParser.getDicomElements());
 *   // create the view
 *   const view = demoCreateView(dicomParser.getDicomElements(), image);
 *   // setup canvas
 *   const canvas = document.createElement('canvas');
 *   canvas.width = 256;
 *   canvas.height = 256;
 *   const ctx = canvas.getContext("2d");
 *   // update the image data
 *   const imageData = ctx.createImageData(256, 256);
 *   view.generateImageData(imageData);
 *   ctx.putImageData(imageData, 0, 0);
 *   // update html
 *   const div = document.getElementById('dwv');
 *   div.appendChild(canvas);
 * };
 * // DICOM file request
 * const request = new XMLHttpRequest();
 * const url = 'https://raw.githubusercontent.com/ivmartel/dwv/master/tests/data/bbmri-53323851.dcm';
 * request.open('GET', url);
 * request.responseType = 'arraybuffer';
 * request.onload = onload;
 * request.send();
 */
export class View extends EventTarget {

  /**
   * The associated image.
   *
   * @type {Image}
   */
  #image;

  /**
   * Window lookup table: pre-computed for constant RSI integer data
   *   with a limited number of bits stored, applied on rescaled
   *   values otherwise.
   *
   * @type {WindowLut}
   */
  #windowLut;

  /**
   * Flag for image constant RSI.
   *
   * @type {boolean}
   */
  #isConstantRSI;

  /**
   * Flag for image data that can use pre-computed lookup tables.
   *
   * @type {boolean}
   */
  #isLutData;

  /**
   * Window presets.
   * Minmax will be filled at first use (see view.setWindowLevelPreset).
   *
   * @type {Record<string, WindowPreset>}
   */
  #windowPresets = {minmax: new WindowPreset('minmax')};

  /**
   * Current window preset name.
   *
   * @type {string}
   */
  #currentPresetName;

  /**
   * Current window level.
   *
   * @type {WindowLevel}
   */
  #currentWl;

  /**
   * Colour map name.
   *
   * @type {string}
   */
  #colourMapName = 'plain';

  /**
   * Current position as a Point.
   * Store position and not index to stay geometry independent.
   *
   * @type {Point}
   */
  #currentPosition;

  /**
   * View orientation. Undefined will use the original slice ordering.
   *
   * @type {Matrix33}
   */
  #orientation;

  /**
   * The ill (non-contour) opacity relative to global opacity.
   * This only has an effect on segmentation views, or any other alpha
   * function that makes use of it.
   *
   * @type {number}
   */
  #fillOpacity = 0.33;

  /**
   * The thickness of the contour in pixels.
   * This only has an effect on segmentation views, or any other alpha
   * function that makes use of it.
   *
   * @type {number}
   */
  #contourThickness = 1;

  /**
   * @callback alphaFn
   * @param {number[]|number} value The pixel value.
   *   Can be a number for monochrome data or an array for RGB data.
   * @param {number} index The values' index.
   * @returns {number} The opacity of the input value in [0,255] range.
   */

  /**
   * @callback maskAlphaFn
   * @param {number} value The pixel value.
   *   Can be a number for monochrome data or an array for RGB data.
   * @param {number} index The values' index.
   * @returns {number} The opacity of the input value in [0,255] range.
   */

  /**
   * Per value alpha function.
   *
   * @type {alphaFn|maskAlphaFn}
   */
  #alphaFunction;

  /**
   * Image alpha function.
   *
   * @type {alphaFn}
   */
  #imageAlphaFunction = function (_value, _index) {
    // default always returns fully visible
    return 0xff;
  };

  /**
   * Mask image alpha function.
   *
   * @type {maskAlphaFn}
   */
  #maskAlphaFuntion = (value, index) => {
    // transparent: 0 (background) and hidden
    if (value === 0 || this.#segmentViewHelper.isHidden(value)) {
      return 0;
    }

    let alpha = this.#getMaskAlpha(index);
    // highlighted segment
    if (typeof this.#segmentHighlight !== 'undefined' &&
      value === this.#segmentHighlight.segmentNumber) {
      alpha *= this.#segmentHighlight.opacity;
    }
    return alpha;
  };

  /**
   * Get the mask alpha of a non background and visible value.
   *
   * @param {number} index The values' index.
   * @returns {number} The opacity of the value in [0,255] range.
   */
  #getMaskAlpha(index) {
    if (this.getContourThickness() !== 0) {
      // ideally getContourDistance would be passed in by an
      // iterator, but that would require a large change to a
      // lot of components for this one edge case.
      // (this function is only called by the mask alpha function,
      // only installed when isMask() is true, so #image is a MaskImage here)
      const contourDistance =
        /** @type {MaskImage} */ (this.#image).getContour().getDistance(
          index,
          this.getOrientation()
        );
      if (contourDistance <= this.getContourThickness()) {
        return 0xff;
      }
      return 0xff * this.getFillOpacity();
    }

    return 0xff * this.getFillOpacity();
  }

  /**
   * Highlighted segment: its number and opacity factor.
   *
   * @type {{segmentNumber: number, opacity: number}|undefined}
   */
  #segmentHighlight;

  /**
   * Segment view helper to handle
   *   hidden segments.
   *
   * @type {MaskSegmentViewHelper|undefined}
   */
  #segmentViewHelper;

  /**
   * Slab projection mode, 'none' for a plain slice.
   *
   * @type {SlabProjectionMode}
   */
  #slabProjectionMode = SlabProjectionModes.none;

  /**
   * Wanted slab thickness, in mm. A value smaller than one slice spacing
   * along the plane normal is equivalent to 0 (a plain slice).
   *
   * @type {number}
   */
  #slabThickness = 0;

  /**
   * Cache of the last computed slab (projected) slice values, to avoid
   * recomputing the projection on window/level, colour map, zoom or pan
   * changes. Holds a single entry: it is replaced (not grown) whenever
   * the position, thickness or mode changes.
   *
   * @type {{key: string, values: Float64Array}|undefined}
   */
  #slabCache;

  /**
   * Clear the slab projection cache, called when the image data
   * changes, see {@link slabCacheImageEventNames}.
   */
  #clearSlabCache = () => {
    this.#slabCache = undefined;
  };

  /**
   * @param {Image} image The associated image.
   */
  constructor(image) {
    super();
    this.setImage(image);
  }

  /**
   * Get the associated image.
   *
   * @returns {Image} The associated image.
   */
  getImage() {
    return this.#image;
  }

  /**
   * Set the associated image.
   *
   * @param {Image} image The associated image.
   */
  setImage(image) {
    // stop listening to the previous image content changes and
    // invalidate the slab projection cache
    this.unbindImage();
    this.#image = image;
    // invalidate the cache when the image data changes (for ex slices
    // added during a progressive load): the cache key only covers the
    // position and the slab parameters. Added before any layer listener
    // so that the cache is cleared before the layer redraws.
    for (const eventName of slabCacheImageEventNames) {
      image.addEventListener(eventName, this.#clearSlabCache);
    }

    // resync window presets
    const imagePresets = image.getMeta().windowPresets;
    if (typeof imagePresets !== 'undefined') {
      for (const key of Object.keys(imagePresets)) {
        this.#windowPresets[key] = imagePresets[key];
      }
    }

    // default to the image initial index
    if (typeof this.getCurrentPosition() === 'undefined') {
      this.setCurrentIndex(image.getInitialIndex(), true);
    }

    // reset alpha function
    if (this.isMask()) {
      // default helper
      this.#segmentViewHelper = new MaskSegmentViewHelper();
      // mask alpha func
      this.#alphaFunction = this.#maskAlphaFuntion;
    } else {
      // image alpha func
      this.#alphaFunction = this.#imageAlphaFunction;
      // listen to appendframe event to update the current position
      //   to add the extra dimension
      this.#image.addEventListener('appendframe', () => {
        // update current position if first appendFrame
        const index = this.getCurrentIndex();
        if (index.length() === 3) {
          // add dimension
          const values = index.getValues();
          values.push(0);
          this.setCurrentIndex(new Index(values), true);
        }
      });
    }
  }

  /**
   * Stop listening to the associated image content changes and clear
   * the slab projection cache. Call it when the view is no longer used
   * (for ex when its layer is removed): the image listeners otherwise
   * keep the view, and its slab cache, in memory as long as the image.
   */
  unbindImage() {
    if (typeof this.#image !== 'undefined') {
      for (const eventName of slabCacheImageEventNames) {
        this.#image.removeEventListener(
          eventName, this.#clearSlabCache);
      }
    }
    this.#slabCache = undefined;
  }

  /**
   * Check is the associated image is a mask.
   *
   * @returns {boolean} True if the associated image is a mask.
   */
  isMask() {
    return this.#image instanceof MaskImage;
  }

  /**
   * Set the mask segment view helper to handle
   *   hidden segments.
   *
   * @param {MaskSegmentViewHelper} helper The helper.
   */
  setMaskViewHelper(helper) {
    this.#segmentViewHelper = helper;

    this.dispatchEvent(new CustomEvent('alphafuncchange'));
  }

  /**
   * Get the segment highlight.
   *
   * @returns {{segmentNumber: number, opacity: number}|undefined}
   *   The highlighted segment number and its opacity factor.
   */
  getSegmentHighlight() {
    return this.#segmentHighlight;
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
   * @fires View#segmenthighlightchange
   */
  setSegmentHighlight(segmentNumber, opacity) {
    if (typeof segmentNumber === 'undefined') {
      this.#segmentHighlight = undefined;
    } else {
      if (typeof opacity === 'undefined') {
        opacity = 1;
      }
      this.#segmentHighlight = {
        segmentNumber,
        opacity: Math.min(Math.max(opacity, 0), 1)
      };
    }

    /**
     * Segment highlight change event. Not propagated to the app
     *   (not part of `viewEventNames`) since it can be fired at
     *   each frame of a highlight animation.
     *
     * @event View#segmenthighlightchange
     * @type {CustomEvent}
     */
    this.dispatchEvent(new CustomEvent('segmenthighlightchange'));
  }

  /**
   * Get the view orientation.
   *
   * @returns {Matrix33} The orientation matrix.
   */
  getOrientation() {
    return this.#orientation;
  }

  /**
   * Set the view orientation.
   *
   * @param {Matrix33} mat33 The orientation matrix.
   */
  setOrientation(mat33) {
    this.#orientation = mat33;
    // the projected slice depends on the orientation
    this.#slabCache = undefined;
  }

  /**
   * Get the fill opacity relative to the global opacity.
   *
   * @returns {number} The fill opacity (between 0 and 1).
   */
  getFillOpacity() {
    return this.#fillOpacity;
  }

  /**
   * Set the fill opacity relative to the global opacity.
   * This only has an effect on segmentation views, or any other alpha
   * function that makes use of it.
   *
   * @param {number} opacity The fill opacity (between 0 and 1).
   */
  setFillOpacity(opacity) {
    // Clamp to 0,1
    if (opacity > 1) {
      this.#fillOpacity = 1;
    } else if (opacity < 0) {
      this.#fillOpacity = 0;
    } else {
      this.#fillOpacity = opacity;
    }

    /**
     * Mask view change event.
     *
     * @event View#maskviewchange
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {Array} detail.value The changed value.
     */
    this.dispatchEvent(new CustomEvent('maskviewchange', {
      detail: {value: [this.#fillOpacity, this.#contourThickness]}
    }));
  }

  /**
   * Get the thickness of the contour in pixels.
   *
   * @returns {number} The contour thickness (0 <= integer <= MAX_CONTOUR_SIZE).
   */
  getContourThickness() {
    return this.#contourThickness;
  }

  /**
   * Set the thickness of the contour in pixels.
   * This only has an effect on segmentation views, or any other alpha
   * function that makes use of it.
   *
   * @param {number} thickness The contour thickness
   *  (0 <= integer <= MAX_CONTOUR_SIZE).
   */
  setContourThickness(thickness) {
    if (thickness < 0) {
      this.#contourThickness = 0;
    } else if (thickness > MAX_CONTOUR_SIZE) {
      this.#contourThickness = MAX_CONTOUR_SIZE;
    } else {
      this.#contourThickness = thickness;
    }

    // fire mask view change
    this.dispatchEvent(new CustomEvent('maskviewchange', {
      detail: {value: [this.#fillOpacity, this.#contourThickness]}
    }));
  }

  /**
   * Get the milliseconds per frame from frame rate.
   *
   * @param {number} recommendedDisplayFrameRate Recommended Display Frame Rate.
   * @returns {number} The milliseconds per frame.
   */
  getPlaybackMilliseconds(recommendedDisplayFrameRate) {
    if (!recommendedDisplayFrameRate) {
      // Default to 10 FPS if none is found in the meta
      recommendedDisplayFrameRate = 10;
    }
    // round milliseconds per frame to nearest whole number
    return Math.round(1000 / recommendedDisplayFrameRate);
  }

  /**
   * Get the alpha function.
   *
   * @returns {alphaFn} The function.
   */
  getAlphaFunction() {
    return this.#alphaFunction;
  }

  /**
   * Set alpha function.
   *
   * @param {alphaFn} func The function.
   * @fires View#alphafuncchange
   */
  setAlphaFunction(func) {
    this.#alphaFunction = func;
    /**
     * Alpha func change event.
     *
     * @event View#alphafuncchange
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     */
    this.dispatchEvent(new CustomEvent('alphafuncchange'));
  }

  /**
   * Check if the image data is float.
   *
   * @returns {boolean} True if the image buffer is a float array.
   */
  #isFloat() {
    const buffer = this.#image.getBuffer();
    return buffer instanceof Float32Array ||
      buffer instanceof Float64Array;
  }

  /**
   * Get the VOI LUT function name: the one from the image meta data
   * or, if not defined, LINEAR_EXACT for float data (LINEAR assumes
   * integer pixel values) and undefined otherwise (LINEAR).
   *
   * @returns {string|undefined} The VOI LUT function name.
   */
  #getVoiLutFunctionName() {
    let name = this.#image.getMeta().VOILUTFunction;
    if (typeof name === 'undefined' && this.#isFloat()) {
      name = VoiLutFunctionNames.linear_exact;
    }
    return name;
  }

  /**
   * Check if the image data can use pre-computed lookup tables:
   *   integer data with a limited number of bits stored.
   *
   * @returns {boolean} True if the image data can use lookup tables.
   */
  #canUseLut() {
    return !this.#isFloat() &&
      isLutBitsStored(this.#image.getMeta().BitsStored);
  }

  /**
   * Get the window LUT of the image.
   * Warning: can be undefined in no window/level was set.
   *
   * @returns {WindowLut} The window LUT of the image.
   * @fires View#wlchange
   */
  #getCurrentWindowLut() {
    // special case for 'perslice' presets
    if (typeof this.#currentPresetName !== 'undefined' &&
      typeof this.#windowPresets[this.#currentPresetName] !== 'undefined' &&
      typeof this.#windowPresets[this.#currentPresetName].perslice !==
      'undefined' &&
      this.#windowPresets[this.#currentPresetName].perslice === true &&
      // TODO: we currently can't handle per-slice wl on resampled images
      !this.#image.isResampled()) {
      // get the slice window level
      const currentIndex = this.getCurrentIndex();
      if (typeof currentIndex === 'undefined') {
        throw new Error('Cannot get window lut with no current index');
      }
      const offset = this.#image.getSecondaryOffset(currentIndex);
      const currentPreset = this.#windowPresets[this.#currentPresetName];
      const sliceWl = currentPreset.wl[offset];
      // set window level: will send a change event, mark it as silent as
      // this change is always triggered by a position change
      if (typeof sliceWl !== 'undefined') {
        this.setWindowLevel(sliceWl, this.#currentPresetName, true);
      }
    }

    // if no current, use first id
    if (typeof this.#currentWl === 'undefined') {
      this.setWindowLevelPresetById(0, true);
    }

    // get the window lut
    if (typeof this.#isConstantRSI === 'undefined' ||
      this.#image.isConstantRSI() !== this.#isConstantRSI ||
      this.#canUseLut() !== this.#isLutData) {
      this.#isConstantRSI = this.#image.isConstantRSI();
      this.#isLutData = this.#canUseLut();
      // set or update windowLut if isConstantRSI or isLutData has changed
      // (can be different at first slice and after having loaded
      //  the full volume...)
      let rsi;
      let isDiscrete;
      if (this.#isConstantRSI && this.#isLutData) {
        rsi = this.#image.getRescaleSlopeAndIntercept();
        isDiscrete = true;
      } else {
        // non constant RSI, float or large integer data:
        // no pre-computed lookup tables, the values are rescaled
        // by the iterator
        rsi = new RescaleSlopeAndIntercept(1, 0);
        isDiscrete = false;
      }
      // create the rescale lookup table
      const modalityLut = new ModalityLut(
        rsi,
        this.#image.getMeta().BitsStored);
      // create the window lookup table
      this.#windowLut = new WindowLut(
        modalityLut,
        !this.#isFloat() && this.#image.getMeta().PixelRepresentation === 1,
        isDiscrete);
    }

    // update VOI lut if not present or its window level
    // is different from the current one
    const voiLut = this.#windowLut.getVoiLut();
    let voiLutWl;
    if (typeof voiLut !== 'undefined') {
      voiLutWl = voiLut.getWindowLevel();
    }
    if (typeof voiLut === 'undefined' ||
      !equalWl(this.#currentWl, voiLutWl)) {
      // set lut window level
      const newVoiLut = new VoiLut(
        this.#currentWl,
        this.#getVoiLutFunctionName()
      );
      this.#windowLut.setVoiLut(newVoiLut);
    }

    // return
    return this.#windowLut;
  }

  /**
   * Get the window presets.
   *
   * @returns {Record<string, WindowPreset>} The window presets.
   */
  getWindowPresets() {
    return this.#windowPresets;
  }

  /**
   * Get the window presets names.
   *
   * @returns {string[]} The list of window presets names.
   */
  getWindowPresetsNames() {
    return Object.keys(this.#windowPresets);
  }

  /**
   * Set the window presets.
   *
   * @param {Record<string, WindowPreset>} presets The window presets.
   */
  setWindowPresets(presets) {
    this.#windowPresets = presets;
  }

  /**
   * Add window presets to the existing ones.
   *
   * @param {Record<string, WindowPreset>} presets The window presets.
   */
  addWindowPresets(presets) {
    const keys = Object.keys(presets);
    for (const key of keys) {
      if (typeof this.#windowPresets[key] !== 'undefined') {
        if (typeof this.#windowPresets[key].perslice !== 'undefined' &&
          this.#windowPresets[key].perslice === true) {
          throw new Error('Cannot add perslice preset');
        } else {
          // update existing
          this.#windowPresets[key] = presets[key];
        }
      } else {
        // add new
        this.#windowPresets[key] = presets[key];
        // fire event
        /**
         * Window/level add preset event.
         *
         * @event View#wlpresetadd
         * @type {CustomEvent}
         * @property {object} detail The event detail.
         * @property {string} detail.name The name of the preset.
         */
        this.dispatchEvent(new CustomEvent('wlpresetadd', {
          detail: {name: key}
        }));
      }
    }
  }

  /**
   * Get the current window level preset name.
   *
   * @returns {string|undefined} The preset name.
   */
  getCurrentWindowPresetName() {
    return this.#currentPresetName;
  }

  /**
   * Get the colour map of the image.
   *
   * @returns {string} The colour map name.
   */
  getColourMap() {
    return this.#colourMapName;
  }

  /**
   * Get the colour map object.
   *
   * @returns {ColourMap} The colour map.
   */
  #getColourMapLut() {
    return luts[this.#colourMapName];
  }

  /**
   * Set the colour map of the image.
   *
   * @param {string} name The colour map name.
   * @fires View#colourmapchange
   */
  setColourMap(name) {
    // check if we have it
    if (!luts[name]) {
      throw new Error(`Unknown colour map: '${name}'`);
    }

    this.#colourMapName = name;

    /**
     * Color change event.
     *
     * @event View#colourmapchange
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {Array} detail.value The changed value.
     */
    this.dispatchEvent(new CustomEvent('colourmapchange', {
      detail: {value: [name]}
    }));
  }

  /**
   * Get the current position.
   *
   * @returns {Point|undefined} The current position.
   */
  getCurrentPosition() {
    return this.#currentPosition;
  }

  /**
   * Get the current index.
   *
   * @returns {Index|undefined} The current index.
   */
  getCurrentIndex() {
    const position = this.getCurrentPosition();
    if (typeof position === 'undefined') {
      return;
    }
    const geometry = this.getImage().getGeometry();
    return geometry.worldToIndex(position);
  }

  /**
   * Get the SOP image UID of the current image.
   *
   * @returns {string} The UID.
   */
  getCurrentImageUid() {
    return this.#image.getImageUid(this.getCurrentIndex());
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
    return this.#image.getOriginForImageUid(uid, frameNumber);
  }

  /**
   * Check if the image includes an UID.
   *
   * @param {string} uid The UID.
   * @returns {boolean} True if present.
   */
  includesImageUid(uid) {
    return this.#image.includesImageUid(uid);
  }

  /**
   * Check if the current position (default) or
   * the provided position is in bounds.
   *
   * @param {Point} [position] Optional position.
   * @returns {boolean} True is the position is in bounds.
   */
  isPositionInBounds(position) {
    if (typeof position === 'undefined') {
      position = this.#currentPosition;
    }
    const geometry = this.#image.getGeometry();
    const index = geometry.worldToIndex(position);
    const dirs = [this.getScrollDimIndex()];
    if (index.length() === 4) {
      dirs.push(3);
    }
    return geometry.isIndexInBounds(index, dirs);
  }

  /**
   * Get the first origin or at a given position.
   *
   * @param {Point} [position] Optional position.
   * @returns {Point3D} The origin.
   */
  getOrigin(position) {
    const geometry = this.#image.getGeometry();
    let originIndex = 0;
    if (typeof position !== 'undefined') {
      const index = geometry.worldToIndex(position);
      // index is reoriented, 2 is scroll index
      originIndex = index.get(2);
    }
    return geometry.getOrigins()[originIndex];
  }

  /**
   * Set the current position via an index.
   *
   * @param {Index} index The new index.
   * @param {boolean} [silent] Flag to fire event or not.
   * @returns {boolean} False if not in bounds.
   * @fires View#positionchange
   */
  setCurrentIndex(index, silent) {
    const geometry = this.#image.getGeometry();
    const position = geometry.indexToWorld(index);
    return this.setCurrentPosition(position, silent);
  }

  /**
   * Set current position.
   *
   * @param {Point} inPosition The new position.
   * @param {boolean} [silent] Flag to fire event or not.
   * @returns {boolean} False if not in bounds.
   * @fires View#positionchange
   */
  setCurrentPosition(inPosition, silent) {
    // check input
    if (typeof silent === 'undefined') {
      silent = false;
    }

    const geometry = this.#image.getGeometry();
    const position = geometry.getSize().normalisePoint(
      inPosition, this.#currentPosition);
    const index = geometry.worldToIndex(position);

    // check if possible
    const dirs = [this.getScrollDimIndex()];
    if (index.length() === 4) {
      dirs.push(3);
    }
    if (!geometry.isIndexInBounds(index, dirs)) {
      this.#currentPosition = position;
      if (!silent) {
        // fire event with valid: false
        this.dispatchEvent(new CustomEvent('positionchange', {
          detail: {
            value: [index.getValues(), inPosition.getValues()],
            valid: false
          }
        }));
      }

      // do no send invalid positionchange event: avoid empty repaint
      return false;
    }

    // calculate diff dims before updating internal
    let diffDims = [];
    const currentIndex = this.getCurrentIndex();
    if (typeof currentIndex !== 'undefined') {
      if (currentIndex.canCompare(index)) {
        diffDims = currentIndex.compare(index);
      } else {
        const minLen = Math.min(currentIndex.length(), index.length());
        for (let i = 0; i < minLen; ++i) {
          if (currentIndex.get(i) !== index.get(i)) {
            diffDims.push(i);
          }
        }
        const maxLen = Math.max(currentIndex.length(), index.length());
        for (let j = minLen; j < maxLen; ++j) {
          diffDims.push(j);
        }
      }
    } else {
      for (let k = 0; k < index.length(); ++k) {
        diffDims.push(k);
      }
    }

    // assign
    this.#currentPosition = position;

    if (!silent) {
      /** @type {Array} */
      const posValue = [
        index.getValues(),
        inPosition.getValues(),
      ];

      // add value if possible (slab projected when projecting)
      if (this.#image.canQuantify()) {
        const pixValue = getProjectedValueAtIndex(
          this.#image,
          index,
          this.#slabProjectionMode,
          this.getSlabHalfExtent(),
          this.getScrollDimIndex()
        );
        posValue.push(pixValue);
      }

      /**
       * Position change event.
       *
       * @event View#positionchange
       * @type {CustomEvent}
       * @property {object} detail The event detail.
       * @property {Array} detail.value The changed value as
       *   [index, pixelValue].
       * @property {number[]} detail.diffDims An array of modified indices.
       */
      this.dispatchEvent(new CustomEvent('positionchange', {
        detail: {
          value: posValue,
          diffDims,
          data: {imageUid: this.#image.getImageUid(index)}
        }
      }));
    }

    // all good
    return true;
  }

  /**
   * Set the view window/level.
   *
   * @param {WindowLevel} wl The window and level.
   * @param {string} [name] Associated preset name, defaults to 'manual'.
   * Warning: uses the latest set rescale LUT or the default linear one.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   * @fires View#wlchange
   */
  setWindowLevel(wl, name, silent) {
    // check input
    if (typeof name === 'undefined') {
      name = 'manual';
    }
    if (name !== 'manual' &&
      typeof this.#windowPresets[name] === 'undefined') {
      throw new Error(`Unknown window level preset: '${name}'`);
    }
    if (typeof silent === 'undefined') {
      silent = false;
    }

    // bound window center and width
    const wlBound = validateWindowLevel(
      wl,
      this.#image.getRescaledDataRange(),
      this.#getVoiLutFunctionName()
    );

    // check if new wl
    const isNewWl = !equalWl(wlBound, this.#currentWl);
    // check if new name
    const isNewName = this.#currentPresetName !== name;

    // compare to previous if present
    if (isNewWl || isNewName) {
      // assign
      this.#currentWl = wlBound;
      this.#currentPresetName = name;

      // update manual
      if (name === 'manual') {
        if (typeof this.#windowPresets[name] !== 'undefined') {
          this.#windowPresets[name].wl[0] = wlBound;
        } else {
          // add if not present
          this.addWindowPresets({
            manual: new WindowPreset('manual', [wlBound])
          });
        }
      }

      /**
       * Window/level change event.
       *
       * @event View#wlchange
       * @type {CustomEvent}
       * @property {object} detail The event detail.
       * @property {Array} detail.value The changed value.
       * @property {number} detail.wc The new window center value.
       * @property {number} detail.ww The new window width value.
       * @property {boolean} detail.skipGenerate Flag to skip view generation.
       */
      this.dispatchEvent(new CustomEvent('wlchange', {
        detail: {
          value: [wlBound.center, wlBound.width, name],
          wc: wlBound.center,
          ww: wlBound.width,
          skipGenerate: silent
        }
      }));
    }
  }

  /**
   * Get the window/level.
   *
   * @returns {WindowLevel} The window and level.
   */
  getWindowLevel() {
    // same as #currentWl...
    const windowLut = this.#getCurrentWindowLut();
    return windowLut.getVoiLut().getWindowLevel();
  }

  /**
   * Set the window level to the preset with the input name.
   *
   * @param {string} name The name of the preset to activate.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   */
  setWindowLevelPreset(name, silent) {
    const preset = this.getWindowPresets()[name];
    if (typeof preset === 'undefined') {
      throw new Error(`Unknown window level preset: '${name}'`);
    }
    // special min/max: not cached since the data range can change
    // (for ex while loading)
    if (name === 'minmax') {
      preset.wl = [this.getWindowLevelMinMax()];
    }
    // default to first
    let wl = preset.wl[0];
    // check if 'perslice' case
    if (typeof preset.perslice !== 'undefined' &&
      preset.perslice === true &&
      // TODO: we currently can't handle per-slice wl on resampled images
      !this.#image.isResampled()) {
      const offset = this.#image.getSecondaryOffset(this.getCurrentIndex());
      wl = preset.wl[offset];
    }
    // set w/l
    if (typeof wl !== 'undefined') {
      this.setWindowLevel(wl, name, silent);
    }
  }

  /**
   * Set the window level to the preset with the input id.
   *
   * @param {number} id The id of the preset to activate.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   */
  setWindowLevelPresetById(id, silent) {
    const keys = Object.keys(this.getWindowPresets());
    this.setWindowLevelPreset(keys[id], silent);
  }

  /**
   * Get the image window/level that covers the full data range.
   * Warning: uses the latest set rescale LUT or the default linear one.
   *
   * @returns {WindowLevel} A min/max window level.
   */
  getWindowLevelMinMax() {
    const range = this.getImage().getRescaledDataRange();
    const width = range.max - range.min;
    const center = range.min + width / 2;
    return validateWindowLevel(
      new WindowLevel(center, width),
      range,
      this.#getVoiLutFunctionName()
    );
  }

  /**
   * Set the image window/level to cover the full data range.
   * Warning: uses the latest set rescale LUT or the default linear one.
   */
  setWindowLevelMinMax() {
    // calculate center and width
    const wl = this.getWindowLevelMinMax();
    // set window level
    this.setWindowLevel(wl, 'minmax');
  }

  /**
   * Check if this view's image can be slab projected (MIP, MinIP or
   * Mean). Only monochrome, non mask images are supported.
   *
   * @returns {boolean} True if supported.
   */
  canSlabProject() {
    return this.#image.isMonochrome() && !this.isMask();
  }

  /**
   * Get the slice spacing along this view's plane normal (ie the
   * scroll direction), derived from the image geometry (not the
   * SliceThickness tag).
   *
   * @returns {number} The spacing, in mm.
   */
  getSlabSpacing() {
    const geometry = this.#image.getGeometry();
    return geometry.getSpacing(this.getOrientation()).get(2);
  }

  /**
   * Get the maximum usable slab thickness, in mm: the full extent of
   * the volume along the plane normal. A larger thickness is used as
   * this maximum (see {@link View#getSlabHalfExtent}).
   *
   * @returns {number} The maximum thickness, in mm.
   */
  getMaxSlabThickness() {
    const size = this.#image.getGeometry().getSize();
    return size.get(this.getScrollDimIndex()) * this.getSlabSpacing();
  }

  /**
   * Get the current slab projection mode.
   *
   * @returns {SlabProjectionMode} The mode.
   */
  getSlabProjectionMode() {
    return this.#slabProjectionMode;
  }

  /**
   * Set the slab projection mode.
   *
   * @param {SlabProjectionMode} mode The mode: 'none', 'mip', 'minip'
   *   or 'mean'; undefined is 'none'.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   * @fires View#slabmodechange
   * @throws {Error} For an unknown mode.
   */
  setSlabProjectionMode(mode, silent) {
    if (typeof silent === 'undefined') {
      silent = false;
    }
    if (typeof mode === 'undefined') {
      mode = SlabProjectionModes.none;
    }
    // fail here rather than when generating the image data
    if (!isSlabProjectionMode(mode)) {
      throw new Error(`Unknown slab projection mode: ${mode}`);
    }
    if (mode === this.#slabProjectionMode) {
      return;
    }
    this.#slabProjectionMode = mode;
    this.#slabCache = undefined;

    /**
     * Slab mode change event.
     *
     * @event View#slabmodechange
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {Array} detail.value The changed value.
     * @property {boolean} detail.skipGenerate Flag to skip view generation.
     */
    this.dispatchEvent(new CustomEvent('slabmodechange', {
      detail: {
        value: [this.#slabProjectionMode],
        skipGenerate: silent
      }
    }));
    if (!silent) {
      this.#refreshPositionValue();
    }
  }

  /**
   * Get the wanted slab thickness, in mm.
   *
   * @returns {number} The thickness.
   */
  getSlabThickness() {
    return this.#slabThickness;
  }

  /**
   * Set the slab thickness, in mm, centred on the current slice. A
   * value smaller than the minimum thickness results in a plain, single
   * slice, a value larger than the maximum thickness is used as the
   * maximum (see {@link View#getActualSlabThickness}). The value is
   * stored as is, the limits are applied when it is used, since they
   * depend on the image geometry (that can change, for ex during a
   * progressive load).
   *
   * @param {number} thickness The thickness, in mm, undefined or a
   *   negative value is 0.
   * @param {boolean} [silent] Flag to launch events with skipGenerate.
   * @fires View#slabthicknesschange
   * @throws {RangeError} For a non finite (NaN or infinite) thickness.
   */
  setSlabThickness(thickness, silent) {
    if (typeof silent === 'undefined') {
      silent = false;
    }
    if (typeof thickness === 'number' && !Number.isFinite(thickness)) {
      throw new RangeError(`Invalid slab thickness: ${thickness}`);
    }
    const newThickness = Math.max(0, thickness ? thickness : 0);
    if (newThickness === this.#slabThickness) {
      return;
    }
    this.#slabThickness = newThickness;
    this.#slabCache = undefined;

    /**
     * Slab thickness change event.
     *
     * @event View#slabthicknesschange
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {Array} detail.value The changed value.
     * @property {boolean} detail.skipGenerate Flag to skip view generation.
     */
    this.dispatchEvent(new CustomEvent('slabthicknesschange', {
      detail: {
        value: [this.#slabThickness],
        skipGenerate: silent
      }
    }));
    if (!silent) {
      this.#refreshPositionValue();
    }
  }

  /**
   * Fire a positionchange event for the current position, to update
   * its pixel value after a slab change: the value is slab projected,
   * so it depends on the slab mode and thickness. The position does not
   * change, so the event has no modified dimension (`diffDims` is
   * empty) and does not trigger a repaint.
   *
   * @fires View#positionchange
   */
  #refreshPositionValue() {
    const position = this.#currentPosition;
    if (typeof position === 'undefined' || !this.#image.canQuantify()) {
      return;
    }
    const geometry = this.#image.getGeometry();
    if (!geometry.isIndexInBounds(geometry.worldToIndex(position))) {
      return;
    }
    this.setCurrentPosition(position);
  }

  /**
   * Get the slab half extent used for the current slab thickness and
   * mode: the distance, in (fractional) slices, from the current slice
   * to each slab edge (for ex 2.5 for a 5mm slab with a 1mm spacing).
   * A thickness smaller than the minimum one (`custom.minimumSlabThickness`,
   * one slice spacing by default) gives 0 (a plain slice), a thickness
   * larger than the maximum one (see {@link View#getMaxSlabThickness})
   * is used as the maximum.
   *
   * @returns {number} The half extent, 0 if not projecting.
   */
  getSlabHalfExtent() {
    if (!this.canSlabProject() ||
      this.#slabProjectionMode === SlabProjectionModes.none) {
      return 0;
    }
    const spacing = this.getSlabSpacing();
    if (this.#slabThickness < getMinimumSlabThickness(spacing)) {
      return 0;
    }
    const thickness = Math.min(
      this.#slabThickness, this.getMaxSlabThickness());
    return getSlabHalfExtent(thickness, spacing);
  }

  /**
   * Check if this view is currently showing a slab projection (as
   * opposed to a plain slice).
   *
   * @returns {boolean} True if projecting.
   */
  isSlabProjection() {
    return this.getSlabHalfExtent() > 0;
  }

  /**
   * Get the actual slab thickness, in mm, used for the current slab
   * thickness and mode: the input to {@link View#setSlabThickness} when
   * projecting (see {@link View#getSlabHalfExtent}).
   *
   * @returns {number} The actual thickness, in mm, the slice spacing
   *   if not projecting.
   */
  getActualSlabThickness() {
    return getActualSlabThickness(
      this.getSlabHalfExtent(), this.getSlabSpacing());
  }

  /**
   * Get the slice (or slab projection) iterator for the given index,
   * using and updating the slab cache if relevant.
   *
   * @param {Image} image The image to parse.
   * @param {Index} index The index to generate at.
   * @param {boolean} isRescaled Flag for rescaled values.
   * @returns {object} The iterator.
   */
  #getProjectedIterator(image, index, isRescaled) {
    const orientation = this.getOrientation();
    const halfExtent = this.getSlabHalfExtent();
    if (halfExtent === 0) {
      return getSliceIterator(image, index, isRescaled, orientation);
    }

    // the projection only depends on the index along the plane normal
    // and above 3D (volume): an in-plane position change keeps it
    // (the output order also depends on the in-plane, column, axis)
    const normalAxis = this.getScrollDimIndex();
    const colAxis = typeof orientation !== 'undefined'
      ? orientation.getColAbsMax(0).index : 0;
    const keyValues = index.getValues().map(function (element, i) {
      return (i === normalAxis || i > 2) ? element : 0;
    });
    const key = `${keyValues.join(',')}|${normalAxis}|${colAxis}|${
      halfExtent}|${this.#slabProjectionMode}|${isRescaled}`;
    if (typeof this.#slabCache !== 'undefined' &&
      this.#slabCache.key === key) {
      return arrayIterator(this.#slabCache.values);
    }

    const values = projectSlab(
      image, index, isRescaled, orientation,
      halfExtent, this.#slabProjectionMode);
    // not rescaled: the values go through the discrete window LUT, an
    // array indexed by integer stored values (see #getCurrentWindowLut).
    // A Mean projection, or an interpolated slab edge, gives fractional
    // values that would index nothing (undefined, rendered black): round them
    if (!isRescaled) {
      for (let i = 0; i < values.length; ++i) {
        values[i] = Math.round(values[i]);
      }
    }
    this.#slabCache = {key, values};
    return arrayIterator(values);
  }

  /**
   * Generate display image data to be given to a canvas.
   *
   * @param {ImageData} data The iamge data to fill in.
   * @param {Index} index Optional index at which to generate,
   *   otherwise generates at current index.
   */
  generateImageData(data, index) {
    // check index
    if (typeof index === 'undefined') {
      // use current index
      index = this.getCurrentIndex();
      if (typeof index === 'undefined') {
        throw new Error('Cannot generate image data with no current index');
      }
    }

    const image = this.getImage();
    const isRescaled = !image.isConstantRSI() || !this.#canUseLut();
    const iterator = this.#getProjectedIterator(image, index, isRescaled);

    const photoInterpretation = image.getPhotometricInterpretation();
    switch (photoInterpretation) {
      case 'MONOCHROME1':
      case 'MONOCHROME2':
        generateImageDataMonochrome(
          data,
          iterator,
          this.getAlphaFunction(),
          this.#getCurrentWindowLut(),
          this.#getColourMapLut()
        );
        break;

      case 'PALETTE COLOR':
        if (image instanceof MaskImage && image.getHasOverlap()) {
          generateImageDataPaletteColorBlend(
            data,
            iterator,
            image.getPaletteColourMap(),
            image.getSegmentCollection(),
            image.getGeometry().getSize().getDimSize(2),
            image.getGeometry().getSize(),
            this.getOrientation(),
            this.getContourThickness(),
            this.getFillOpacity(),
            this.#segmentViewHelper
          );
        } else {
          generateImageDataPaletteColor(
            data,
            iterator,
            this.getAlphaFunction(),
            image.getPaletteColourMap(),
            image.getMeta().BitsStored === 16
          );
        }
        break;

      case 'RGB':
        generateImageDataRgb(
          data,
          iterator,
          this.getAlphaFunction()
        );
        break;

      case 'YBR_FULL':
        generateImageDataYbrFull(
          data,
          iterator,
          this.getAlphaFunction()
        );
        break;

      default:
        throw new Error(
          `Unsupported photometric interpretation: ${photoInterpretation}`);
    }
  }

  /**
   * Get the scroll dimension index.
   *
   * @returns {number} The index.
   */
  getScrollDimIndex() {
    // default to z
    let index = 2;
    // use orientation if available
    const orientation = this.getOrientation();
    if (typeof orientation !== 'undefined') {
      index = orientation.getThirdColMajorDirection();
    }
    return index;
  }

  /**
   * Is this view in the same orientation as the image aquisition.
   *
   * @returns {boolean} True if in aquisition plane.
   */
  isAquisitionOrientation() {
    return isIdentityMat33(this.#orientation);
  }

} // class View
