This page is part of the dwv [specifications](/tutorials/specifications) and
describes the dwv annotations: what they hold and how they are loaded from
and saved to DICOM Structured Report (SR) files. For drawing them, see the
[draw tools](/tutorials/tools-spec#draw-tools). For the parts of the DICOM
standard that are supported, see the DICOM
[conformance](/tutorials/conformance) page.

Summary:

1. [Annotations](#annotations): what an annotation is
1. [Annotation content](#annotation-content): shape, label, measures and
   other properties
1. [Image reference](#image-reference): the image an annotation is drawn on
1. [DICOM SR input](#dicom-sr-input): the SR formats that can be loaded
1. [DICOM SR output](#dicom-sr-output): how annotations are saved

## Annotations

An _annotation_ is a vector shape drawn on an image, with a label, measures
and quantifications. Annotations are either drawn by the user with the draw
tools or loaded from a DICOM SR file. They are displayed over the image they
reference, on the slice they were drawn on.

The annotations of a data set form an _annotation group_, which is saved as
one DICOM SR file.

Annotations differ from segmentations: a segmentation labels each voxel of an
image (a mask, loaded from or saved to DICOM SEG or RTSTRUCT, see the
[input/output specification](/tutorials/io-spec)), an annotation is a vector
shape.

The SR structure is based on the 'DICOM SR for communicating planar
annotations' document from David A. Clunie
([ref](https://docs.google.com/document/d/1bR6m7foTCzofoZKeIRN5YreBrkjgMcBfNA7r9wXEGR4/edit?tab=t.0)).

## Annotation content

### Shape

An annotation has one shape, or none. The shapes are saved as DICOM SR
spatial coordinates of the following `Graphic Type` ((0070,0023), see
[part03/sect_C.18.6](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.18.6.html#sect_C.18.6.1.2)):

| Shape | Graphic Type |
| --- | --- |
| Arrow | POINT for its head, its tail as an extra point |
| Bidimensional | two POLYLINEs of 2 points: the long axis and the short axis |
| Circle | CIRCLE |
| Ellipse | ELLIPSE |
| Protractor | open POLYLINE of 3 points |
| Rectangle | closed POLYLINE of 5 points forming 4 perpendicular sides |
| Ruler | open POLYLINE of 2 points |
| ROI (Region Of Interest) | closed POLYLINE, other than a rectangle |

- A _closed_ POLYLINE has the same first and last point.
- Only ellipses aligned with the image axes are supported: a loaded rotated
  ellipse is approximated with an axis aligned one.
- An annotation without shape only references its image.

### Properties

An annotation also has:

- a label, and the position of that label,
- a colour,
- measures, depending on its shape (see the
  [draw tools](/tutorials/tools-spec#draw-tools)): length, width, height,
  radius, long and short axis in millimetres, surface in square centimetres,
  angle in degrees,
- quantifications: the minimum, maximum, mean, median and standard deviation
  of the intensities covered by the shape. The 25th and 75th percentiles are
  displayed but not saved,
- extra meta data, as coded concept and value pairs,
- a tracking identifier and a tracking unique identifier.

## Image reference

An annotation references the image it was drawn on, which gives its slice
and, for data with multiple volumes, its time:

- for a single frame image: its SOP Instance UID,
- for a frame of a multi-frame image: its SOP Instance UID and the 1-based
  number of the frame (the frames share the SOP Instance UID).

When loading:

- a frame number given for a single frame image is ignored,
- an annotation on a multi-frame image without frame number is shown on its
  frame with the lowest number,
- if the loaded data repeats SOP Instance UIDs over slices (not DICOM
  conformant, for example after a faulty anonymisation), the annotation is
  shown on the first image with its UID. An annotation drawn on such data
  keeps the position and time where it was drawn.

### Non acquisition plane annotations

The user can draw annotations on a plane that is not the acquisition plane,
for example on a coronal view of an axial acquisition. Such annotations are
saved in patient coordinates, with the image they were drawn from and their
plane.

A loaded non acquisition plane annotation gets its shape once it is
associated to a view. An annotation can only be saved if its view is known:
otherwise it is skipped with a warning.

## DICOM SR input

The user can load annotations from DICOM SR files that follow:

- [TID 1500](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1500)
  "Measurement Report", the default format. The shape can be given as a
  measurement source, at the measurement group level or in patient
  coordinates (SCOORD3D),
- [TID 4100](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/sect_ChestCADSRIODTemplates.html#sect_TID_4100)
  "Chest CAD SR": loaded as a CAD report; its single image findings are
  loaded as annotations,
- the formats written by previous dwv versions:
  - dwv 0.35 to 0.37 (legacy): TID 1500 reports without header nor image
    library. Their 0-based frame numbers (dwv 0.34 to 0.37.0-beta.17) are
    corrected,
  - dwv 0.34 (deprecated): a 'Measurement Group' root without content
    template,
  - dwv up to 0.38.0-beta.2: the frame number written for data with a time
    dimension (the time index plus one) gives the annotation time and, for a
    multi-frame image, the annotation is shown on the frame with the lowest
    number of that volume.

## DICOM SR output

The user can save annotations as a DICOM SR file following the
[TID 1500](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1500)
"Measurement Report" template, with:

- a header: language, dwv as device observer and the procedure reported,
- an image library with the referenced images,
- one measurement group per annotation, holding its shape, label, measures,
  quantifications, meta data and image reference.

The SOP class is
[Comprehensive SR](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.35.3.html),
or
[Comprehensive 3D SR](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.35.13.html)
when the file holds a non acquisition plane annotation.

The properties without DICOM equivalent (colour, label position, arrow tail,
plane of a non acquisition plane annotation) are saved with local codes of the
`99DWV` coding scheme: other viewers may ignore them.

A CAD report can also be saved following the
[TID 4100](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/sect_ChestCADSRIODTemplates.html#sect_TID_4100)
"Chest CAD SR" template.
