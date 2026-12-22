This page is part of the dwv [specifications](/tutorials/specifications) and
describes the dwv segmentations: what they hold, how they are loaded,
displayed, edited and saved. For the parts of the DICOM standard that are
supported, see the DICOM [conformance](/tutorials/conformance) page.

Summary:

1. [Segmentations](#segmentations): what a segmentation is
1. [Loading](#loading): DICOM SEG and RTSTRUCT input
1. [Display](#display)
1. [Editing](#editing): the brush tool and segment edits
1. [Labeling](#labeling): connected components and their measures
1. [Saving](#saving): DICOM SEG, RTSTRUCT and Surface Segmentation output

## Segmentations

A _segmentation_ (or _mask_) is an image that labels each voxel of the image
it references: 0 for the background, otherwise a segment. It differs from
the vector [annotations](/tutorials/annotations-spec).

A _segment_ has a number, a label, an algorithm type and name, a display
colour, property and anatomic region codes, a tracking identifier and
unique identifier, and, for RTSTRUCT, the ROI interpreted type and
interpreter.

Segments can overlap: a voxel can belong to more than one segment.

## Loading

A segmentation references an image series that must be loaded with it or
before it: the segmentation cannot be created if that series is not loaded.
Once loaded, the user can get the data of the referenced image.

### DICOM SEG

The user can load a
[Segmentation](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.51.html)
with:

- the `BINARY` segmentation type, 1 bit per pixel, `MONOCHROME2` and an
  uncompressed transfer syntax,
- its segments read from the
  [Segment Sequence](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.20.4.html)
  (0062,0002),
- its frames placed in the geometry of the referenced image from their image
  position. The segmentation is 3D: for an image with several time points
  or volumes, the frames of different time points or volumes at the same
  position are merged in one slice.

The segments are shown with their recommended display colour, or else with
their display value.

### DICOM RTSTRUCT

The user can load an
[RT Structure Set](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.19.3.html)
as a segmentation with the geometry of the referenced image:

- each ROI becomes a segment, numbered from 1 in the ROI order, with the ROI
  display colour,
- only `CLOSED_PLANAR` and `CLOSEDPLANAR_XOR` contours are used. The
  contours of an ROI on the same slice are filled together, so nested
  contours give holes
  ([C.8.8.6](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.8.6.html)),
- without Frame of Reference module (optional in this IOD), the frame of
  reference is the first referenced one.

## Display

A segmentation is displayed on top of the image it references, in its own
layer:

- the background and the hidden segments are transparent, the other voxels
  use the layer opacity. The user can show or hide each segment,
- the user can highlight one segment with its own opacity,
- the user can display the segments as outlines with a contour thickness:
  the voxels near the segment border are then opaque,
- overlapping visible segments are shown with their blended colours, and
  with the outline of their union.

## Editing

The user can edit a segmentation with the brush tool:

| Mouse | Keyboard | Effect |
| --- | --- | --- |
| left click drag | | paints the selected segment, or erases |
| | `a` | switches to paint (add) mode |
| | `d` | switches to erase (delete) mode |
| | `+` and `-` | increases or decreases the brush size |

- If no segmentation is selected, painting creates a new one on the geometry
  of the displayed image, referencing it.
- The user can also delete a segment, which gives back to the other segments
  the voxels they shared with it, and change the colour of a segment.
- The user can undo and redo the brush strokes, the segment deletions and
  the colour changes.

The user can merge two segmentations of similar spacing into a new one: the
segments of the second one that share a number with the first one are
renumbered.

The floodfill and livewire tools (see
[guided drawing](/tutorials/tools-spec#guided-drawing)) create ROI
annotations, not segmentation voxels.

## Labeling

The user can compute the connected components of a segmentation. Each
component has its segment, voxel count, volume (in millilitres, or in voxels
without spacing), centroid, diameters and slice range. As for the draw tool
[measure units](/tutorials/tools-spec#measure-units), the volume and
diameters of a segmentation on a projection image with an uncorrected Imager
Pixel Spacing are labelled as sizes at the detector plane. An event announces
the new result. The user can also get the histogram of the referenced image
intensities in a segment.

## Saving

The user can save a segmentation as a DICOM SEG, RTSTRUCT or Surface
Segmentation file. The file:

- references the study, series and images of the segmented image,
- is a new SOP instance at each save,
- has dwv equipment tags by default. The user can overwrite these, and any
  other tag, with extra tags.

### DICOM SEG

A `BINARY` segmentation, with one frame per segment and slice with data.
Overlapping voxels are kept. Each frame references the image of its slice,
with its frame number for a multi-frame image. The referenced series lists
each referenced image once. A segment with a non `MANUAL` algorithm type
but no algorithm name (required by the standard) is written without it,
with a warning.

### DICOM RTSTRUCT

Each segment is an ROI of closed planar contours (one or more per slice) in
patient coordinates. The contours go around the voxels, so loading the file
gives back the same mask. An ROI with holes is written as `CLOSEDPLANAR_XOR`,
otherwise as `CLOSED_PLANAR`. Each contour references the image of its slice,
with its frame number for a multi-frame image. The referenced series lists
each referenced image once, with its frame numbers for a multi-frame image.

### DICOM Surface Segmentation

A
[Surface Segmentation](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.57.html)
(it can be saved, not loaded):

- each connected region of a segment (voxels connected by a face, an edge
  or a corner) becomes one closed, manifold surface in patient coordinates.
  Unevenly spaced or tilted slices are supported. Voxels that only touch at
  an edge or a corner give several closed shells of the same surface,
- each segment keeps its description; its surfaces have the segment label as
  comment and the segment colour (or its grayscale display value, white by
  default),
- the patient, study and frame of reference come from the segmented image.
  All its images are referenced, and each surface references the images of
  its slices (a multi-frame instance once, with its frame numbers),
- the character set is UTF-8 if a text is not ASCII,
- the surface generation algorithm name and version are the
  `ManufacturerModelName` and `SoftwareVersions` extra tags, if given.

It differs from the standard, for existing readers: it has no Surface Points
Normals Sequence (type 2), and its segment items have a Segment Algorithm
Name. Options can make it:

- write the retired 16 bit Triangle Point Index List, for surfaces of at
  most 65535 points,
- modify each surface item before it is written.
