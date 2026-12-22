This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv segmentations (masks). It implements the
[segmentation specification](/tutorials/segmentation-spec).

Summary:

- [Mask model](#mask-model)
- [Loading](#loading)
  - [DICOM SEG](#dicom-seg)
  - [DICOM RTSTRUCT](#dicom-rtstruct)
- [Rendering](#rendering)
- [Editing](#editing)
- [Labeling](#labeling)
- [Saving](#saving)

## Mask model

A segmentation is a {@link MaskImage} stored in `DicomData.image`, like
a regular image. It extends {@link Image}: one 8 bit label per voxel,
the segment numbers (or the segment display value, see below). The vector
annotations are a separate model, see
[annotations](/tutorials/annotations-arch).

The segments are described by {@link MaskSegment} objects, stored in the
mask meta as `meta.custom.segments`.

A `MaskImage` owns:

- a {@link SegmentCollection}: the per segment, per slice binary buffers
  (only for the slices that hold data). It builds the label map of the
  image: segments are applied in insertion order so the first one wins at
  overlapping voxels, overlaps are flagged (`getHasOverlap`) and logged.
  The per segment buffers keep the overlapping voxels. Masks created with
  the brush only have the label map, which is then the source of truth.
- an {@link ImageContour}: cached per voxel distances to the segment border
  (one per orientation) used for the outline display.

Segments list handling is done by a {@link MaskSegmentHelper} (add, remove,
update, find overlap): it does *not* touch pixels, pixel edits go through
undoable commands (see [Editing](#editing)).

## Loading

SEG and RTSTRUCT need the geometry of the image series they refer to: the
{@link DataController} keeps them until all the items of the load are
loaded (see [data load](/tutorials/io-arch)) and then routes them to
their factory with the referenced image. `getReferencedDataId` gives the
data id of the referenced image of a loaded mask.

### DICOM SEG

The {@link MaskFactory} creates a {@link MaskImage} from a Segmentation
(Modality `SEG` with pixel data, [DWV-REQ-IO-06-001](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg)):

- the supported values (segmentation type, bits, photometric
  interpretation, transfer syntax) are checked at creation,
- the Segment Sequence is read as a {@link MaskSegment} list,
- the per frame functional groups: each frame is placed in the mask
  geometry from its image position and added to its referenced segment in
  the {@link SegmentCollection}. The geometry uses the origins of the
  referenced image when available.

If the segments have a recommended display colour, the mask is a
`PALETTE COLOR` image whose voxels hold the segment number, with a colour
map built from the segment colours. Otherwise the voxels hold the segment
display value.

The mask meta also keeps the dimension organisation and the frame
information of the input file.

### DICOM RTSTRUCT

The {@link RtStructFactory} rasterizes an RT Structure Set
(Modality `RTSTRUCT`, [DWV-REQ-IO-06-002](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct)) into a {@link MaskImage} with the geometry of the
referenced image, without its time points: the mask is 3D, with the slices
of the first time point (or volume), as a DICOM SEG mask, and is displayed
at all the time points of the image:

- `getRTStructFromElements` (`src/dicom/dicomRTStruct.js`) reads the ROIs
  ({@link RTROI}) and their contours ({@link RTROIContour}),
- each ROI becomes a segment, the mask is a `PALETTE COLOR` image,
- the contours of an ROI on the same slice are filled together with an
  even-odd rule (`fillPolygons`, `src/image/maskPolygons.js`).

## Rendering

A mask is displayed ([DWV-REQ-UI-02-004](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation)) by its own view layer. The {@link View}
of a mask (`isMask()`) handles the transparency and uses the view fill
opacity. Hidden segments are tracked by the view
{@link MaskSegmentViewHelper}; the highlight is set with
[ViewController::setSegmentHighlight]{@link ViewController#setSegmentHighlight}
and the outline display with
[ViewController::setContourThickness]{@link ViewController#setContourThickness},
which uses the {@link ImageContour} distances.

When segments overlap, the label map only holds the first segment of a
voxel: the view then renders from the per segment buffers of the
{@link SegmentCollection}.

## Editing

Masks are edited with the {@link Brush} tool (see
[tools](/tutorials/tools-arch)):

- the brush paint behaviour (`src/tools/behaviors/brushMaskPaint.js`)
  paints or erases. If no mask is selected, it creates a new
  {@link MaskImage} with the DICOM SEG tags and adds it to the
  {@link DataController},
- strokes are pushed as a `DrawBrushCommand`: the command keeps the
  modified offsets and their original values to undo or redo,
- segment edits use `DeleteSegmentCommand` and
  `ChangeSegmentColourCommand`,
- edits on a mask loaded from DICOM also update the per segment buffers of
  the {@link SegmentCollection} (`updateAtOffset`).

Masks are merged with `mergeMaskImages` (`src/image/maskFactory.js`).

## Labeling

[MaskImage::recalculateLabels]{@link MaskImage#recalculateLabels} runs the
`LabelingFilter` (Hoshen–Kopelman connected components) in a web worker. The
result is given by `getLabels` and announced by a `labelschanged` event.
Labels are also used for per segment histograms (`getHistogramBySegment`).

## Saving

Both factories have a `toDicom(image, segments, sourceImage, extraTags)`
method that returns the DICOM elements to write with the `DicomWriter`.
The source image gives the references to the segmented study, series and
images.

- [MaskFactory::toDicom]{@link MaskFactory#toDicom} ([DWV-REQ-IO-05-003](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg)) writes the
  DICOM SEG frames from the per segment buffers, with
  `[segment number, position]` dimension indices and per frame derivation
  image references: the source image of the frame slice, found by position
  in the source image, with its frame number for a multi-frame source
  image (`Image.getImageFrameNumber`). The Referenced Series Sequence lists
  each source instance once.
- [RtStructFactory::toDicom]{@link RtStructFactory#toDicom} ([DWV-REQ-IO-05-004](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct)) writes an
  RTSTRUCT: the regions of each segment and slice are traced along the
  pixel edges (`bufferToPolygons` and `findHolePolygons`) and converted to
  patient coordinates, with per contour image references: the source
  image of the contour slice, found by position in the source image, with
  its frame number for a multi-frame source image
  (`Image.getImageFrameNumber`). The RT Referenced Series Sequence lists
  each source instance once, with its frame numbers for a multi-frame
  source image.

{@link SurfaceSegmentationFactory} also has a
`toDicom(image, segments, sourceImage, extraTags, options)` method that
writes a Surface Segmentation
([DWV-REQ-IO-05-006](/tutorials/user-stories#dwv-req-io-05-006-write-dicom-surface-segmentation)):

- each 26-connected component of a segment becomes one surface
  (`src/image/maskSurface.js`): a closed mesh created with marching cubes
  on the binary voxels padded with one background voxel. The point
  positions use the slice origins of the geometry. The marching cubes
  cases are built from the cube faces, the same for the two cubes that
  share a face, so the mesh is closed and `Manifold` is checked (each
  edge shared by two triangles, a single fan of triangles around each
  point),
- the segments are written with the Segment Description Macro, the source
  images are referenced in the Referenced Series Sequence,
- the character set is `ISO_IR 192` if a text is not ASCII,
- the extra tags are merged before the segments and surfaces are created,
  so that the surface generation algorithm can use them,
- the options: `useTrianglePointIndexList` and `surfaceItemCallback`
  (called on each Surface Sequence item before its conversion to DICOM
  elements).

See `dev/viewer/src/dwvAppService.js` for an example.
