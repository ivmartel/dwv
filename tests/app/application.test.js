// @vitest-environment jsdom
import {describe, test, assert, vi, afterEach} from 'vitest';
import {App} from '../../src/app/application.js';
import {ImageFactory} from '../../src/image/imageFactory.js';
import {Annotation} from '../../src/image/annotation.js';
import * as loggerModule from '../../src/utils/logger.js';
import {ViewLayer} from '../../src/gui/viewLayer.js';
import {
  dataStructures,
  singleSliceStructure,
  getStructureBuffers,
  getStructureRtssConfig,
  getStructureSegConfig,
  rtssReferenceStructures,
  segReferenceStructures
} from '../../dev/dicom/dataStructures.js';

import syntheticImgData from '/tests/data/synthetic-img.json';
import syntheticKosData from '/tests/data/synthetic-kos.json';
import syntheticSegData from '/tests/data/synthetic-seg.json';
import syntheticRtssData from '/tests/data/synthetic-rtss.json';

/**
 * @file Tests for the 'app/application.js' file.
 */

describe('app', () => {

  afterEach(() => {
    vi.restoreAllMocks();
  });

  /**
   * Tests for {@link App} load with a data creation error.
   */
  test('App load ignores the items of a data with an error', () => {
    // image creation fails, as for an unsupported geometry
    vi.spyOn(ImageFactory.prototype, 'create').mockImplementation(() => {
      throw new Error('Unsupported geometry');
    });

    const app = new App();
    app.init({});

    const events = [];
    for (const type of ['loaditem', 'error', 'abort', 'load', 'loadend']) {
      app.addEventListener(type, (event) => {
        events.push(event);
      });
    }

    // uncompressed multi-frame: frames are sent synchronously
    const buffer = getStructureBuffers(
      syntheticImgData[0],
      '1.2.840.10008.1.2.1',
      dataStructures.multiframe
    )[0];
    app.loadImageObject([{data: buffer, filename: 'mf.dcm'}]);

    // the next frames are ignored
    assert.deepEqual(
      events.map((event) => event.type), ['error', 'load', 'loadend'],
      'one error, then load and loadend');
    assert.equal(events[0].detail.dataid, '0', 'error dataid');
    assert.deepEqual(
      app.getDataController().getDataIds(), [], 'no data left');
  });

  /**
   * Get a synthetic data config with some tags changed.
   *
   * @param {object[]} list The synthetic data list.
   * @param {string} name The config name.
   * @param {object} [tags] The tags to change.
   * @returns {object} The config.
   */
  function getConfig(list, name, tags = {}) {
    const config = structuredClone(list.find((item) => item.name === name));
    Object.assign(config.tags, tags);
    return config;
  }

  /**
   * Get the memory load input of a list of configs.
   *
   * @param {Array} items The list of [config, structure].
   * @returns {Array} The loadImageObject input.
   */
  function getLoadInput(items) {
    const res = [];
    for (const [config, structure] of items) {
      const buffers = getStructureBuffers(
        config, '1.2.840.10008.1.2.1', structure);
      for (const buffer of buffers) {
        res.push({data: buffer, filename: `${config.name}-${res.length}.dcm`});
      }
    }
    return res;
  }

  /**
   * Record the load events of an app.
   *
   * @param {App} app The app.
   * @returns {CustomEvent[]} The recorded events.
   */
  function recordLoadEvents(app) {
    const events = [];
    const types = [
      'loadstart',
      'loaddata',
      'loaditem',
      'load',
      'loadend',
      'error',
      'abort'
    ];
    for (const type of types) {
      app.addEventListener(type, (event) => {
        events.push(event);
      });
    }
    return events;
  }

  /**
   * Load a list of buffers and wait for the load end.
   *
   * @param {App} app The app.
   * @param {Array} input The loadImageObject input.
   * @returns {Promise<string>} The load id.
   */
  function loadAndWait(app, input) {
    return new Promise((resolve) => {
      // small loads can end before loadImageObject returns
      app.addEventListener('loadend', (event) => {
        resolve(event.detail.loadid);
      }, {once: true});
      app.loadImageObject(input);
    });
  }

  /**
   * Tests for {@link App} load of several data in one call.
   */
  test('App load creates one data per series and object', async () => {
    const app = new App();
    app.init({});
    const events = recordLoadEvents(app);

    const series = getConfig(syntheticImgData, 'test-img-00');
    const otherSeries = getConfig(syntheticImgData, 'test-img-01');
    const localizer = getConfig(syntheticImgData, 'test-img-00', {
      SOPInstanceUID: '1.2.3.4.1',
      MediaStorageSOPInstanceUID: '1.2.3.4.1',
      ImageType: ['ORIGINAL', 'PRIMARY', 'LOCALIZER']
    });
    const kos = getConfig(syntheticKosData, 'test-kos-00');

    const input = getLoadInput([
      [series, dataStructures.multipleSingleSlice],
      [kos, singleSliceStructure],
      [localizer, singleSliceStructure],
      [otherSeries, singleSliceStructure]
    ]);
    const loadId = await loadAndWait(app, input);

    assert.equal(loadId, '0', 'load id');
    const types = events.map((event) => event.type);
    assert.equal(types[0], 'loadstart');
    assert.deepEqual(types.slice(-2), ['load', 'loadend']);
    assert.notInclude(types, 'error');

    const loadDataIds = events.filter((event) => event.type === 'loaddata')
      .map((event) => event.detail.dataid);
    assert.deepEqual(loadDataIds, ['0', '1', '2', '3'], 'one data per group');
    for (const event of events) {
      assert.equal(event.detail.loadid, loadId, `${event.type} loadid`);
    }

    // a loaddata event comes before the first item of its data
    const items = events.filter((event) => event.type === 'loaditem');
    assert.equal(items.length, input.length);
    for (const dataId of loadDataIds) {
      const dataItems = items.filter((item) => item.detail.dataid === dataId);
      assert.isTrue(dataItems[0].detail.isfirstitem);
      assert.isTrue(dataItems.slice(1).every(
        (item) => !item.detail.isfirstitem));
      const dataEventIndex = events.findIndex((event) =>
        event.type === 'loaddata' && event.detail.dataid === dataId);
      assert.isBelow(dataEventIndex, events.indexOf(dataItems[0]));
    }

    assert.deepEqual(events.at(-2).detail.dataids, loadDataIds, 'load');
    assert.deepEqual(events.at(-1).detail.dataids, loadDataIds, 'loadend');

    const dataController = app.getDataController();
    // series: 5 slices
    const seriesImage = dataController.get('0').image;
    assert.equal(seriesImage.getGeometry().getSize().get(2), 5);
    assert.isTrue(dataController.get('0').getComplete());
    // KOS: no image
    assert.isUndefined(dataController.get('1').image);
    assert.equal(
      dataController.get('1').meta['00080060'].value[0], 'KO');
    // localizer and other series: one slice each
    assert.equal(
      dataController.get('2').image.getGeometry().getSize().get(2), 1);
    assert.equal(
      dataController.get('3').image.getGeometry().getSize().get(2), 1);
  });

  test('App load creates a segmentation listed before its image', async () => {
    // the synthetic segments are reported as overlapping
    vi.spyOn(loggerModule.logger, 'warn').mockImplementation(() => {});
    const app = new App();
    app.init({});
    const events = recordLoadEvents(app);

    const seg = getConfig(syntheticSegData, 'test-seg-00');
    const image = getConfig(syntheticImgData, 'test-img-00');
    const loadId = await loadAndWait(app, getLoadInput([
      [seg, singleSliceStructure],
      [image, singleSliceStructure]
    ]));

    assert.notInclude(events.map((event) => event.type), 'error');
    const loadDataIds = events.filter((event) => event.type === 'loaddata')
      .map((event) => event.detail.dataid);
    // the image comes first: the segmentation waits for it
    assert.deepEqual(loadDataIds, ['0', '1']);
    const loadEvent = events.find((event) => event.type === 'load');
    assert.equal(loadEvent.detail.loadid, loadId);
    assert.deepEqual(loadEvent.detail.dataids, ['0', '1']);

    const dataController = app.getDataController();
    assert.equal(
      dataController.get('0').meta['00080060'].value[0], 'MR');
    const mask = dataController.get('1').image;
    assert.equal(mask.constructor.name, 'MaskImage');
    assert.isTrue(dataController.get('1').getComplete());
  });

  /**
   * Expected mask values of the test-seg-00 SEG of each structure at
   * the corner of its segment squares (see synthetic-seg.json), per
   * slice. The segments are spread over the slices of the first time
   * point (or volume) of the image (see getStructureSegConfig).
   */
  const expectedStructureMasks = {
    // 3 time frames at the same position: both segments on the first
    mf: {segment1: [1], segment2: [2]},
    // segment 1 on slices 0 to 2, segment 2 on slices 2 to 4
    mss: {segment1: [1, 1, 1, 0, 0], segment2: [0, 0, 2, 2, 2]},
    mfms: {segment1: [1, 1, 1, 0, 0], segment2: [0, 0, 2, 2, 2]},
    // 2 volumes of 5 slices: on the slices of the first volume
    mfmv: {segment1: [1, 1, 1, 0, 0], segment2: [0, 0, 2, 2, 2]}
  };

  for (const [index, structure] of segReferenceStructures.entries()) {
    test(`App load creates a segmentation of a ${structure.name} image`,
      async () => {
        const app = new App();
        app.init({});
        const events = recordLoadEvents(app);

        // the SEG listed in the synthetic data page for this structure
        const image = getConfig(syntheticImgData, 'test-img-00');
        const seg = getStructureSegConfig(
          getConfig(syntheticSegData, 'test-seg-00'), image, structure, index);
        await loadAndWait(app, getLoadInput([
          [image, structure],
          [seg, singleSliceStructure]
        ]));

        assert.notInclude(events.map((event) => event.type), 'error');
        const dataController = app.getDataController();
        assert.deepEqual(dataController.getDataIds(), ['0', '1']);
        assert.equal(dataController.getReferencedDataId('1'), '0');
        const mask = dataController.get('1').image;
        assert.equal(mask.constructor.name, 'MaskImage');
        // the mask has the image slices
        const expected = expectedStructureMasks[structure.short];
        const numberOfSlices = expected.segment1.length;
        const imageSize = dataController.get('0').image.getGeometry().getSize();
        const maskSize = mask.getGeometry().getSize();
        assert.equal(imageSize.get(2), numberOfSlices, 'image slices');
        assert.equal(maskSize.get(2), numberOfSlices, 'mask slices');
        // the segment values per slice at the square corners
        const sliceSize = maskSize.getDimSize(2);
        const buffer = mask.getBuffer();
        const valuesAt = (offset) => Array.from({length: numberOfSlices},
          (_, k) => buffer[k * sliceSize + offset]);
        assert.deepEqual(valuesAt(4 * 32 + 4), expected.segment1, 'segment 1');
        assert.deepEqual(valuesAt(12 * 32 + 12), expected.segment2,
          'segment 2');
      });
  }

  for (const [index, structure] of rtssReferenceStructures.entries()) {
    test(`App load creates a RTSTRUCT segmentation of a ${
      structure.name} image`, async () => {
      const app = new App();
      app.init({});
      const events = recordLoadEvents(app);

      // the RTSTRUCT listed in the synthetic data page for this structure
      const image = getConfig(syntheticImgData, 'test-img-00');
      const rtss = getStructureRtssConfig(
        getConfig(syntheticRtssData, 'test-rtss-00'), image, structure, index);
      await loadAndWait(app, getLoadInput([
        [image, structure],
        [rtss, singleSliceStructure]
      ]));

      assert.notInclude(events.map((event) => event.type), 'error');
      const dataController = app.getDataController();
      assert.deepEqual(dataController.getDataIds(), ['0', '1']);
      assert.equal(dataController.getReferencedDataId('1'), '0');
      const mask = dataController.get('1').image;
      assert.equal(mask.constructor.name, 'MaskImage');
      // the mask has the image slices, the ROIs are spread over them
      // the same way as the SEG segments
      const expected = expectedStructureMasks[structure.short];
      const numberOfSlices = expected.segment1.length;
      const maskSize = mask.getGeometry().getSize();
      assert.equal(maskSize.get(2), numberOfSlices, 'mask slices');
      // the ROI values per slice inside the squares
      // (see synthetic-rtss.json)
      const sliceSize = maskSize.getDimSize(2);
      const buffer = mask.getBuffer();
      const valuesAt = (offset) => Array.from({length: numberOfSlices},
        (_, k) => buffer[k * sliceSize + offset]);
      assert.deepEqual(valuesAt(5 * 32 + 5), expected.segment1, 'ROI 1');
      assert.deepEqual(valuesAt(13 * 32 + 13), expected.segment2, 'ROI 2');
    });
  }

  test('App load reports a segmentation with no referenced series',
    async () => {
      const app = new App();
      app.init({});
      const events = recordLoadEvents(app);

      const seg = getConfig(syntheticSegData, 'test-seg-00');
      // image of another series
      const image = getConfig(syntheticImgData, 'test-img-01');
      await loadAndWait(app, getLoadInput([
        [image, singleSliceStructure],
        [seg, singleSliceStructure]
      ]));

      const types = events.map((event) => event.type);
      const error = events.find((event) => event.type === 'error');
      assert.include(error.detail.error.message, 'referenced series');
      // the image is kept
      assert.deepEqual(types.slice(-2), ['load', 'loadend']);
      assert.deepEqual(events.at(-2).detail.dataids, ['0']);
      assert.deepEqual(app.getDataController().getDataIds(), ['0']);
    });

  test('App load gives the referenced data of a SEG and an RTSTRUCT',
    async () => {
      // the synthetic segments are reported as overlapping
      vi.spyOn(loggerModule.logger, 'warn').mockImplementation(() => {});
      const app = new App();
      app.init({});
      const events = recordLoadEvents(app);

      // both derived objects refer to test-img-00
      await loadAndWait(app, getLoadInput([
        [getConfig(syntheticImgData, 'test-img-01'), singleSliceStructure],
        [getConfig(syntheticSegData, 'test-seg-00'), singleSliceStructure],
        [getConfig(syntheticImgData, 'test-img-00'), singleSliceStructure],
        [getConfig(syntheticRtssData, 'test-rtss-00'), singleSliceStructure]
      ]));

      assert.notInclude(events.map((event) => event.type), 'error');
      const loadDataDetails = events.filter(
        (event) => event.type === 'loaddata').map((event) => event.detail);
      assert.deepEqual(
        loadDataDetails.map((detail) => [detail.dataid, detail.refdataid]),
        [['0', undefined], ['1', undefined], ['2', '1'], ['3', '1']],
        'loaddata refdataid');

      const dataController = app.getDataController();
      assert.equal(
        dataController.get('2').meta['00080060'].value[0], 'SEG');
      assert.equal(
        dataController.get('3').meta['00080060'].value[0], 'RTSTRUCT');
      assert.equal(dataController.getReferencedDataId('2'), '1');
      assert.equal(dataController.getReferencedDataId('3'), '1');
      // images do not refer to another data
      assert.isUndefined(dataController.getReferencedDataId('0'));
      assert.isUndefined(dataController.getReferencedDataId('1'));
      assert.isUndefined(dataController.getReferencedDataId('99'));
    });

  test('DataController getReferencedDataId for annotations', async () => {
    const app = new App();
    app.init({});
    const image = getConfig(syntheticImgData, 'test-img-00');
    await loadAndWait(app, getLoadInput([
      [getConfig(syntheticImgData, 'test-img-01'), singleSliceStructure],
      [image, singleSliceStructure]
    ]));
    const dataController = app.getDataController();

    // series in CurrentRequestedProcedureEvidenceSequence
    const data = app.createAnnotationData('1');
    dataController.add('2', data);
    assert.equal(dataController.getReferencedDataId('2'), '1', 'evidence');

    // series in a root ReferencedSeriesSequence (older dwv versions)
    const group = data.annotationGroup;
    const evidence = group.getMetaValue(
      'CurrentRequestedProcedureEvidenceSequence');
    group.setMetaValue('CurrentRequestedProcedureEvidenceSequence',
      undefined);
    group.setMetaValue('ReferencedSeriesSequence',
      evidence.value[0].ReferencedSeriesSequence);
    assert.equal(dataController.getReferencedDataId('2'), '1', 'root');

    // no series: use the images of the annotations
    group.setMetaValue('ReferencedSeriesSequence', undefined);
    assert.isUndefined(dataController.getReferencedDataId('2'), 'no ref');
    const annotation = new Annotation();
    annotation.referencedSopInstanceUID = image.tags.SOPInstanceUID;
    group.add(annotation);
    assert.equal(dataController.getReferencedDataId('2'), '1', 'image');
  });

  test('App load error removes only the data of the item', async () => {
    const series = getConfig(syntheticImgData, 'test-img-00');
    const otherSeries = getConfig(syntheticImgData, 'test-img-01');
    // image creation fails for the first series only
    const create = ImageFactory.prototype.create;
    vi.spyOn(ImageFactory.prototype, 'create').mockImplementation(
      function (dataElements, ...args) {
        if (dataElements['0020000E'].value[0] ===
          series.tags.SeriesInstanceUID) {
          throw new Error('Unsupported geometry');
        }
        return create.call(this, dataElements, ...args);
      });

    const app = new App();
    app.init({});
    const events = recordLoadEvents(app);
    await loadAndWait(app, getLoadInput([
      [series, dataStructures.multipleSingleSlice],
      [otherSeries, singleSliceStructure]
    ]));

    const types = events.map((event) => event.type);
    assert.equal(types.filter((type) => type === 'error').length, 1);
    assert.notInclude(types, 'abort');
    assert.deepEqual(types.slice(-2), ['load', 'loadend']);
    const dataIds = app.getDataController().getDataIds();
    assert.equal(dataIds.length, 1);
    assert.deepEqual(events.at(-2).detail.dataids, dataIds);
    assert.equal(
      app.getDataController().get(dataIds[0]).meta['0020000E'].value[0],
      otherSeries.tags.SeriesInstanceUID);
  });

  test('App abortLoad with a data id keeps the other data', async () => {
    const app = new App();
    app.init({});
    const events = recordLoadEvents(app);
    // remove the first data as soon as it is created
    app.addEventListener('loaddata', (event) => {
      if (event.detail.dataid === '0') {
        app.abortLoad(event.detail.loadid, event.detail.dataid);
      }
    });
    const input = getLoadInput([
      [
        getConfig(syntheticImgData, 'test-img-00'),
        dataStructures.multipleSingleSlice
      ],
      [getConfig(syntheticImgData, 'test-img-01'), singleSliceStructure]
    ]);
    await loadAndWait(app, input);

    const items = events.filter((event) => event.type === 'loaditem');
    // the next slices of the removed data are ignored
    assert.equal(
      items.filter((item) => item.detail.dataid === '0').length, 1);
    assert.equal(
      items.filter((item) => item.detail.dataid === '1').length, 1);
    assert.notInclude(events.map((event) => event.type), 'abort');
    assert.deepEqual(events.at(-1).detail.dataids, ['1']);
    assert.deepEqual(app.getDataController().getDataIds(), ['1']);
  });

  /**
   * Tests that removing a view layer stops it listening to the data
   * image changes, so that the data controller does not keep it.
   */
  test('App layer removal removes its dataimageset listener', async () => {
    vi.spyOn(ViewLayer.prototype, 'draw').mockImplementation(() => {});
    const div = document.createElement('div');
    div.id = 'imagesetdiv';
    document.body.appendChild(div);
    Object.defineProperty(div, 'offsetWidth', {value: 4});
    Object.defineProperty(div, 'offsetHeight', {value: 4});

    const app = new App();
    app.init({dataViewConfigs: {0: [{divId: div.id}]}});
    await loadAndWait(app, getLoadInput([
      [getConfig(syntheticImgData, 'test-img-00'), singleSliceStructure]
    ]));
    const stageController = app.getStageController();
    const viewLayer = stageController.getViewLayersByDataId('0')[0];
    assert.isDefined(viewLayer, 'layer created');

    const dataController = app.getDataController();
    const removeSpy = vi.spyOn(dataController, 'removeEventListener');
    stageController.removeDataViewConfig('0', div.id);
    assert.equal(stageController.getViewLayersByDataId('0').length, 0,
      'layer removed');
    assert.isTrue(removeSpy.mock.calls.some((call) =>
      call[0] === 'dataimageset' && call[1] === viewLayer.onimageset),
    'dataimageset listener removed');
    div.remove();
  });

  test('App abortLoad after the load end keeps its data', async () => {
    const app = new App();
    app.init({});

    const first = await loadAndWait(app, getLoadInput([
      [getConfig(syntheticImgData, 'test-img-00'), singleSliceStructure]
    ]));
    const second = await loadAndWait(app, getLoadInput([
      [getConfig(syntheticImgData, 'test-img-01'), singleSliceStructure],
      [getConfig(syntheticKosData, 'test-kos-00'), singleSliceStructure]
    ]));
    assert.notEqual(first, second);
    const dataController = app.getDataController();
    assert.deepEqual(dataController.getDataIds(), ['0', '1', '2']);

    // the load is done: abort only forgets it
    app.abortLoad(second);
    assert.deepEqual(dataController.getDataIds(), ['0', '1', '2']);
  });

});
