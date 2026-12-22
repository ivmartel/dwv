This page is part of the dwv [specifications](/tutorials/specifications) and
describes how dwv displays images.
For the parts of the DICOM standard that are supported, see the DICOM
[conformance](/tutorials/conformance) page.

A _view_ is the display of an image (or part of it) in an HTML `<canvas>`
element. Multiple views can display the same data, for example with different
orientations.

Summary:

1. [Integration](#integration): where the library runs
1. [Image display](#image-display): how the loaded data is shown
1. [Views synchronisation](#views-synchronisation): how linked views follow
   each other

## Integration

The library can be integrated in a web application. A browser without any
extension is sufficient to run it. The supported browsers are the last two
versions of the browsers that have more than 1% audience worldwide (at the
time of the dwv package creation).

## Image display

### Views

The user can generate a view of the loaded image data, either on request or
automatically once the first item of the data is loaded. The view is created
in a `<canvas>` HTML element inside an HTML element provided by the user (via
its `id`). It shows one slice of the image.

The user configures the views of each loaded data, or of all data at once:
the HTML element that holds the view, its orientation, its initial
window/level (values or preset name), its colour map and its opacity.

The user can decide which orientation the view uses: the acquisition
orientation, 'axial', 'coronal' or 'sagittal'. Axial uses `z` as main axis,
coronal uses `y` and sagittal uses `x`.

The user can load multiple data in a single HTML element. This results in
multiple `<canvas>` aligned with each other using the Image Position Patient
(0020,0032) of the data.

The user can display over the image it references:

- a segmentation (see the [segmentations](/tutorials/segmentation-spec)
  specification), aligned with the image, each segment with its colour. The
  user can show or hide each segment;
- annotations (see the [annotations](/tutorials/annotations-spec)
  specification), each on the slice it was drawn on, with its label, measures
  and quantifications.

### Intensities

The displayed intensities are the stored pixel values converted to physical
values with the Modality LUT, see
[C.11.1](http://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.11.html#sect_C.11.1):
`value = slope * stored + intercept`, using the Rescale Slope (0028,1053) and
Rescale Intercept (0028,1052). The slope and intercept can change from frame
to frame.

For PET (`PT` modality) monochrome images that are not secondary captures,
the values are converted to Standardized Uptake Values (SUV) when the data
allows it. When it does not, the image is displayed without the SUV
conversion and the load reports a warning.

### Window/level

The range of intensities to display is selected with a window (width and
level, or centre) applied with a VOI LUT function, see
[C.11.2](http://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.11.2.html):

- the VOI LUT Function (0028,1056) of the data: `LINEAR`, `LINEAR_EXACT` or
  `SIGMOID`;
- otherwise `LINEAR_EXACT` for floating point data and `LINEAR` for the
  others.

The initial window is the first one defined in the DICOM data, Window Center
(0028,1050) and Window Width (0028,1051), and otherwise the 'minmax' one that
covers the full intensity range of the image. The other available windows are
the [window/level presets](/tutorials/tools-spec#windowlevel-presets).

### Colours

Monochrome intensities are converted to colours with a colour map. The default
colour map is a grey scale, inverted (white for the minimum) for
`MONOCHROME1` images. The user can choose another colour map:

| Name | Description |
| --- | --- |
| `plain` | grey scale, black to white |
| `invPlain` | inverted grey scale, white to black |
| `rainbow` | rainbow |
| `hot` | black, red, yellow, white |
| `hot_iron` | DICOM Hot Iron palette |
| `pet` | DICOM PET palette |
| `hot_metal_blue` | DICOM Hot Metal Blue palette |
| `pet_20step` | DICOM PET 20 Step palette |

Colour images (`RGB`, `YBR`, `PALETTE COLOR`) are displayed with their own
colours: they are not affected by the window/level or the colour map.

## Views synchronisation

Views displayed in different HTML elements can be linked, for example the
axial, coronal and sagittal views of a multi-planar reconstruction (MPR). The
user decides which display properties are synchronised between the linked
views, none by default. A change made in one view, by a tool or through the
API, is then applied to the others:

- window/level: to the views of the same data, with the same preset when the
  target view has it, otherwise with the same window values;
- position: to all views; a view of a single slice keeps its slice. For
  multi-volume data, the volume of a view of other data follows when both
  data identify their volumes the same way and it has the displayed volume;
  otherwise it keeps its volume;
- zoom and pan: to all views;
- opacity: to the views of the same data that are displayed over another
  data;
- colour map: to the views of the same data;
- segmentation display (fill opacity and contour thickness): to the views of
  the same segmentation.
