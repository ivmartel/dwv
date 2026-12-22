import {mergeObjects} from '../utils/operator.js';
import {
  getFrameElements,
  getFramesElements
} from '../dicom/dicomFunctionalGroup.js';
import {MaskFactory} from '../image/maskFactory.js';
import {ImageFactory} from '../image/imageFactory.js';
import {AnnotationGroupFactory} from '../image/annotationGroupFactory.js';
import {RtStructFactory} from '../image/rtStructFactory.js';
import {imageEventNames} from '../image/image.js';
import {annotationGroupEventNames} from '../image/annotationGroup.js';
import {safeGet, safeGetAll} from '../dicom/dataElement.js';
import {
  getVolumeIdTagValue,
  getVolumeValues,
  guessVolumeIndices
} from '../dicom/dicomVolume.js';
import {
  getAllPixelDataTagKeys,
  hasAnyPixelDataElement
} from '../dicom/dicomTag.js';
import {
  getReferencedSeriesUID,
  getReferencedSeriesUIDFromRTStruct
} from '../dicom/dicomImage.js';

/**
 * @import {Image} from '../image/image.js';
 * @import {DataElement} from '../dicom/dataElement.js';
 * @import {AnnotationGroup} from '../image/annotationGroup.js';
 * @import {VolumeId} from '../image/types.js';
 */

/**
 * Related DICOM tag keys.
 */
const TagKeys = {
  ImageType: '00080008',
  Modality: '00080060',
  SOPInstanceUID: '00080018',
  SeriesInstanceUID: '0020000E'
};

/**
 * Get the key of the data a loaded item belongs to: items with the
 * same key are part of the same data.
 *
 * - non DICOM items (for ex a list of JPEG files): a single data,
 * - DICOM objects without pixel data (for ex SR, PR, RTSTRUCT, KO)
 *   and segmentations: one data per instance,
 * - images: one data per series, localizer images
 *   (ImageType LOCALIZER) in their own data.
 *
 * The frames of a multi-frame file share the same key, and the
 * volumes of a series are kept in the same data
 * (see guessVolumeIndices).
 *
 * @param {Record<string, DataElement>} meta The item meta data.
 * @returns {string} The data key.
 */
export function getDataGroupKey(meta) {
  const sopInstanceUid = safeGet(meta, TagKeys.SOPInstanceUID);
  if (typeof sopInstanceUid === 'undefined') {
    return 'default';
  }
  const modality = safeGet(meta, TagKeys.Modality);
  if (!hasAnyPixelDataElement(meta) || modality === 'SEG') {
    return `instance-${sopInstanceUid}`;
  }
  let key = `series-${safeGet(meta, TagKeys.SeriesInstanceUID) ?? ''}`;
  const imageType = safeGetAll(meta, TagKeys.ImageType);
  if (Array.isArray(imageType) && imageType.includes('LOCALIZER')) {
    key += '-localizer';
  }
  return key;
}

/**
 * Check if a loaded item needs other data of the same load to create
 * its content: a segmentation (SEG with pixel data) or an RT structure
 * set uses the geometry of the series it references, so it has to wait
 * for the end of the load.
 *
 * @param {Record<string, DataElement>} meta The item meta data.
 * @returns {boolean} True if the item needs its referenced data.
 */
function needsReferencedData(meta) {
  const modality = safeGet(meta, TagKeys.Modality);
  return (modality === 'SEG' && hasAnyPixelDataElement(meta)) ||
    modality === 'RTSTRUCT';
}

/**
 * Get the SeriesInstanceUID referenced by an annotation group, from
 * its CurrentRequestedProcedureEvidenceSequence or, for groups saved
 * by older dwv versions, from a root ReferencedSeriesSequence.
 *
 * @param {AnnotationGroup} annotationGroup The annotation group.
 * @returns {string|undefined} The SeriesInstanceUID.
 */
function getAnnotationGroupSeriesUID(annotationGroup) {
  const evidenceSeq = annotationGroup.getMetaValue(
    'CurrentRequestedProcedureEvidenceSequence');
  const evidenceUid = evidenceSeq?.value?.[0]?.ReferencedSeriesSequence
    ?.value?.[0]?.SeriesInstanceUID;
  if (typeof evidenceUid !== 'undefined') {
    return evidenceUid;
  }
  const refSeriesSeq =
    annotationGroup.getMetaValue('ReferencedSeriesSequence');
  return refSeriesSeq?.value?.[0]?.SeriesInstanceUID;
}

