This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv annotations.

Summary:

- [Annotations and masks](#annotations-and-masks)
- [DICOM SR](#dicom-sr)
  - [Shapes](#shapes)
  - [TID 1500 format](#tid-1500-format)
  - [DWV 0.35 to 0.37 format (legacy)](#dwv-035-to-037-format-legacy)
  - [DWV 0.34 format (deprecated)](#dwv-034-format-deprecated)

## Annotations and masks

dwv has two parallel models, both stored alongside regular pixel data in
{@link DicomData}:

- **Masks** (DICOM SEG or RTSTRUCT, stored in `DicomData.image`): one label
  per voxel in a {@link MaskImage}. It extends {@link Image} and holds the
  segment aware behaviour: per segment and per slice bookkeeping, brush
  offset editing, per segment volume, centroid and diameter labeling. Its
  segment list (number, colour, name) is managed by the
  {@link MaskSegmentHelper}, which does *not* touch pixels itself: pixel
  edits go through undoable commands. A `MaskImage` owns a
  {@link SegmentCollection} (per segment ROI slice buffers) and an
  {@link ImageContour} for outline style rendering. See
  [segmentations](/tutorials/segmentation-arch).
- **Annotations** (DICOM SR or drawing tools, stored in
  `DicomData.annotationGroup`): vector {@link Annotation}s grouped in an
  {@link AnnotationGroup}, rendered ([DWV-REQ-UI-02-005](/tutorials/user-stories#dwv-req-ui-02-005-display-annotations)) by the {@link DrawLayer} using
  [Konva](https://konvajs.org/).

## DICOM SR

Annotations are read from ([DWV-REQ-IO-06-003](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations)) and written to ([DWV-REQ-IO-05-005](/tutorials/user-stories#dwv-req-io-05-005-write-dicom-sr-annotations))
DICOM SR by the
{@link AnnotationGroupFactory} (`create` and `toDicom`). The SR structure
is based on the 'DICOM SR for communicating planar annotations' document
from David A. Clunie
([ref](https://docs.google.com/document/d/1bR6m7foTCzofoZKeIRN5YreBrkjgMcBfNA7r9wXEGR4/edit?tab=t.0)).

Supported templates:

- [TID 1500](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1500)
  "Measurement Report": read and written, the default annotation format,
- [TID 4100](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/sect_ChestCADSRIODTemplates.html#sect_TID_4100)
  "Chest CAD SR": read and written as a `CADReport` (`createCADReport`
  and `toDicomCADReport`), its TID 4104 single image findings are read as
  annotations,
- the dwv 0.34 format: read only (deprecated, see below).

### Shapes

SCOORD items are translated according to their `Graphic Type` ((0070,0023)
see [part03/sect_C.18.6](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.18.6.html#sect_C.18.6.1.2)):

- Point -> {@link Point2D}, a second point is read as reference point (for
  ex an arrow tail)
- Multipoint: only used for dwv local reference points (see below)
- Polyline ->
  - {@link Line}: if open shape and 2 points
  - {@link Protractor}: if open shape and 3 points
  - {@link BidimensionalLine}: if open shape and 4 points (long axis then
    short axis, written by dwv up to v0.37)
  - {@link Rectangle}: if closed shape with 5 points that form 4 perpendicular lines
  - {@link ROI}: if closed shape and not rectangle
- Circle -> {@link Circle}
- Ellipse -> {@link Ellipse}

Closed shapes are polylines that have the same point as first and last item
in their point list. A bidimensional line is written as two TID 300
measurements ('Long Axis' and 'Short Axis'), each inferred from a two point
polyline.

An annotation references the image it was drawn on with its SOP Instance
UID and, for a frame of a multi-frame instance, the 1-based
`Referenced Frame Number` of that frame: the frames of a multi-frame
instance share their UID, the frame number gives the annotation slice
(and time). Annotations on single frame instances have no frame number:
the UID gives their slice and time, a frame number read for them is
dropped. An annotation on a multi-frame instance without frame number
is located on its frame with the lowest number. The frame number is
written in the Referenced SOP Sequence item, as the
[Image Reference Macro](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.18.4.html#table_C.18.4-1)
defines it. dwv up to v0.38.0-beta.2 wrote it (and the
`Referenced Segment Number`) one level up, in the IMAGE content item:
when reading, it is taken from the Referenced SOP Sequence item and,
if not there, from the content item.

dwv up to v0.38.0-beta.2 wrote the time index plus one as frame number
for images with a time dimension, single or multi-frame, and no frame
number otherwise. When reading files from these versions, the value is
kept as the annotation `legacyTimeIndex`: it gives the annotation time
and, for a multi-frame instance, its frame is the one with the lowest
number in that volume (the slice was not saved).

The time index of an annotation (`Annotation.getTimeIndex()`) is set
when it is drawn, from the drawing position, or, for a read annotation,
from its referenced image when it is associated to a view.

The annotation plane origin (`Annotation.planeOrigin`, not saved) is
the origin of its referenced image. Data with SOP Instance UIDs
repeated over slices (not DICOM conformant, for example from a faulty
anonymiser) is loaded since slices are placed by position, but the
reference does not identify one image: a drawn annotation keeps the
origin and time of its drawing position, a read one is located on the
first image with its UID (its time is then the one of that image).

The SOP class is
[Comprehensive SR](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.35.3.html), or
[Comprehensive 3D SR](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_A.35.13.html)
when the content holds a SCOORD3D (see
[Non acquisition plane annotations](#non-acquisition-plane-annotations)).

### TID 1500 format

[TID 1500](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1500) is the root template for
a "Measurement Report". SR documents following TID 1500 include the root tag
(0040,A504) "Content Template Sequence" attribute containing an item with
(0008,0105) "Mapping Resource": "DCMR" and (0040,DB00) "Template Identifier":
"1500".

dwv writes:

- a header: the language (TID 1204), dwv as device observer (TID 1001) and
  the procedure reported,
- a [TID 1600](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1600) "Image Library" with
  one entry per referenced image,
- one "Imaging Measurements" container with one "Measurement Group" per
  annotation, each with the annotation `Tracking Identifier` and
  `Tracking Unique Identifier`. The group follows:
  - [TID 1410](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1410) "Planar ROI
    Measurements and Qualitative Evaluations" for regions (closed shapes,
    circles, ellipses) and points: an 'Image Region' SCOORD and its
    measurements. Pixel statistics (min, max, mean...) are written as an
    intensity measurement (CID 7180, for ex 'MR signal intensity', or
    'Attenuation Coefficient' for HU) with a `Derivation` modifier (TID
    1419),
  - [TID 1501](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_1501) "Measurement and
    Qualitative Evaluation Group" for open shapes (line, protractor,
    bidimensional line): [TID 300](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part16/chapter_A.html#sect_TID_300)
    measurements `INFERRED FROM` a 'Source of Measurement' SCOORD, or the
    SCOORD alone if there is no measurement. An annotation without shape
    only gets a 'Source of Measurement' IMAGE (TID 1501 row 10b),
- the annotation label as a `Short Label` TEXT and the annotation meta as
  `CONTAINS` TEXT or CODE items.

When reading, dwv also accepts the geometry from a group level SCOORD (TID
1501 row 10c) or a SCOORD3D, and the content written by dwv up to v0.37 (see
[DWV 0.35 to 0.37 format](#dwv-035-to-037-format-legacy)).

#### DWV local codes

Annotation properties that have no DICOM equivalent use local codes of the
`99DWV` coding scheme (declared in the "Coding Scheme Identification
Sequence" (0008,0110) of the written file, see `DwvCodes` in
`src/dicom/dicomCode.js`):

- `COLOUR`: the annotation colour as a `HAS CONCEPT MOD` TEXT,
- `LABEL_POSITION`: the label position as a `HAS PROPERTIES` SCOORD (or
  SCOORD3D) POINT child of the `Short Label`,
- `REFERENCE_POINTS`: extra shape points (for ex an arrow tail) as a
  SCOORD (or SCOORD3D) MULTIPOINT,
- `PLANE_POINTS`: the plane of an annotation on a non acquisition plane,
- `PIXEL_VALUE`: the intensity measured property of pixel statistics when
  no CID 7180 concept fits the referenced image.

#### Non acquisition plane annotations

Annotations drawn on a plane that is not the acquisition plane (for ex
a coronal view of an axial acquisition) cannot be written as a SCOORD
selected from an image: their geometry is written in patient coordinates as
a SCOORD3D (which has no `SELECTED FROM` child) with the referenced frame of
reference. The group then also contains:

- the source image as a 'Source of Measurement' IMAGE, to get the image (and
  its time point) before the annotation is set on a view,
- the `PLANE_POINTS` TEXT: the plane origin and cosines as nine comma
  separated values.

When read, the SCOORD3D geometry is kept as the annotation
`patientGeometry`: it gets a math shape once the annotation is set on a
view. Such an annotation can only be written if its view is known (to
convert plane positions to patient positions), otherwise it is skipped with
a warning.

#### Example

Example DICOM SR file written by the current dwv version with a ruler with a moved label,
a rectangle with pixel statistics on an MR image and a ruler drawn on
a coronal plane (hence a Comprehensive 3D SR):

```bash
CONTAINER: (126000, DCM, 'Imaging Measurement Report') = SEPARATE
- (HAS CONCEPT MOD) CODE: (121049, DCM, 'Language of Content Item and Descendants') = (en-US, RFC5646, 'English, United States')
- (HAS OBS CONTEXT) CODE: (121005, DCM, 'Observer Type') = (121007, DCM, 'Device')
- (HAS OBS CONTEXT) UIDREF: (121012, DCM, 'Device Observer UID') = 1.2.826.0.1.3680043.9.7278.1.0.38.0.99.1
- (HAS OBS CONTEXT) TEXT: (121013, DCM, 'Device Observer Name') = dwv
- (HAS CONCEPT MOD) CODE: (121058, DCM, 'Procedure reported') = (363679005, SCT, 'Imaging procedure')
- (CONTAINS) CONTAINER: (111028, DCM, 'Image Library') = SEPARATE
  - (CONTAINS) CONTAINER: (126200, DCM, 'Image Library Group') = SEPARATE
    - (CONTAINS) IMAGE:  = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
- (CONTAINS) CONTAINER: (126010, DCM, 'Imaging Measurements') = SEPARATE
  - (CONTAINS) CONTAINER: (125007, DCM, 'Measurement Group') = SEPARATE
    - (HAS OBS CONTEXT) TEXT: (112039, DCM, 'Tracking Identifier') = clvovj8vyt5
    - (HAS OBS CONTEXT) UIDREF: (112040, DCM, 'Tracking Unique Identifier') = 1.2.826.0.1.3680043.9.7278.1.841149799107105110.20250407161832.1
    - (CONTAINS) NUM: (410668003, SCT, 'Length') = 4.03 (mm, UCUM, 'millimeter')
      - (INFERRED FROM) SCOORD: (121112, DCM, 'Source of Measurement') = POLYLINE {3.9100000858306885,5.849999904632568,7.940000057220459,5.849999904632568}
        - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (CONTAINS) TEXT: (125309, DCM, 'Short Label') = {length}
      - (HAS PROPERTIES) SCOORD: (LABEL_POSITION, 99DWV, 'Label position') = POINT {7.099999904632568,20.510000228881836}
        - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (HAS CONCEPT MOD) TEXT: (COLOUR, 99DWV, 'Colour') = #ffff80
  - (CONTAINS) CONTAINER: (125007, DCM, 'Measurement Group') = SEPARATE
    - (HAS OBS CONTEXT) TEXT: (112039, DCM, 'Tracking Identifier') = zev6p8rale
    - (HAS OBS CONTEXT) UIDREF: (112040, DCM, 'Tracking Unique Identifier') = 1.2.826.0.1.3680043.9.7278.1.841149799107105110.20250407161846.2
    - (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {10,10,10,18,20,18,20,10,10,10}
      - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (CONTAINS) NUM: (42798000, SCT, 'Area') = 0.8 (cm2, UCUM, 'square centimeter')
    - (CONTAINS) NUM: (110852, DCM, 'MR signal intensity') = 196.91 (1, UCUM, 'no units')
      - (HAS CONCEPT MOD) CODE: (121401, DCM, 'Derivation') = (373098007, SCT, 'Mean')
    - (CONTAINS) NUM: (110852, DCM, 'MR signal intensity') = 5 (1, UCUM, 'no units')
      - (HAS CONCEPT MOD) CODE: (121401, DCM, 'Derivation') = (255605001, SCT, 'Minimum')
    - (CONTAINS) NUM: (110852, DCM, 'MR signal intensity') = 453 (1, UCUM, 'no units')
      - (HAS CONCEPT MOD) CODE: (121401, DCM, 'Derivation') = (56851009, SCT, 'Maximum')
    - (CONTAINS) TEXT: (125309, DCM, 'Short Label') = {surface}
    - (HAS CONCEPT MOD) TEXT: (COLOUR, 99DWV, 'Colour') = #ffa348
  - (CONTAINS) CONTAINER: (125007, DCM, 'Measurement Group') = SEPARATE
    - (HAS OBS CONTEXT) TEXT: (112039, DCM, 'Tracking Identifier') = k2xd9q0s1m
    - (HAS OBS CONTEXT) UIDREF: (112040, DCM, 'Tracking Unique Identifier') = 1.2.826.0.1.3680043.9.7278.1.841149799107105110.20250407161900.3
    - (CONTAINS) NUM: (410668003, SCT, 'Length') = 4 (mm, UCUM, 'millimeter')
      - (INFERRED FROM) SCOORD3D: (121112, DCM, 'Source of Measurement') = POLYLINE {0,-10,0,4,-10,0}
    - (CONTAINS) IMAGE: (121112, DCM, 'Source of Measurement') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (CONTAINS) TEXT: (PLANE_POINTS, 99DWV, 'Plane points') = 0,-10,0,1,0,0,0,0,-1
    - (HAS CONCEPT MOD) TEXT: (COLOUR, 99DWV, 'Colour') = #ed333b
```

### DWV 0.35 to 0.37 format (legacy)

dwv 0.35 to 0.37 wrote TID 1500 reports without header nor image library,
with only TID 1410 measurement groups, the label and colour as
`HAS CONCEPT MOD` items (colour with the `(718499004, SCT, 'Color')` code),
the label position as a DCM 'Reference Points' SCOORD and the plane of non
acquisition plane annotations as a 'Reference Geometry' SCOORD3D. This
format is still read.

Referenced frame numbers written by dwv 0.34 to 0.37.0-beta.17 were 0-based
(instead of 1-based), they are corrected when read.

```bash
CONTAINER: (126000, DCM, 'Imaging Measurement Report') = SEPARATE
- (CONTAINS) CONTAINER: (126010, DCM, 'Imaging Measurements') = SEPARATE
  - (CONTAINS) CONTAINER: (125007, DCM, 'Measurement Group') = SEPARATE
    - (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {3.9113924503326416,5.8481011390686035,7.936708927154541,5.8481011390686035}
      - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (HAS OBS CONTEXT) TEXT: (112039, DCM, 'Tracking Identifier') = clvovj8vyt5
    - (HAS OBS CONTEXT) UIDREF: (112040, DCM, 'Tracking Unique Identifier') = 1.2.826.0.1.3680043.9.7278.1.841149799107105110.20250407161832.1
    - (HAS CONCEPT MOD) TEXT: (125309, DCM, 'Short Label') = {length}
    - (HAS CONCEPT MOD) TEXT: (718499004, SCT, 'Color') = #ffff80
    - (CONTAINS) NUM: (410668003, SCT, 'Length') = 4.025316455696 (mm, UCUM, 'Millimeter')
    - (CONTAINS) CODE: (111701, DCM, 'Processing type') = (123109, DCM, 'Manual Processing')
  - (CONTAINS) CONTAINER: (125007, DCM, 'Measurement Group') = SEPARATE
    - (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {15.98734188079834,5.8481011390686035,20.012659072875977,5.8481011390686035}
      - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (HAS OBS CONTEXT) TEXT: (112039, DCM, 'Tracking Identifier') = zev6p8rale
    - (HAS OBS CONTEXT) UIDREF: (112040, DCM, 'Tracking Unique Identifier') = 1.2.826.0.1.3680043.9.7278.1.841149799107105110.20250407161846.2
    - (HAS CONCEPT MOD) TEXT: (125309, DCM, 'Short Label') = {length}
    - (HAS CONCEPT MOD) TEXT: (718499004, SCT, 'Color') = #ffa348
    - (CONTAINS) NUM: (410668003, SCT, 'Length') = 4.025316455696 (mm, UCUM, 'Millimeter')
    - (CONTAINS) CODE: (111701, DCM, 'Processing type') = (123109, DCM, 'Manual Processing')
  - (CONTAINS) CONTAINER: (125007, DCM, 'Measurement Group') = SEPARATE
    - (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {15.98734188079834,18,20.012659072875977,18}
      - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (HAS OBS CONTEXT) TEXT: (112039, DCM, 'Tracking Identifier') = 0kk336h6bglr
    - (HAS OBS CONTEXT) UIDREF: (112040, DCM, 'Tracking Unique Identifier') = 1.2.826.0.1.3680043.9.7278.1.841149799107105110.20250407161900.3
    - (HAS CONCEPT MOD) TEXT: (125309, DCM, 'Short Label') = {length}
      - (HAS PROPERTIES) SCOORD: (122438, DCM, 'Reference Points') = POINT {7.101265907287598,20.506328582763672}
        - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.2.826.0.1.3680043.9.7278.1.83798073110115.20240516075655.3.6 (class: 1.2.840.10008.5.1.4.1.1.4)
    - (HAS CONCEPT MOD) TEXT: (718499004, SCT, 'Color') = #ed333b
    - (CONTAINS) NUM: (410668003, SCT, 'Length') = 4.025316455696 (mm, UCUM, 'Millimeter')
    - (CONTAINS) CODE: (111701, DCM, 'Processing type') = (123109, DCM, 'Manual Processing')
```

Example DICOM SR file following the DWV 0.35 to 0.37 format with 3 rulers.

### DWV 0.34 format (deprecated)

dwv 0.34 wrote a 'Measurement Group' root without content template. This
format is still read.

```bash
CONTAINER: (125007, DCM, 'Measurement Group') =
- (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {34.10658264160156,117.9686508178711,34.10658264160156,151.67398071289062,70.21943664550781,151.67398071289062,70.21943664550781,117.9686508178711,34.10658264160156,117.9686508178711}
  - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.3.12.2.1107.5.2.32.35162.2012021516012434416358178 (class: )
  - (HAS PROPERTIES) UIDREF: (112039, DCM, 'Tracking Identifier') = kfszhdxf288
  - (HAS PROPERTIES) TEXT: (125309, DCM, 'Short label') = {surface}
  - (HAS PROPERTIES) TEXT: (718499004, SCT, 'Color') = #ed333b
  - (CONTAINS) NUM: (103355008, SCT, 'Width') = 36.11285266457679 (mm, UCUM, 'Millimeter')
  - (CONTAINS) NUM: (121207, DCM, 'Height') = 33.70532915360501 (mm, UCUM, 'Millimeter')
  - (CONTAINS) NUM: (42798000, SCT, 'Area') = 12.171955857352025 (cm2, UCUM, 'Square centimeter')
  - (CONTAINS) NUM: (113051, DCM, 'Pixel by pixel Minimum') = 5 (1, UCUM, 'No units')
  - (CONTAINS) NUM: (113048, DCM, 'Pixel by pixel Maximum') = 453 (1, UCUM, 'No units')
  - (CONTAINS) NUM: (113049, DCM, 'Pixel by pixel mean') = 196.90849673202615 (1, UCUM, 'No units')
- (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {63.487998962402344,111.10399627685547,63.487998962402344,158.20799255371094,117.76000213623047,158.20799255371094,117.76000213623047,111.10399627685547,63.487998962402344,111.10399627685547}
  - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.3.12.2.1107.5.2.32.35162.2012021516012434416358178 (class: )
  - (HAS PROPERTIES) UIDREF: (112039, DCM, 'Tracking Identifier') = lldc837468f
  - (HAS PROPERTIES) TEXT: (125309, DCM, 'Short label') = {surface}
  - (HAS PROPERTIES) TEXT: (718499004, SCT, 'Color') = #ff7800
  - (HAS PROPERTIES) SCOORD3D: (128773, DCM, 'Reference Geometry') = MULTIPOINT {52.94638442993164,-73.748046875,108.52542114257812,-1,0,0,0,0,-1}
  - (CONTAINS) NUM: (103355008, SCT, 'Width') = 54.272000000000006 (mm, UCUM, 'Millimeter')
  - (CONTAINS) NUM: (121207, DCM, 'Height') = 47.10400000000001 (mm, UCUM, 'Millimeter')
  - (CONTAINS) NUM: (42798000, SCT, 'Area') = 25.56428288000001 (cm2, UCUM, 'Square centimeter')
  - (CONTAINS) NUM: (113051, DCM, 'Pixel by pixel Minimum') = 4 (1, UCUM, 'No units')
  - (CONTAINS) NUM: (113048, DCM, 'Pixel by pixel Maximum') = 597 (1, UCUM, 'No units')
  - (CONTAINS) NUM: (113049, DCM, 'Pixel by pixel mean') = 166.2642166344294 (1, UCUM, 'No units')
- (CONTAINS) SCOORD: (111030, DCM, 'Image Region') = POLYLINE {66.55999755859375,28.15999984741211,66.55999755859375,70.14399719238281,114.68800354003906,70.14399719238281,114.68800354003906,28.15999984741211,66.55999755859375,28.15999984741211}
  - (SELECTED FROM) IMAGE: (121324, DCM, 'Source Image') = 1.3.12.2.1107.5.2.32.35162.2012021516012434416358178 (class: )
  - (HAS PROPERTIES) UIDREF: (112039, DCM, 'Tracking Identifier') = 1qe1r1zue8o
  - (HAS PROPERTIES) TEXT: (125309, DCM, 'Short label') = {surface}
  - (HAS PROPERTIES) TEXT: (718499004, SCT, 'Color') = #33d17a
  - (HAS PROPERTIES) SCOORD3D: (128773, DCM, 'Reference Geometry') = MULTIPOINT {61.11238098144531,-151.4111328125,-13.127891540527344,-1,0,0,0,1,0}
  - (CONTAINS) NUM: (103355008, SCT, 'Width') = 48.128 (mm, UCUM, 'Millimeter')
  - (CONTAINS) NUM: (121207, DCM, 'Height') = 41.983999999999995 (mm, UCUM, 'Millimeter')
  - (CONTAINS) NUM: (42798000, SCT, 'Area') = 20.206059519999997 (cm2, UCUM, 'Square centimeter')
  - (CONTAINS) NUM: (113051, DCM, 'Pixel by pixel Minimum') = 3 (1, UCUM, 'No units')
  - (CONTAINS) NUM: (113048, DCM, 'Pixel by pixel Maximum') = 477 (1, UCUM, 'No units')
  - (CONTAINS) NUM: (113049, DCM, 'Pixel by pixel mean') = 125.14930555555556 (1, UCUM, 'No units')
```

Example DICOM SR file following the DWV 0.34 format with 3 rectangles: 1 on the acquisition plane and 2 on other planes. The `Reference Geometry` code is used to position annotations that are not on the acquisition plane.
