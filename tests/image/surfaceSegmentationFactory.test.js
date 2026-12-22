import {describe, test, assert} from 'vitest';
import {
  SurfaceSegmentationFactory
} from '../../src/image/surfaceSegmentationFactory.js';
import {MaskImage} from '../../src/image/maskImage.js';
import {Image} from '../../src/image/image.js';
import {Geometry} from '../../src/image/geometry.js';
import {Size} from '../../src/image/size.js';
import {Spacing} from '../../src/image/spacing.js';
import {Point3D} from '../../src/math/point.js';
import {MaskSegment} from '../../src/dicom/dicomSegment.js';
import {DicomWriter} from '../../src/dicom/dicomWriter.js';
import {DicomParser} from '../../src/dicom/dicomParser.js';
import {DicomCode} from '../../src/dicom/dicomCode.js';
import {RGB} from '../../src/utils/colour.js';

/**
 * @file Tests for the DICOM Surface Segmentation writer.
 */

/**
 * Tag keys used in the tests.
 */
const Keys = {
  SpecificCharacterSet: '00080005',
  SOPClassUID: '00080016',
  ContentDate: '00080023',
  SeriesDate: '00080021',
  Modality: '00080060',
  InstitutionName: '00080080',
  ReferencedSeriesSequence: '00081115',
  ReferencedInstanceSequence: '0008114A',
  ReferencedSOPInstanceUID: '00081155',
  ReferencedFrameNumber: '00081160',
  SeriesInstanceUID: '0020000E',
  StudyInstanceUID: '0020000D',
  FrameOfReferenceUID: '00200052',
  PatientName: '00100010',
  PatientBirthDate: '00100030',
  SegmentSequence: '00620002',
  SegmentNumber: '00620004',
  SegmentLabel: '00620005',
  SegmentAlgorithmType: '00620008',
  SegmentAlgorithmName: '00620009',
  SegmentedPropertyTypeCodeSequence: '0062000F',
  RecommendedDisplayGrayscaleValue: '0062000C',
  RecommendedDisplayCIELabValue: '0062000D',
  NumberOfSurfaces: '00660001',
  SurfaceSequence: '00660002',
  SurfaceNumber: '00660003',
  SurfaceComments: '00660004',
  SurfaceProcessingRatio: '0066000A',
  FiniteVolume: '0066000E',
  Manifold: '00660010',
  SurfacePointsSequence: '00660011',
  SurfacePointsNormalsSequence: '00660012',
  SurfaceMeshPrimitivesSequence: '00660013',
  NumberOfSurfacePoints: '00660015',
  PointCoordinatesData: '00660016',
  TrianglePointIndexList: '00660023',
  TriangleStripSequence: '00660026',
  SurfaceCount: '0066002A',
  ReferencedSurfaceSequence: '0066002B',
  ReferencedSurfaceNumber: '0066002C',
  SegmentSurfaceGenerationAlgorithmIdentificationSequence: '0066002D',
  SegmentSurfaceSourceInstanceSequence: '0066002E',
  AlgorithmFamilyCodeSequence: '0066002F',
  AlgorithmVersion: '00660031',
  AlgorithmName: '00660036',
  LongEdgePointIndexList: '00660042',
  LongTrianglePointIndexList: '00660041',
  ContentLabel: '00700080',
  ContentDescription: '00700081'
};

/**
 * Get a geometry.
 *
 * @param {number[]} dims The dimensions.
 * @returns {Geometry} The geometry.
 */
function getGeometry(dims) {
  const origins = [];
  for (let k = 0; k < dims[2]; ++k) {
    origins.push(new Point3D(-10, -20, k * 2.5));
  }
  return new Geometry(origins, new Size(dims), new Spacing([0.8, 0.8, 2.5]));
}

/**
 * Get a source image.
 *
 * @param {Geometry} geometry The geometry.
 * @returns {Image} The image.
 */