/**
 * List of data event names.
 *
 * @type {string[]}
 */
export const dataEventNames = [
  'dataadd',
  'dataremove',
  'dataimageset',
  'dataupdate'
];

/**
 * Merge meta datas.
 *
 * @param {Record<string, DataElement>} meta0 The first data to merge.
 * @param {Record<string, DataElement>} meta1 The second data to merge.
 * @param {Function} [secondIdGetter] Function `(meta) => number|undefined`
 * called on each raw (not yet merged) meta to get its second id, added
 * as a suffix to disambiguate metas that would otherwise share the
 * same base id.
 * @returns {Record<string, DataElement>} The merged data.
 */
function mergeMeta(meta0, meta1, secondIdGetter) {
  // update meta data
  let idKey;
  if (typeof meta1['00020010'] !== 'undefined') {
    // dicom case, use 'InstanceNumber'
    idKey = '00200013';
  } else {
    idKey = 'imageUid';
  }
  // merge
  return mergeObjects(
    meta0,
    meta1,
    idKey,
    'value',
    secondIdGetter
  );
}

/**
 * DICOM data: meta and possible image.
 */
export class DicomData {
  /**
   * DICOM meta data.
   *
   * @type {Record<string, DataElement>}
   */
  meta;

  /**
   * Image extracted from meta data.
   *
   * @type {Image|undefined}
   */
  image;
  /**
   * Annotation group extracted from meta data.
   *
   * @type {AnnotationGroup|undefined}
   */
  annotationGroup;

  /**
   * Image buffer used to build image.
   *
   * @type {any|undefined}
   */
  buffer;

  /**
   * Number of load items (files, urls, buffers...) associated
   * to the data.
   *
   * @type {number}
   */
  numberOfItems;

  /**
   * Frame number, set when the buffer only contains one frame
   * of a multi-frame data: frames are sent one by one and assembled
   * by the image (see Image.appendSlice).
   *
   * @type {number|undefined}
   */
  frameNumber;

  /**
   * List of data creation warning.
   *
   * @type {string[]}
   */
  warn = [];

  /**
   * Duplicate origin flag. If true, the image slice append
   * will be blocked. Use a DicomSliceDataList to create the
   * full image.
   *
   * @type {boolean}
   */
  #hasDuplicateOrigin = false;

  /**
   * @param {Record<string, DataElement>} meta The DICOM meta data.
   */
  constructor(meta) {
    this.meta = meta;
  }

  /**
   * Get the image complete flag (for image data).
   *
   * @returns {boolean|undefined} True if the image is complete.
   */
  getComplete() {
    let res;
    if (typeof this.image !== 'undefined') {
      res = this.image.getComplete();
    }
    return res;
  }

  /**
   * Set the image complete flag (for image data).
   *
   * @param {boolean} flag True if the image is complete.
   */
  setComplete(flag) {
    if (typeof this.image !== 'undefined') {
      this.image.setComplete(flag);
    }
  }

  /**
   * Get the duplicate origin flag.
   *
   * @returns {boolean} The flag.
   */
  hasDuplicateOrigin() {
    return this.#hasDuplicateOrigin;
  }

  /**
   * Append data and update meta data.
   *
   * @param {DicomData} data The data to append.
   */
  appendData(data) {
    // only process if no duplicate origins were found
    // if there was, then the image must be created when
    // the load finishes via a DicomSliceDataList.buildImage
    if (!this.#hasDuplicateOrigin) {
      // frames of an already appended file share its meta:
      // only merge the meta of new files
      let isNewFile = true;
      if (typeof data.frameNumber !== 'undefined' &&
        typeof this.image !== 'undefined') {
        const sopInstanceUid = safeGet(data.meta, TagKeys.SOPInstanceUID);
        isNewFile = !this.image.includesImageUid(sopInstanceUid);
      }

      // append image to current image
      if (typeof this.image !== 'undefined' &&
        typeof data.image !== 'undefined'
      ) {
        this.#appendImage(data.image);
      }

      if (isNewFile) {
        this.#mergeMeta(data.meta);
      }
    }
  }

  /**
   * Append an image to this image.
   *
   * @param {Image} image The image to append.
   */
  #appendImage(image) {
    const geom1 = image.getGeometry();

    // check if append is possible
    const geom0 = this.image.getGeometry();
    const canAppend = geom0.canAppendOrigin(
      geom1.getOrigin(), geom1.getInitialTime()?.id.value);

