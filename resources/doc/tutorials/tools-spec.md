This page is part of the dwv [specifications](/tutorials/specifications) and
describes the dwv tools.

A _tool_ is an interaction mode that transforms user input (mouse, touch or
keyboard) on a view into changes of the displayed data or of its annotations.
A _view_ is the display of an image (or part of it) in an HTML `<canvas>`
element.

Summary:

1. [View tools](#view-tools): change the display of the image
1. [Filters](#filters): change the image itself
1. [Draw tools](#draw-tools): draw annotations on the image

## View tools

The view tools change how the image is displayed, not the image data. Each
change fires a display change event.

| Tool | Mouse | Touch | Effect |
| --- | --- | --- | --- |
| Window/level | left click drag up/down | one touch drag up/down | changes the window |
| | left click drag left/right | one touch drag left/right | changes the level |
| | double left click | double touch | centres the window/level on the clicked intensity |
| | left click | touch | shows the position and intensity |
| Slice scroll | left click drag up/down | one touch drag up/down | changes the scroll index |
| | mouse wheel | | changes the scroll index |
| Zoom/pan | left click drag | one touch drag | pans |
| | mouse scroll | pinch | zooms |
| Opacity | left click drag | one touch drag | changes the opacity |

The user can reset the window/level and the zoom/pan to their original
values.

### Multi-volume data

For data with multiple volumes, the slice scroll tool also changes the
displayed volume, keeping the current position in the volume:

| Mouse | Touch | Effect |
| --- | --- | --- |
| left click drag left/right | one touch drag left/right | changes the volume |
| mouse wheel, when the data cannot be scrolled (single slice) | | changes the volume |

### Window/level presets

These window/level presets are available:

- the ones defined in the DICOM data,
- 'minmax', calculated from the image intensities,
- default ones depending on the data modality, which the embedding
  application can override.

Only CT data has default presets:

| Name | Window center | Window width |
| --- | --- | --- |
| mediastinum | 40 | 400 |
| lung | -500 | 1500 |
| bone | 500 | 2000 |
| brain | 40 | 80 |
| head | 90 | 350 |

## Filters

The user can filter the image with:

- a thresholding filter,
- a contrast enhancement filter,
- a contour extraction filter.

## Draw tools

### Shapes

The user can draw these shapes on the displayed data. Except for the circle
and ellipse, each shape is defined by anchor points that the user can move,
and every shape can be moved in its entirety.

| Shape | Defined by | Measures | Quantifications |
| --- | --- | --- | --- |
| Arrow | two anchor points, at the extremities | none | none |
| Circle | a center and a radius | radius, surface | intensity statistics |
| Ellipse | a center and two radiuses | radius a, radius b, surface | intensity statistics |
| Free hand | multiple anchor points, not closed | none | none |
| Protractor | three anchor points | angle between its two lines | none |
| Rectangle | four anchor points, at the extremities | width, height, surface | intensity statistics |
| Ruler | two anchor points, at the extremities | length | none |
| ROI (Region Of Interest) | multiple anchor points, closed | none | none |

- The circle and ellipse center changes when moving the shape, their radiuses
  via control points on the shape.
- _Intensity statistics_ are the minimum, maximum, mean, standard deviation,
  median, 25th and 75th percentiles of the intensities covered by the shape.
- A label can be associated with the arrow, circle and ellipse shapes.

### Measure units

Lengths are in millimetres (mm) and surfaces in square centimetres (cm²)
when the image has a pixel spacing, and in pixels otherwise.

On a projection image (for ex X-ray) whose spacing only comes from the
Imager Pixel Spacing (0018,1164), with no magnification factor or source
distances to correct it, the measures are the sizes at the detector plane,
not in the patient, see
[C.8.11.4](https://dicom.nema.org/medical/dicom/2024a/output/chtml/part03/sect_C.8.11.4.html).
Their units are labelled 'mm (detector)' and 'cm² (detector)'.

### Delete and undo/redo

The user can delete a drawn shape.

The user can undo and redo all the draw actions with `CTRL-Z` and `CTRL-Y`,
or with dedicated buttons on touch enabled devices. The actions are: anchor
move, shape move, shape creation and shape deletion.

### Guided drawing

The user can also draw a region of interest guided by the image:

- **Livewire**: the contour follows the image edges, see
  [livewire segmentation technique](https://en.wikipedia.org/wiki/Livewire_Segmentation_Technique).
- **Floodfill**: the region grows from a clicked point, see
  [floodfill](https://en.wikipedia.org/wiki/Flood_fill).