function getSourceImage(geometry) {
  const size = geometry.getSize();
  const uids = [];
  for (let k = 0; k < size.get(2); ++k) {
    uids.push(`1.2.3.4.5.${k + 1}`);
  }
  const image = new Image(
    geometry, new Uint16Array(size.getTotalSize()), uids);
  image.setMeta({
    SOPClassUID: '1.2.840.10008.5.1.4.1.1.4',
    StudyInstanceUID: '1.2.3.4',
    SeriesInstanceUID: '1.2.3.4.5',
    FrameOfReferenceUID: '1.2.3.4.9',
    PatientName: 'Test^Patient',
    InstitutionName: 'Hospital',
    SpecificCharacterSet: 'ISO_IR 100'
  });
  return image;
}

/**
 * Get a mask with: segment 1, a 3x3x2 block and a voxel in a corner
 * (two surfaces); segment 2, a voxel (one surface); segment 3, empty.
 *
 * @returns {{mask: MaskImage, segments: MaskSegment[], source: Image}}
 *   The mask, its segments and its source image.
 */
function getTestData() {
  const dims = [8, 8, 4];
  const geometry = getGeometry(dims);
  const buffer = new Uint8Array(dims[0] * dims[1] * dims[2]);
  const setVoxel = (i, j, k, value) => {
    buffer[(k * dims[1] + j) * dims[0] + i] = value;
  };
  for (let k = 1; k < 3; ++k) {
    for (let j = 2; j < 5; ++j) {
      for (let i = 2; i < 5; ++i) {
        setVoxel(i, j, k, 1);
      }
    }
  }
  setVoxel(7, 7, 3, 1);
  setVoxel(0, 0, 0, 2);
  const source = getSourceImage(geometry);
  const mask = new MaskImage(geometry, buffer,
    ['1.2.3.4.5.1', '1.2.3.4.5.2', '1.2.3.4.5.3', '1.2.3.4.5.4']);

  const segment1 = new MaskSegment(1, 'Gland', 'SEMIAUTOMATIC');
  segment1.algorithmName = 'Algo';
  segment1.displayRGBValue = new RGB(0, 0, 255);
  const typeCode = new DicomCode('Prostate');
  typeCode.value = '41216001';
  typeCode.schemeDesignator = 'SCT';
  segment1.propertyTypeCode = typeCode;
  const segment2 = new MaskSegment(2, 'Lesion', 'MANUAL');
  segment2.displayRGBValue = new RGB(255, 0, 0);
  const segment3 = new MaskSegment(3, 'Empty', 'MANUAL');
  return {mask, segments: [segment1, segment2, segment3], source};
}

/**
 * Write and parse DICOM elements.
 *
 * @param {object} elements The DICOM elements.
 * @returns {object} The parsed elements.
 */
function roundTrip(elements) {
  const buffer = new DicomWriter().getBuffer(elements);
  const parser = new DicomParser();
  parser.parse(buffer);
  return parser.getDicomElements();
}

/**
 * Get the value of an element.
 *
 * @param {object} elements The elements.
 * @param {string} key The tag key.
 * @returns {any} The value, the first one for a string element.
 */
function getValue(elements, key) {
  const value = elements[key]?.value;
  if (Array.isArray(value) && elements[key].vr !== 'SQ') {
    return value[0];
  }
  return value;
}