    // store result if not possible to stop future appends
    if (!canAppend.success) {
      this.#hasDuplicateOrigin = true;
    }

    // append if possible
    if (!this.#hasDuplicateOrigin) {
      this.image.appendSlice(image);
    }
  }

  /**
   * Merge meta data to this meta.
   *
   * @param {Record<string, DataElement>} meta The data to merge.
   */
  #mergeMeta(meta) {
    this.meta = mergeMeta(this.meta, meta, getVolumeIdTagValue);
  }
}

/**
 * DICOM slice data list.
 */
export class DicomSliceDataList {

  /**
   * @type {DicomData[]|undefined}
   */
  #list = [];

  /**
   * Add a clone of the input data to the local list. The pixel
   * data is not cloned: the image is already created and the meta
   * of frames includes the pixel data of the full file.
   *
   * @param {DicomData} data The data to clone and add.
   */
  addClone(data) {
    const pixelDataKeys = getAllPixelDataTagKeys();
    /** @type {Record<string, DataElement>} */
    const meta = {};
    for (const key of Object.keys(data.meta)) {
      if (!pixelDataKeys.includes(key)) {
        meta[key] = data.meta[key];
      }
    }
    const clone = new DicomData(structuredClone(meta));
    clone.image = data.image.clone();
    clone.frameNumber = data.frameNumber;
    this.add(clone);
  }

  /**
   * Add data to the local list.
   *
   * @param {DicomData} data The data to add.
   */
  add(data) {
    this.#list.push(data);
  }

  /**
   * Get the DICOM tags of each stored data. Frames share their file
   * meta: the frame tags are used so that per-frame getters return
   * the frame value.
   *
   * @returns {Array<Record<string, DataElement>>} The DICOM tags.
   */
  getElementsList() {
    return this.#list.map(data =>
      typeof data.frameNumber !== 'undefined'
        ? getFrameElements(data.meta, data.frameNumber)
        : data.meta);
  }

  /**
   * Build a data from the stored slice data. The items can be
   * single frame files or frames of multi-frame files.
   *
   * @returns {{image, meta}} The result data.
   */
  buildData() {
    const originList = this.#getOriginList();

    // get and check the number of slices per volumes
    const numberOfSlicesPerVolumes =
      this.#getNumberOfSlicesPerVolumes(originList);
    if (typeof numberOfSlicesPerVolumes === 'undefined') {
      throw new Error('Non constant number of slices per volumes');
    }
    if (numberOfSlicesPerVolumes === 0) {
      throw new Error('Duplicate origins but no volumes');
    }
    if (numberOfSlicesPerVolumes === 1) {
      throw new Error('Duplicate origins but just one slice per volume');
    }

    // guess the volume id tag and get indices per volumes
    const {volsIndices, volumeIds, volumeIndexGetter} =
      this.#guessVolumesIndices(originList);

    if (typeof volsIndices === 'undefined') {
      throw new Error('Cannot create image for multi-volume');
    }

    // reset times and append slice
    let image;
    let meta;
    for (let i = 0; i < volsIndices.length; ++i) {
      const indices = volsIndices[i];
      // meta
      // intentionally limited to first items,
      // merged object is too big and slow when it contains
      // all the info
      // frames share their file meta: use the frame tags so that
      // the volume index getter returns the frame value
      const firstData = this.#list[indices[0]];
      const sliceMeta = typeof firstData.frameNumber !== 'undefined'
        ? getFrameElements(firstData.meta, firstData.frameNumber)
        : firstData.meta;
      if (typeof meta === 'undefined') {
        meta = sliceMeta;
      } else {
        meta = mergeMeta(meta, sliceMeta, volumeIndexGetter);
      }
      // image
      for (const index of indices) {
        const sliceImage = this.#list[index].image;
        sliceImage.getGeometry().setInitialTime(volumeIds[i]);
        if (typeof image === 'undefined') {
          image = sliceImage;
        } else {
          image.appendSlice(sliceImage);
        }
      }
    }
    return {image, meta};
  }

  /**
   * Guess the volume id getter and derive the indices per volume
   * from it (see dicomVolume guessVolumeIndices).
   *
   * @param {object[]} originList The list of origins and their
   *   occurences, as returned by #getOriginList.
   * @returns {{volsIndices: number[][]|undefined,
   *   volumeIds: VolumeId[]|undefined,
   *   volumeIndexGetter: Function|undefined}} The indices per volume,
   *   the id of each volume and the volume id getter that
   *   produced them, all undefined if no candidate worked.
   */
  #guessVolumesIndices(originList) {
    // slice index of each data
    const sliceIndices = [];
    for (let i = 0; i < originList.length; ++i) {
      for (const index of originList[i].indices) {
        sliceIndices[index] = i;
      }
    }
    const elementsList = this.getElementsList();
    const guess = guessVolumeIndices(
      elementsList, sliceIndices, originList.length);
    if (typeof guess === 'undefined') {
      return {
        volsIndices: undefined,
        volumeIds: undefined,
        volumeIndexGetter: undefined
      };
    }

    // data indices per volume, in origin list order
    const volsIndices = [];
    const volumeIds = [];
    for (const item of originList) {
      for (const index of item.indices) {
        const volIndex = guess.volumeIndices[index];
        if (typeof volsIndices[volIndex] === 'undefined') {
          volsIndices[volIndex] = [];
          volumeIds[volIndex] = guess.volumeIds[index];
        }
        volsIndices[volIndex].push(index);
      }
    }
    return {
      volsIndices,
      volumeIds,
      volumeIndexGetter: guess.getter
    };
  }

  /**
   * Get the number of slices per volumes of a data.
   *
   * @param {object[]} originList The list of origins and their
   *   occurences, as returned by #getOriginList.
   * @returns {number|undefined} The number of slices per volumes or
   *   undefined if non constant between volumes.
   */
  #getNumberOfSlicesPerVolumes(originList) {
    if (originList.length === 0) {
      return 0;
    }
    const count = originList[0].count;
    // check if constant count
    for (const item of originList) {
      if (item.count !== count) {
        // non constant number of origins
        return;
      }
    }
    return count;
  }

  /**
   * Get the list of origins and their occurences in a list
   *   of {pos, indices, count}.
   *
   * @returns {object[]} A list of origins and
   *   their number of occurences.
   */
  #getOriginList() {
    // origins by key: Point3D.equals is an exact comparison so
    // equal origins have the same string, the map keeps the
    // insertion order
    const originMap = new Map();
    for (let i = 0; i < this.#list.length; ++i) {
      const relData = this.#list[i];
      const origin = relData.image.getGeometry().getOrigin();
      const key = origin.toString();
      let item = originMap.get(key);
      if (typeof item === 'undefined') {
        item = {
          pos: origin,
          indices: [],
          count: 0
        };
        originMap.set(key, item);
      }
      ++item.count;
      item.indices.push(i);
    }

    return [...originMap.values()];
  }
}

