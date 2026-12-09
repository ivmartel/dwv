This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv segmentations (masks).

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
0 being the background and the other values the segment numbers (or the
segment display value, see below). The vector annotations are a separate
model, see [annotations](/tutorials/annotations-arch).

The segments are described by {@link MaskSegment} objects (number, label,
algorithm type and name, display colour, property and anatomic region
codes, tracking id and UID, plus the RT ROI interpreted type and
interpreter for RTSTRUCT), stored in the mask meta as
`meta.custom.segments`.

A `MaskImage` owns:

- a {@link SegmentCollection}: the per segment, per slice binary buffers
  (only for the slices that hold data). It builds the label map of the
  image: segments are applied in insertion order so the first one wins at
  overlapping voxels, overlaps are flagged (`getHasOverlap`) and logged.
  The per segment buffers keep the overlapping voxels, so they are not lost
  when saving as DICOM SEG. Masks created with the brush only have the label
  map, which is then the source of truth.
- an {@link ImageContour}: cached per voxel distances to the segment border
  (one per orientation) used for the outline display.

Segments list handling is done by a {@link MaskSegmentHelper} (add, remove,
update, find overlap): it does *not* touch pixels, pixel edits go through
undoable commands (see [Editing](#editing)).

## Loading

SEG and RTSTRUCT need the geometry of the image series they refer to: the
{@link DataController} keeps them until all the items of the load are
loaded (see [data load](/tutorials/io-arch)) and then routes them to
their factory with the referenced image. Creation fails if the referenced
series is not loaded. `getReferencedDataId` gives the data id of the
referenced image of a loaded mask.

### DICOM SEG

The {@link MaskFactory} creates a {@link MaskImage} from a
[Segmentation](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.51.html)
(Modality `SEG` with pixel data, [DWV-REQ-IO-06-001](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg)). Supported:

- `BINARY` segmentation type, 1 bit per pixel, `MONOCHROME2`, uncompressed
  transfer syntaxes (the required values are checked at creation),
- the [Segment Sequence](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.20.4.html)
  (0062,0002) read as {@link MaskSegment} list,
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

The {@link RtStructFactory} rasterizes an
[RT Structure Set](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.19.3.html)
(Modality `RTSTRUCT`, [DWV-REQ-IO-06-002](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct)) into a {@link MaskImage} with the geometry of the
referenced image:

- `getRTStructFromElements` (`src/dicom/dicomRTStruct.js`) reads the ROIs
  ({@link RTROI}) and their contours ({@link RTROIContour}),
- each ROI becomes a segment (number = ROI index + 1) with the ROI display
  colour, the mask is a `PALETTE COLOR` image,
- only `CLOSED_PLANAR` and `CLOSEDPLANAR_XOR` contours are used. The
  contours of an ROI on the same slice are filled together with an even-odd
  rule (`fillPolygons`, `src/image/maskPolygons.js`), so nested contours
  give holes ([C.8.8.6](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.8.6.html)).

The Frame of Reference module being optional in this IOD, the frame of
reference falls back to the (first) referenced one.

## Rendering

A mask is displayed ([DWV-REQ-UI-02-004](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation)) by its own view layer, on top of the image it refers
to. The {@link View} of a mask (`isMask()`) makes the background and the
hidden segments transparent and the other voxels use the view fill opacity.
Hidden segments are tracked by the view {@link MaskSegmentViewHelper}; one
segment can be highlighted with its own opacity factor
([ViewController::setSegmentHighlight]{@link ViewController#setSegmentHighlight}).

With a contour thickness other than 0
([ViewController::setContourThickness]{@link ViewController#setContourThickness}),
the voxels near the segment border are fully opaque, using the
{@link ImageContour} distances.

When segments overlap, the label map only holds the first segment of a
voxel: the view then renders from the per segment buffers of the
{@link SegmentCollection}, blending the colours of the visible segments of
each voxel, and uses the contour of their union.

## Editing

Masks are edited with the {@link Brush} tool (see
[tools](/tutorials/tools-arch)); the {@link Floodfill} and {@link Livewire}
tools create ROI annotations, not mask voxels.

- the brush paint behaviour (`src/tools/behaviors/brushMaskPaint.js`)
  paints the selected segment (`add` mode) or erases (`del` mode). If no mask
  is selected, it creates a new {@link MaskImage} with the geometry of the
  source image, the DICOM SEG tags and the references to the source image,
  and adds it to the {@link DataController},
- strokes are pushed as a `DrawBrushCommand`: the command keeps the
  modified offsets and their original values to undo or redo,
- segment edits use `DeleteSegmentCommand` (removes the segment from the
  segment list and its voxels from the mask, giving back the voxels it
  shared with another segment) and `ChangeSegmentColourCommand`,
- edits on a mask loaded from DICOM also update the per segment buffers of
  the {@link SegmentCollection} (`updateAtOffset`).

`mergeMaskImages` (`src/image/maskFactory.js`) combines two masks into a new
one, renumbering the segments of the second mask that share a number with
the first.

## Labeling

[MaskImage::recalculateLabels]{@link MaskImage#recalculateLabels} runs the
`LabelingFilter` (Hoshen–Kopelman connected components) in a web worker. The
result (per connected component: segment id, voxel count, volume,
centroid, diameters, slice range) is
given by `getLabels` and announced by a `labelschanged` event. Labels are
also used for per segment histograms (`getHistogramBySegment`).

## Saving

Both factories have a `toDicom(image, segments, sourceImage, extraTags)`
method that returns the DICOM elements to write with the `DicomWriter`.
The source image gives the references to the segmented study, series and
images. Each call creates a new SOP instance; the equipment tags default to
dwv ones and, as all the other tags, can be overwritten with the extra
tags.

- [MaskFactory::toDicom]{@link MaskFactory#toDicom} ([DWV-REQ-IO-05-003](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg)) writes a `BINARY`
  DICOM SEG: one frame per segment and slice with data, from the per
  segment buffers (overlaps are kept), with `[segment number, position]`
  dimension indices and per frame derivation image references.
- [RtStructFactory::toDicom]{@link RtStructFactory#toDicom} ([DWV-REQ-IO-05-004](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct)) writes an
  RTSTRUCT: the regions of each segment and slice are traced along the
  pixel edges (`bufferToPolygons` and `findHolePolygons`) and converted to
  patient coordinates. The contours go around the pixels so loading the
  result gives back the same mask. An ROI with holes is written as
  `CLOSEDPLANAR_XOR`, otherwise as `CLOSED_PLANAR`.

{@link SurfaceSegmentationFactory} also has a
`toDicom(image, segments, sourceImage, extraTags, options)` method that
writes a
[Surface Segmentation](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.57.html)
([DWV-REQ-IO-05-006](/tutorials/user-stories#dwv-req-io-05-006-write-dicom-surface-segmentation); there is no Surface Segmentation loading):

- each 26-connected component of a segment becomes one surface
  (`src/image/maskSurface.js`): a closed mesh created with marching cubes
  on the binary voxels padded with one background voxel, in patient
  coordinates. The point positions use the slice origins of the geometry,
  so unevenly spaced or tilted slices are handled. The marching cubes
  cases are built from the cube faces, the same for the two cubes that
  share a face, so the mesh is closed and `Manifold` is checked (each
  edge shared by two triangles, a single fan of triangles around each
  point). The cases separate the voxels that only touch at an edge or a
  corner: the surface of such a component has several closed shells,
- the segments keep their description (Segment Description Macro); the
  surfaces have the segment label as comment and the segment colour (or
  its grayscale display value, white by default),
- the patient, study and frame of reference tags come from the source
  image. All its images are referenced in the Referenced Series Sequence,
  each surface references the source images of its slices; a multi-frame
  instance is referenced once, with its frame numbers,
- the character set is set to UTF-8 (`ISO_IR 192`) if a text is not
  ASCII,
- the extra tags are merged before the segments and surfaces are created,
  so the surface generation algorithm name and version follow the
  `ManufacturerModelName` and `SoftwareVersions` extra tags.

For existing readers, the output differs from the standard: no Surface
Points Normals Sequence (type 2) and a Segment Algorithm Name in the
segment items. The options can make it write the retired 16 bit Triangle
Point Index List for surfaces of at most 65535 points
(`useTrianglePointIndexList`) and modify each Surface Sequence item before
its conversion to DICOM elements (`surfaceItemCallback`).

See `dev/viewer/src/dwvAppService.js` for an example.