describe('image', () => {

  describe('SurfaceSegmentationFactory', () => {

    test(
      'toDicom: round-trip - ' +
      '#DWV-REQ-IO-05-006 Write DICOM Surface Segmentation',
      () => {
        const {mask, segments, source} = getTestData();
        const factory = new SurfaceSegmentationFactory();
        const elements = roundTrip(
          factory.toDicom(mask, segments, source));

        // sop and series
        assert.equal(getValue(elements, Keys.SOPClassUID),
          '1.2.840.10008.5.1.4.1.1.66.5', 'sop class');
        assert.equal(getValue(elements, Keys.Modality), 'SEG', 'modality');
        assert.notEqual(getValue(elements, Keys.SeriesInstanceUID),
          '1.2.3.4.5', 'new series');
        // from the source
        assert.equal(getValue(elements, Keys.StudyInstanceUID), '1.2.3.4',
          'study uid');
        assert.equal(getValue(elements, Keys.FrameOfReferenceUID),
          '1.2.3.4.9', 'frame of reference uid');
        assert.equal(getValue(elements, Keys.PatientName),
          'Test^Patient', 'patient name');
        assert.equal(getValue(elements, Keys.InstitutionName), 'Hospital',
          'institution name');
        assert.isDefined(elements[Keys.SpecificCharacterSet],
          'specific character set');
        // type 2 missing in the source: empty
        assert.isDefined(elements[Keys.PatientBirthDate], 'birth date');
        assert.equal(
          [].concat(elements[Keys.PatientBirthDate].value ?? []).join(''),
          '', 'empty birth date');

        // references: all the source images
        const refSeries = getValue(elements, Keys.ReferencedSeriesSequence);
        assert.equal(getValue(refSeries[0], Keys.SeriesInstanceUID),
          '1.2.3.4.5', 'referenced series');
        const refInstances =
          getValue(refSeries[0], Keys.ReferencedInstanceSequence);
        assert.equal(refInstances.length, 4, 'referenced instances');
        assert.equal(getValue(refInstances[3], Keys.ReferencedSOPInstanceUID),
          '1.2.3.4.5.4', 'last referenced instance');

        // segments: the empty one is not written
        const segmentItems = getValue(elements, Keys.SegmentSequence);
        assert.equal(segmentItems.length, 2, 'two segments');
        assert.equal(getValue(segmentItems[0], Keys.SegmentNumber), 1,
          'segment 1 number');
        assert.equal(getValue(segmentItems[0], Keys.SegmentLabel), 'Gland',
          'segment 1 label');
        assert.equal(getValue(segmentItems[0], Keys.SegmentAlgorithmType),
          'SEMIAUTOMATIC', 'segment 1 algorithm type');
        assert.equal(getValue(segmentItems[0], Keys.SegmentAlgorithmName),
          'Algo', 'segment 1 algorithm name');
        assert.isDefined(
          segmentItems[0][Keys.SegmentedPropertyTypeCodeSequence],
          'segment 1 property type');
        assert.isUndefined(
          segmentItems[0][Keys.RecommendedDisplayCIELabValue],
          'no colour in the segment item');
        assert.equal(getValue(segmentItems[0], Keys.SurfaceCount), 2,
          'segment 1 surface count');
        assert.equal(getValue(segmentItems[1], Keys.SurfaceCount), 1,
          'segment 2 surface count');
        assert.isDefined(segmentItems[1][Keys.SegmentAlgorithmName],
          'segment 2 algorithm name');
        const refSurfaces =
          getValue(segmentItems[0], Keys.ReferencedSurfaceSequence);
        assert.deepEqual(
          refSurfaces.map((item) =>
            getValue(item, Keys.ReferencedSurfaceNumber)),
          [1, 2], 'segment 1 surfaces');
        assert.equal(getValue(
          getValue(segmentItems[1], Keys.ReferencedSurfaceSequence)[0],
          Keys.ReferencedSurfaceNumber), 3, 'segment 2 surface');
        const algorithm = getValue(refSurfaces[0],
          Keys.SegmentSurfaceGenerationAlgorithmIdentificationSequence)[0];
        assert.equal(getValue(algorithm, Keys.AlgorithmName), 'DWV',
          'algorithm name');
        assert.equal(getValue(getValue(algorithm,
          Keys.AlgorithmFamilyCodeSequence)[0], '00080100'), '113076',
        'algorithm family');
        // surface source instances: the slices of the surface
        const getSourceUids = (item) =>
          getValue(item, Keys.SegmentSurfaceSourceInstanceSequence).map(
            (ref) => getValue(ref, Keys.ReferencedSOPInstanceUID));
        assert.deepEqual(getSourceUids(refSurfaces[0]),
          ['1.2.3.4.5.2', '1.2.3.4.5.3'], 'surface 1 source instances');
        assert.deepEqual(getSourceUids(refSurfaces[1]),
          ['1.2.3.4.5.4'], 'surface 2 source instances');

        // surfaces
        assert.equal(getValue(elements, Keys.NumberOfSurfaces), 3,
          'number of surfaces');
        const surfaceItems = getValue(elements, Keys.SurfaceSequence);
        assert.equal(surfaceItems.length, 3, 'three surfaces');
        const surface = surfaceItems[0];
        assert.equal(getValue(surface, Keys.SurfaceNumber), 1,
          'surface number');
        assert.equal(getValue(surface, Keys.SurfaceComments), 'Gland',
          'surface comments');
        assert.equal(getValue(surface, Keys.FiniteVolume), 'YES',
          'finite volume');
        assert.equal(getValue(surface, Keys.Manifold), 'YES', 'manifold');
        assert.deepEqual(
          Array.from(surface[Keys.RecommendedDisplayCIELabValue].value),
          [21170, 53249, 5175], 'blue CIELab');
        assert.isUndefined(surface[Keys.SurfacePointsNormalsSequence],
          'no normals');
        const pointsItem = getValue(surface, Keys.SurfacePointsSequence)[0];
        const numberOfPoints =
          getValue(pointsItem, Keys.NumberOfSurfacePoints);
        const points = pointsItem[Keys.PointCoordinatesData];
        assert.equal(points.vr, 'OF', 'points VR');
        assert.equal(points.value.length, 3 * numberOfPoints,
          'points length');
        const primitives =
          getValue(surface, Keys.SurfaceMeshPrimitivesSequence)[0];
        const indices = primitives[Keys.LongTrianglePointIndexList];
        assert.equal(indices.vr, 'OL', 'indices VR');
        assert.equal(Math.min(...indices.value), 1, 'min index');
        assert.equal(Math.max(...indices.value), numberOfPoints,
          'max index');
        assert.isUndefined(primitives[Keys.TrianglePointIndexList],
          'no short index list');
        // empty type 2 primitives
        assert.equal(primitives[Keys.LongEdgePointIndexList].value.length, 0,
          'empty edge list');
        assert.equal(primitives[Keys.TriangleStripSequence].value.length, 0,
          'empty strip sequence');
      }
    );

    test('toDicom: short triangle index list option', () => {
      const getPrimitives = (width, options) => {
        // one slice slab: 2 * width^2 + 4 * width points
        const dims = [width, width, 1];
        const geometry = getGeometry(dims);
        const mask = new MaskImage(geometry,
          new Uint8Array(width * width).fill(1), ['1.2.3.4.5.1']);
        const segment = new MaskSegment(1, 'Slab', 'MANUAL');
        const elements = new SurfaceSegmentationFactory().toDicom(
          mask, [segment], getSourceImage(geometry), undefined, options);
        const surface = elements[Keys.SurfaceSequence].value[0];
        return surface[Keys.SurfaceMeshPrimitivesSequence].value[0];
      };
      // 2 * 180^2 + 4 * 180 = 65520 points
      let primitives = getPrimitives(180, {useTrianglePointIndexList: true});
      assert.equal(primitives[Keys.TrianglePointIndexList].vr, 'OW',
        '65520 points: short list');
      assert.instanceOf(primitives[Keys.TrianglePointIndexList].value,
        Uint16Array, '65520 points: 16 bit');
      assert.isUndefined(primitives[Keys.LongTrianglePointIndexList],
        '65520 points: no long list');
      // 2 * 181^2 + 4 * 181 = 66246 points
      primitives = getPrimitives(181, {useTrianglePointIndexList: true});
      assert.isUndefined(primitives[Keys.TrianglePointIndexList],
        '66246 points: no short list');
      assert.equal(primitives[Keys.LongTrianglePointIndexList].vr, 'OL',
        '66246 points: long list');
      // default: long list
      primitives = getPrimitives(4);
      assert.isUndefined(primitives[Keys.TrianglePointIndexList],
        'default: no short list');
      assert.isDefined(primitives[Keys.LongTrianglePointIndexList],
        'default: long list');
    });

    test('toDicom: extra tags are merged first', () => {
      const {mask, segments, source} = getTestData();
      const elements = roundTrip(new SurfaceSegmentationFactory().toDicom(
        mask, segments, source, {
          ManufacturerModelName: 'MyModel',
          SoftwareVersions: '1.2.3',
          SeriesDescription: 'My series',
          ContentLabel: 'MYLABEL'
        }));
      const segmentItem = getValue(elements, Keys.SegmentSequence)[0];
      const algorithm = getValue(
        getValue(segmentItem, Keys.ReferencedSurfaceSequence)[0],
        Keys.SegmentSurfaceGenerationAlgorithmIdentificationSequence)[0];
      assert.equal(getValue(algorithm, Keys.AlgorithmName), 'MyModel',
        'algorithm name');
      assert.equal(getValue(algorithm, Keys.AlgorithmVersion), '1.2.3',
        'algorithm version');
      assert.equal(getValue(elements, Keys.ContentDescription), 'My series',
        'content description');
      assert.equal(getValue(elements, Keys.ContentLabel), 'MYLABEL',
        'content label');
      assert.equal(getValue(elements, Keys.ContentDate),
        getValue(elements, Keys.SeriesDate), 'content date');
    });

    test('toDicom: surface item callback', () => {
      const {mask, segments, source} = getTestData();
      const calls = [];
      const elements = new SurfaceSegmentationFactory().toDicom(
        mask, segments, source, undefined, {
          surfaceItemCallback: (item, segment, surfaceNumber) => {
            calls.push([segment.number, surfaceNumber]);
            item.Manifold = 'NO';
            item.SurfaceProcessingRatio = 1;
            // 0-based indices
            const primitives = item.SurfaceMeshPrimitivesSequence.value[0];
            primitives.LongTrianglePointIndexList =
              primitives.LongTrianglePointIndexList.map((index) => index - 1);
          }
        });
      assert.deepEqual(calls, [[1, 1], [1, 2], [2, 3]], 'calls');
      const surface = elements[Keys.SurfaceSequence].value[0];
      assert.equal(getValue(surface, Keys.Manifold), 'NO', 'manifold');
      assert.equal(getValue(surface, Keys.SurfaceProcessingRatio), 1,
        'surface processing ratio');
      const primitives = surface[Keys.SurfaceMeshPrimitivesSequence].value[0];
      assert.equal(
        Math.min(...primitives[Keys.LongTrianglePointIndexList].value), 0,
        '0-based indices');
    });

    test('toDicom: errors', () => {
      const {mask, segments, source} = getTestData();
      const factory = new SurfaceSegmentationFactory();
      assert.throws(() => factory.toDicom(mask, segments, undefined),
        Error, 'without source image');
      assert.throws(() => factory.toDicom(mask, undefined, source),
        Error, 'without segments');
      assert.throws(() => factory.toDicom(mask, [segments[2]], source),
        Error, 'without segment voxels');
    });

    test('toDicom: segment without algorithm name', () => {
      const {mask, source} = getTestData();
      // not MANUAL: the name is not required by the module
      const segment = new MaskSegment(1, 'Gland', 'AUTOMATIC');
      const elements = roundTrip(new SurfaceSegmentationFactory().toDicom(
        mask, [segment], source));
      const segmentItem = getValue(elements, Keys.SegmentSequence)[0];
      assert.equal(getValue(segmentItem, Keys.SegmentAlgorithmType),
        'AUTOMATIC', 'algorithm type');
      assert.equal(getValue(segmentItem, Keys.SegmentAlgorithmName), '',
        'empty algorithm name');
    });

    test('toDicom: grayscale segment', () => {
      const {mask, source} = getTestData();
      const segment = new MaskSegment(1, 'Gland', 'MANUAL');
      segment.displayValue = 0;
      let surface = roundTrip(new SurfaceSegmentationFactory().toDicom(
        mask, [segment], source))[Keys.SurfaceSequence].value[0];
      assert.equal(getValue(surface, Keys.RecommendedDisplayGrayscaleValue),
        0, 'grayscale value');
      assert.deepEqual(
        Array.from(surface[Keys.RecommendedDisplayCIELabValue].value),
        [0, 32896, 32896], 'black CIELab');
      // no display value: white
      segment.displayValue = undefined;
      surface = new SurfaceSegmentationFactory().toDicom(
        mask, [segment], source)[Keys.SurfaceSequence].value[0];
      assert.equal(getValue(surface, Keys.RecommendedDisplayGrayscaleValue),
        0xFFFF, 'default grayscale value');
      assert.equal(
        surface[Keys.RecommendedDisplayCIELabValue].value[0],
        0xFFFF, 'white CIELab');
    });

    test('toDicom: character set', () => {
      const {mask, segments, source} = getTestData();
      source.setMeta({...source.getMeta(), SpecificCharacterSet: undefined});
      const factory = new SurfaceSegmentationFactory();
      // ascii: no character set
      let elements = factory.toDicom(mask, segments, source);
      assert.isUndefined(elements[Keys.SpecificCharacterSet],
        'ascii: no character set');
      // non ascii label: UTF-8
      segments[0].label = 'Hígado';
      elements = roundTrip(factory.toDicom(mask, segments, source));
      assert.equal(getValue(elements, Keys.SpecificCharacterSet),
        'ISO_IR 192', 'non ascii: UTF-8');
      const segmentItem = getValue(elements, Keys.SegmentSequence)[0];
      assert.equal(getValue(segmentItem, Keys.SegmentLabel), 'Hígado',
        'non ascii label');
    });

    test('toDicom: multi-frame source', () => {
      const {mask, segments, source} = getTestData();
      // one instance with four frames
      const uids = new Array(4).fill('1.2.3.4.5.1');
      const multiFrame = new Image(source.getGeometry(),
        new Uint16Array(source.getGeometry().getSize().getTotalSize()),
        uids);
      multiFrame.setMeta(source.getMeta());
      multiFrame.setImageFrameNumbers([1, 2, 3, 4]);
      const elements = roundTrip(new SurfaceSegmentationFactory().toDicom(
        mask, segments, multiFrame));
      const refInstances = getValue(
        getValue(elements, Keys.ReferencedSeriesSequence)[0],
        Keys.ReferencedInstanceSequence);
      assert.equal(refInstances.length, 1, 'one referenced instance');
      assert.deepEqual(
        refInstances[0][Keys.ReferencedFrameNumber].value.map(Number),
        [1, 2, 3, 4], 'all frames');
      const refSurface = getValue(
        getValue(elements, Keys.SegmentSequence)[0],
        Keys.ReferencedSurfaceSequence)[0];
      const sourceRefs = getValue(
        refSurface, Keys.SegmentSurfaceSourceInstanceSequence);
      assert.equal(sourceRefs.length, 1, 'one surface source instance');
      assert.deepEqual(
        sourceRefs[0][Keys.ReferencedFrameNumber].value.map(Number),
        [2, 3], 'surface frames');
    });

    test('toDicom: does not modify the image meta', () => {
      const {mask, segments, source} = getTestData();
      mask.setMeta({Modality: 'SEG', custom: {segments}});
      const metaBefore = {...mask.getMeta()};
      // segments from the meta
      const elements = new SurfaceSegmentationFactory().toDicom(
        mask, undefined, source);
      assert.equal(elements[Keys.SegmentSequence].value.length, 2,
        'segments from the meta');
      assert.deepEqual(mask.getMeta(), metaBefore, 'same meta');
    });

  });

});