/**
 * DicomData controller.
 */
export class DataController extends EventTarget {

  /**
   * List of DICOM data.
   *
   * @type {Record<string, DicomData>}
   */
  #dataList = {};

  /**
   * Temporary slice list for data with duplicate origin
   * that needs to be created once the load is finished.
   *
   * @type {Record<string, DicomSliceDataList>}
   */
  #tmpSliceList = {};

  /**
   * List of stashed DICOM data.
   *
   * @type {Record<string, DicomData>}
   */
  #dataListStashed = {};

  /**
   * Distinct data loaded counter.
   *
   * @type {number}
   */
  #dataIdCounter = -1;

  /**
   * Data of the current loads, indexed by load id: the data id of
   * each data key (see getDataGroupKey), the data ids in creation
   * order, the ids of the removed data and the items waiting for
   * their referenced data.
   *
   * @type {Record<string, {keys: Record<string, string>,
   *   dataIds: string[], removedDataIds: string[],
   *   pendingItems: DicomData[]}>}
   */
  #loads = {};

  /**
   * Get the next data id.
   *
   * @returns {string} The data id.
   */
  getNextDataId() {
    ++this.#dataIdCounter;
    return this.#dataIdCounter.toString();
  }

  /**
   * Get the list of ids in the data storage.
   *
   * @returns {string[]} The list of data ids.
   */
  getDataIds() {
    return Object.keys(this.#dataList);
  }

  /**
   * Reset the class: empty the data storage.
   */
  reset() {
    this.#dataList = {};
    this.#tmpSliceList = {};
    this.#dataListStashed = {};
    this.#loads = {};
  }

  /**
   * Add a loaded item: the item is added to the data of the load
   * with the same key (see getDataGroupKey), or to a new data.
   * Items that need their referenced data (SEG, RTSTRUCT) are kept
   * until {@link DataController#getPendingLoadItems} is called, at
   * the end of the load.
   *
   * @param {string} loadId The load id.
   * @param {DicomData} data The loaded item.
   * @param {boolean} [canWait] False to add an item that needs its
   *   referenced data now, defaults to true.
   * @returns {{dataId: string, isNew: boolean}|undefined} The data id
   *   and true if it was created for this item, undefined if the item
   *   is kept for later or if its data was removed from the load
   *   (see {@link DataController#removeLoadData}).
   */
  addLoadItem(loadId, data, canWait = true) {
    if (typeof this.#loads[loadId] === 'undefined') {
      this.#loads[loadId] = {
        keys: {},
        dataIds: [],
        removedDataIds: [],
        pendingItems: []
      };
    }
    const load = this.#loads[loadId];
    if (canWait && needsReferencedData(data.meta)) {
      load.pendingItems.push(data);
      return undefined;
    }
    const key = getDataGroupKey(data.meta);
    let dataId = load.keys[key];
    if (load.removedDataIds.includes(dataId)) {
      // the data of this key was removed: ignore its items
      return undefined;
    }
    const isNew = typeof dataId === 'undefined';
    if (isNew) {
      dataId = this.getNextDataId();
      load.keys[key] = dataId;
      try {
        this.add(dataId, data);
      } catch (error) {
        // do not keep a data without content, and ignore
        // the next items of its key
        delete this.#dataList[dataId];
        delete this.#tmpSliceList[dataId];
        load.removedDataIds.push(dataId);
        throw error;
      }
      load.dataIds.push(dataId);
    } else {
      this.update(dataId, data);
    }
    return {dataId, isNew};
  }

  /**
   * Get the items of a load that were kept until the end of the load,
   * see {@link DataController#addLoadItem}. The list is emptied.
   *
   * @param {string} loadId The load id.
   * @returns {DicomData[]} The kept items.
   */
  getPendingLoadItems(loadId) {
    const load = this.#loads[loadId];
    if (typeof load === 'undefined') {
      return [];
    }
    const items = load.pendingItems;
    load.pendingItems = [];
    return items;
  }

  /**
   * Get the ids of the data created by a load, in creation order.
   *
   * @param {string} loadId The load id.
   * @returns {string[]} The data ids.
   */
  getLoadDataIds(loadId) {
    return this.#loads[loadId]?.dataIds.slice() ?? [];
  }

  /**
   * Get the id of the data of a load that an item belongs to.
   *
   * @param {string} loadId The load id.
   * @param {DicomData} data The loaded item.
   * @returns {string|undefined} The data id, also given for a data
   *   that was removed, undefined if the load has no data for
   *   this item.
   */
  getLoadItemDataId(loadId, data) {
    const key = getDataGroupKey(data.meta);
    return this.#loads[loadId]?.keys[key];
  }

  /**
   * Remove a data created by a load: the next items of the load
   * that belong to it are ignored, the other data of the load
   * are kept.
   *
   * @param {string} loadId The load id.
   * @param {string} dataId The data id.
   */
  removeLoadData(loadId, dataId) {
    const load = this.#loads[loadId];
    if (typeof load !== 'undefined') {
      load.removedDataIds.push(dataId);
      load.dataIds = load.dataIds.filter((id) => id !== dataId);
    }
    this.remove(dataId);
  }

  /**
   * End a load: forget its data keys, so that a new load creates
   * new data.
   *
   * @param {string} loadId The load id.
   */
  endLoad(loadId) {
    delete this.#loads[loadId];
  }

  /**
   * Get a data at a given index.
   *
   * @param {string} dataId The data id.
   * @returns {DicomData|undefined} The DICOM data.
   */
  get(dataId) {
    return this.#dataList[dataId];
  }

  /**
   * Get the list of dataIds that contain the input UIDs.
   *
   * @param {string[]} uids A list of UIDs.
   * @returns {string[]} The list of dataIds that contain the UIDs.
   */
  getDataIdsFromSopUids(uids) {
    const res = [];
    // check input
    if (typeof uids === 'undefined' ||
      uids.length === 0) {
      return res;
    }
    const keys = Object.keys(this.#dataList);
    for (const key of keys) {
      if (typeof this.#dataList[key].image !== 'undefined' &&
        this.#dataList[key].image.containsImageUids(uids)) {
        res.push(key);
      }
    }
    return res;
  }

  /**
   * Get the first data id with the given SeriesInstanceUID.
   *
   * @param {string} uid The SeriesInstanceUID.
   * @returns {string} The data id.
   */
  getDataIdFromSeriesUid(uid) {
    let res;
    const keys = Object.keys(this.#dataList);
    for (const key of keys) {
      const image = this.#dataList[key].image;
      if (typeof image !== 'undefined') {
        const imageSeriesUID = image.getMeta().SeriesInstanceUID;
        if (uid === imageSeriesUID) {
          res = key;
          break;
        }
      }
    }
    return res;
  }

  /**
   * Get the id of the data that a derived data refers to: the image
   * series of a segmentation (SEG), of an RT structure set (RTSTRUCT)
   * or of the annotations of a structured report (SR).
   *
   * @param {string} dataId The data id.
   * @returns {string|undefined} The referenced data id, undefined if
   *   the data does not refer to another data or if that data is not
   *   loaded.
   */
  getReferencedDataId(dataId) {
    const data = this.#dataList[dataId];
    if (typeof data === 'undefined') {
      return undefined;
    }

    let seriesUid;
    let sopUids = [];
    if (typeof data.annotationGroup !== 'undefined') {
      seriesUid = getAnnotationGroupSeriesUID(data.annotationGroup);
      sopUids = data.annotationGroup.getList().map(
        (annotation) => annotation.referencedSopInstanceUID
      ).filter((uid) => typeof uid !== 'undefined');
    } else if (typeof data.meta !== 'undefined') {
      const modality = safeGet(data.meta, TagKeys.Modality);
      if (modality === 'SEG') {
        seriesUid = getReferencedSeriesUID(data.meta);
      } else if (modality === 'RTSTRUCT') {
        seriesUid = getReferencedSeriesUIDFromRTStruct(data.meta);
      }
    }

    let res;
    if (typeof seriesUid !== 'undefined') {
      res = this.getDataIdFromSeriesUid(seriesUid);
    }
    // annotations with no series reference: use their images
    if (typeof res === 'undefined' && sopUids.length !== 0) {
      res = this.getDataIdsFromSopUids(sopUids).find(
        (id) => id !== dataId);
    }
    // a data does not refer to itself
    if (res === dataId) {
      res = undefined;
    }
    return res;
  }

  /**
   * Set the image at a given index.
   *
   * @param {string} dataId The data id.
   * @param {Image} image The image to set.
   */
  setImage(dataId, image) {
    this.#dataList[dataId].image = image;

    // propagate image events
    for (const eventName of imageEventNames) {
      image.addEventListener(eventName, this.#getFireEvent(dataId));
    }

    /**
     * Data image set event.
     *
     * @event DataController#dataimageset
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {Array} detail.value The event value,
     *   first element is the image.
     * @property {string} detail.dataid The data id.
     */
    this.dispatchEvent(new CustomEvent('dataimageset', {
      detail: {value: [image], dataid: dataId}
    }));
  }

  /**
   * Interpret dicom data and create its 'content': image in
   * most cases, annotationGroup for dicom SR.
   *
   * @param {DicomData} data The dicom data.
   */
  #setDataContent(data) {
    const modality = safeGet(data.meta, TagKeys.Modality);

    let factory;
    if (hasAnyPixelDataElement(data.meta)) {
      if (modality === 'SEG') {
        // DICOM seg case
        // find the referenced data to allow for geometry creation
        const referencedSeriesUID = getReferencedSeriesUID(data.meta);
        if (typeof referencedSeriesUID === 'undefined') {
          throw new Error('Cannot create mask image: ' +
            'the DICOM seg does not have a referenced series UID');
        }
        // get the reference data id
        const refDataId = this.getDataIdFromSeriesUid(referencedSeriesUID);
        if (typeof refDataId === 'undefined') {
          throw new Error('Cannot create mask image: ' +
            'the DICOM seg referenced series is not loaded');
        }
        // create image
        factory = new MaskFactory();
        if (typeof factory.checkElements(data.meta) === 'undefined') {
          data.image = factory.create(
            data.meta,
            /** @type {Uint8Array} */
            data.buffer,
            this.#dataList[refDataId].image
          );
        }
      } else {
        // image case
        factory = new ImageFactory();
        // throws on error; a returned warning (for ex a PET
        // without SUV) does not prevent the image creation
        factory.checkElements(data.meta);
        data.image = factory.create(
          data.meta,
          data.buffer,
          data.numberOfItems,
          data.frameNumber
        );
      }
    } else if (modality === 'SR') {
      // annotation case
      factory = new AnnotationGroupFactory();
      if (typeof factory.checkElements(data.meta) === 'undefined') {
        data.annotationGroup = factory.create(data.meta);
      }
    } else if (modality === 'RTSTRUCT') {
      // RT structure set: rasterize contours into a mask image
      const referencedSeriesUID =
        getReferencedSeriesUIDFromRTStruct(data.meta);
      const refDataId = this.getDataIdFromSeriesUid(referencedSeriesUID);
      if (typeof refDataId === 'undefined') {
        throw new Error(
          'Cannot create RT struct: referenced series is not loaded');
      }
      factory = new RtStructFactory();
      if (typeof factory.checkElements(data.meta) === 'undefined') {
        data.image = factory.create(
          data.meta, this.#dataList[refDataId].image);
      }
    }

    // add warnings if present
    if (typeof factory !== 'undefined' &&
      typeof factory.getWarning() !== 'undefined') {
      data.warn.push(factory.getWarning());
    }
  }

  /**
   * Add a new data.
   *
   * @param {string} dataId The data id.
   * @param {DicomData} data The data.
   * @returns {boolean} False if the data cannot be added.
   */
  add(dataId, data) {
    if (typeof dataId === 'undefined' ||
      typeof this.#dataList[dataId] !== 'undefined') {
      return false;
    }
    // store the new image
    this.#dataList[dataId] = data;

    // create the data content if not present
    if (typeof data.image === 'undefined' &&
      typeof data.annotationGroup === 'undefined') {
      // create content
      this.#setDataContent(data);
      // store image data (slice or frame) for possible processing
      // at complete time (see markDataAsComplete); the load
      // can contain other data, for ex an SR
      if (typeof data.image !== 'undefined' &&
        typeof data.numberOfItems !== 'undefined' &&
        data.numberOfItems > 1) {
        this.#tmpSliceList[dataId] = new DicomSliceDataList();
        // add first data as clone since this data
        // is the base for future appends with no
        // duplicate origin
        this.#tmpSliceList[dataId].addClone(data);
      }
    }

    // propagate image events
    if (typeof data.image !== 'undefined') {
      for (const eventName of imageEventNames) {
        data.image.addEventListener(eventName, this.#getFireEvent(dataId));
      }
    }
    // propagate annotation group events
    if (typeof data.annotationGroup !== 'undefined') {
      for (const eventName of annotationGroupEventNames) {
        data.annotationGroup.addEventListener(
          eventName, this.#getFireEvent(dataId));
      }
    }

    /**
     * Data add event.
     *
     * @event DataController#dataadd
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {string} detail.dataid The data id.
     */
    this.dispatchEvent(new CustomEvent('dataadd', {
      detail: {dataid: dataId}
    }));

    return true;
  }

  /**
   * Remove a data from the list.
   *
   * @param {string} dataId The data id.
   */
  remove(dataId) {
    if (typeof this.#dataList[dataId] !== 'undefined') {
      // stop propagating image events
      const image = this.#dataList[dataId].image;
      if (typeof image !== 'undefined') {
        for (const eventName of imageEventNames) {
          image.removeEventListener(eventName, this.#getFireEvent(dataId));
        }
      }
      // stop propagating annotation group events
      const annotationGroup = this.#dataList[dataId].annotationGroup;
      if (typeof annotationGroup !== 'undefined') {
        for (const eventName of annotationGroupEventNames) {
          annotationGroup.removeEventListener(
            eventName, this.#getFireEvent(dataId));
        }
      }
      // remove data from list
      delete this.#dataList[dataId];
      delete this.#tmpSliceList[dataId];
      /**
       * Data remove event.
       *
       * @event DataController#dataremove
       * @type {CustomEvent}
       * @property {object} detail The event detail.
       * @property {string} detail.dataid The data id.
       */
      this.dispatchEvent(new CustomEvent('dataremove', {
        detail: {dataid: dataId}
      }));
    }
  }

  /**
   * Stash a data from the list.
   *
   * @param {string} dataId The data id.
   */
  stash(dataId) {
    if (typeof this.#dataList[dataId] !== 'undefined') {
      this.#dataListStashed[dataId] = this.#dataList[dataId];
      this.remove(dataId);
    }
  }

  /**
   * Unstash a data from the list.
   *
   * @param {string} dataId The data id.
   */
  unstash(dataId) {
    if (typeof this.#dataListStashed[dataId] !== 'undefined') {
      this.add(dataId, this.#dataListStashed[dataId]);
      delete this.#dataListStashed[dataId];
    }
  }

  /**
   * Get the list of ids in the stashed data storage.
   *
   * @returns {string[]} The list of data ids.
   */
  getStashedDataIds() {
    return Object.keys(this.#dataListStashed);
  }

  /**
   * Get a stashed data at a given index.
   *
   * @param {string} dataId The data id.
   * @returns {DicomData|undefined} The DICOM data.
   */
  getStashed(dataId) {
    return this.#dataListStashed[dataId];
  }

  /**
   * Update the current data.
   *
   * @param {string} dataId The data id.
   * @param {DicomData} data The data.
   */
  update(dataId, data) {
    if (typeof this.#dataList[dataId] === 'undefined') {
      throw new Error(`Cannot find data to update: ${dataId}`);
    }
    const dataToUpdate = this.#dataList[dataId];

    // create the data content
    this.#setDataContent(data);

    // store data for possible processing at complete time
    // (see markDataAsComplete)
    if (typeof this.#tmpSliceList[dataId] !== 'undefined') {
      this.#tmpSliceList[dataId].add(data);
    }

    // append data if no duplicate origin
    // (if has duplicates, data will be created in markDataAsComplete)
    if (!dataToUpdate.hasDuplicateOrigin()) {
      dataToUpdate.appendData(data);
    }

    /**
     * Data update event.
     *
     * @event DataController#dataupdate
     * @type {CustomEvent}
     * @property {object} detail The event detail.
     * @property {string} detail.dataid The data id.
     */
    this.dispatchEvent(new CustomEvent('dataupdate', {
      detail: {dataid: dataId}
    }));
  }

  /**
   * Mark a data a complete (fully loaded).
   *
   * @param {string} dataId The data id.
   * @returns {{imageHasChanged}} An object with an imageHasChanged property.
   */
  markDataAsComplete(dataId) {
    const data = this.#dataList[dataId];
    if (typeof data === 'undefined') {
      throw new Error(`Cannot find data to mark as complete: ${dataId}`);
    }

    const res = {imageHasChanged: false};

    // data with duplicate origin case: build image
    // from final slice list
    if (typeof this.#tmpSliceList[dataId] !== 'undefined' &&
      data.hasDuplicateOrigin()
    ) {
      const finalData = this.#tmpSliceList[dataId].buildData();
      // set image: sends dataimageset event
      this.setImage(dataId, finalData.image);
      // set meta
      data.meta = finalData.meta;
      // mark image as changed
      res.imageHasChanged = true;
    } else if (typeof data.image !== 'undefined') {
      // volumes created while loading (pre-load volume id): check
      // they share the same origins, as the post-load path does
      const check = data.image.getGeometry().checkTimeOrigins();
      if (!check.success) {
        throw new Error(`Inconsistent volumes: ${check.message}`);
      }
    }

    // volume associated values need all data
    this.#setVolumeValues(dataId);
    // release the slice list (also when not used)
    delete this.#tmpSliceList[dataId];

    // mark image as complete
    data.setComplete(true);

    return res;
  }

  /**
   * Set the associated values of the volume ids of a data image (see
   * dicomVolume getVolumeValues), from the DICOM tags of its loaded
   * items: the stored slice data if any, else the frames of the data.
   *
   * @param {string} dataId The data id.
   */
  #setVolumeValues(dataId) {
    const data = this.#dataList[dataId];
    const geometry = data.image?.getGeometry();
    const volumeIds = geometry?.getVolumeIds();
    if (typeof volumeIds === 'undefined' || volumeIds.length < 2) {
      return;
    }
    const elementsList = this.#tmpSliceList[dataId]?.getElementsList() ??
      getFramesElements(data.meta);
    const values = getVolumeValues(volumeIds, elementsList);
    if (typeof values !== 'undefined') {
      geometry.setVolumeValues(values);
    }
  }

  /**
   * Get a fireEvent function that adds the input data id
   * to the event value.
   *
   * @param {string} dataId The data id.
   * @returns {EventListener} A fireEvent function.
   */
  #getFireEvent(dataId) {
    return ((/** @type {CustomEvent} */ event) => {
      const detail = Object.assign({}, event.detail, {dataid: dataId});
      this.dispatchEvent(new CustomEvent(event.type, {detail}));
    });
  }

} // DataController class
