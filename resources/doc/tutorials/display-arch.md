This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv display: the layering mechanism and the view creation. It
implements the [display specification](/tutorials/display-spec).

Summary:

- [View config](#view-config)
- [Layers](#layers)
- [Views synchronisation](#views-synchronisation)
- [View creation](#view-creation)
- [Rendering](#rendering)

## View config

The library uses a `dataId` indexed list of view configurations ({@link ViewConfig}) mainly to provide the `divId` of the HTML element where to generate the canvas associated to dicom data. It also allows to set window/level, colour map, orientation and opacity. The `*` allows to use the same configuration for all data. The `App` class provides various methods to manipulate the 'DataViewConfig'.

## Layers

![classes-layers](classes-layers.png)

The first level is the {@link Stage}, this class handles a list of {@link LayerGroup} for optional synchronisation. A layerGroup is
a group of layers associated to an HTML element, for now of type `View` ({@link ViewLayer}) or `Draw` ({@link DrawLayer}). The configuration of the stage
is done at the creation of the app. See [app::init]{@link App#init} method for details. Each layer class will
create its own HTML div with an id created by {@link getLayerDivId}. Layers
will typically contain a HTML canvas to display its content. Use the {@link getLayerDetailsFromEvent} method to extract the layer details from an event generated from a layer canvas.
You can then access the layer group object via the app `getLayerGroupByDivId` method.

A layer group can also have an optional `InfoLayer` (overlay text, see
`src/gui/infoData.js`). The {@link StageController} owns the stage, it
builds the layers at render time.

![classes-layers-view](classes-layers-view.png)

The View class contains a 2D view of the image that could be 3D + t. Layers follow the [model-view-controller](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93controller) (MVC) design. In the view case, the model is the View, the view the ViewLayer and the controller the ViewController.

![classes-layers-draw](classes-layers-draw.png)

In the case of the draw, the model is the {@link AnnotationGroup}, the view is the DrawLayer and the controller is the DrawController.
The shape will use the ViewController for quantification when it needs to access the underlying pixel values.

## Views synchronisation

This part implements the
[views synchronisation](/tutorials/display-spec#views-synchronisation) part
of the display specification.

The binders (`src/gui/binders.js`, listed in `binderList`) synchronise the
display properties across the layer groups of the {@link Stage}, for example
the axial, coronal and sagittal MPR views. They are set with the `binders`
app option or the `StageController::setBinders` method
(`App::setLayerGroupsBinders` takes binder names). Each binder listens to one
layer group event and applies its value to the other layer groups; the stage
removes the binder listeners of the target while it applies the value, so that
the change does not bounce back:

- `WindowLevelBinder` (`wlchange`, [DWV-REQ-UI-04-001](/tutorials/user-stories#dwv-req-ui-04-001-views-windowlevel-synchronisation)):
  uses the preset name when the target has it, the raw values otherwise;
- `PositionBinder` (`positionchange`, [DWV-REQ-UI-04-002](/tutorials/user-stories#dwv-req-ui-04-002-views-position-synchronisation)):
  for other data, it uses the base view layer of the target and
  `ViewController::canSyncVolume` (see
  [multi-volume data](/tutorials/io-arch#multi-volume-data)) to decide whether
  the volume follows;
- `ZoomBinder` (`zoomchange`) and `OffsetBinder` (`offsetchange`)
  ([DWV-REQ-UI-04-003](/tutorials/user-stories#dwv-req-ui-04-003-views-zoompan-synchronisation)):
  act on the whole layer group;
- `OpacityBinder` (`opacitychange`, [DWV-REQ-UI-04-004](/tutorials/user-stories#dwv-req-ui-04-004-views-opacity-synchronisation)):
  skips the base view layer;
- `ColourMapBinder` (`colourmapchange`, [DWV-REQ-UI-04-005](/tutorials/user-stories#dwv-req-ui-04-005-views-colour-map-synchronisation));
- `MaskViewBinder` (`maskviewchange`, [DWV-REQ-UI-04-006](/tutorials/user-stories#dwv-req-ui-04-006-views-segmentation-display-synchronisation)).

Except for zoom and pan, the binders only act on the view layers of the event
data (`getViewLayersByDataId`).

Binders are listed by name in the exported `binderList`, the same named
registry approach as the tools (see [tools](/tutorials/tools-arch#tools)).

## View creation

This part implements the
[image display](/tutorials/display-spec#image-display) part of the display
specification.

The view creation ([DWV-REQ-UI-02-001](/tutorials/user-stories#dwv-req-ui-02-001-display-image)) is triggered when calling the `app.render` method. It can also be triggered
when the app receives a `loaditem` event if the application options contain a true `viewOnFirstLoadItem`.

The library uses a series of steps and LookUp Tables (LUT) to convert the file data into the
canvas array data:

1. Extract the data from the recreated 3D volume using position and orientation ([DWV-REQ-UI-02-002](/tutorials/user-stories#dwv-req-ui-02-002-image-reorientation))
   and abstracted following the [iterator pattern](https://en.wikipedia.org/wiki/Iterator_pattern)
   (see {@link getSliceIterator} in `image/iterator.js`)
1. Apply the Modality LUT ([DWV-REQ-UI-02-006](/tutorials/user-stories#dwv-req-ui-02-006-intensity-rescale))
   (see {@link ModalityLut} in `image/modalityLut.js`); the
   {@link ImageFactory} includes the PET SUV factor ([DWV-REQ-UI-02-007](/tutorials/user-stories#dwv-req-ui-02-007-pet-suv)) in the rescale slope and
   intercept
1. Apply the VOI LUT ([DWV-REQ-UI-02-009](/tutorials/user-stories#dwv-req-ui-02-009-voi-lut-function))
   (see {@link WindowLut} in `image/windowLut.js`, and `VoiLut` in
   `image/voiLut.js` for the VOI LUT functions)
1. Apply the colour map ([DWV-REQ-UI-02-010](/tutorials/user-stories#dwv-req-ui-02-010-colour-map))
   (see {@link ColourMap} in `image/luts.js`)
1. You now have the [canvas](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas) data!

![sequence-view-creation](sequence-view-creation.png)

*View generation sequence.*

All this is materialised in the `generateImageData*` functions called from the {@link View} class.

The {@link View} is created by the {@link ViewFactory} which wraps an
{@link Image} and sets its orientation and position, its {@link WindowLut},
colour map and window presets ([DWV-REQ-UI-02-008](/tutorials/user-stories#dwv-req-ui-02-008-initial-windowlevel), [DWV-REQ-UI-05-002](/tutorials/user-stories#dwv-req-ui-05-002-windowlevel-presets));
the modality presets come from `custom.wlPresets` when defined.
[View::generateImageData]{@link View#generateImageData} dispatches on the
image photometric interpretation to one of the pure pixel fill functions
`generateImageDataMonochrome`, `generateImageDataRgb`,
`generateImageDataYbrFull` or `generateImageDataPaletteColor` (each in its
own `src/image/view*.js` file, [DWV-REQ-UI-02-011](/tutorials/user-stories#dwv-req-ui-02-011-colour-images)). They use the {@link WindowLut} (=
{@link ModalityLut} + `VoiLut`) and a {@link ColourMap} to produce an
[ImageData](https://developer.mozilla.org/en-US/docs/Web/API/ImageData).
The {@link ViewLayer} draws it to a plain HTML5 canvas (2D context).

[View::generateImageData]{@link View#generateImageData} uses a
precomputed lookup table when it can: for integer data with a constant
rescale slope and intercept, the {@link WindowLut} holds one output value
per possible input value, computed when its VOI LUT is set. Otherwise (float
data, a slope and intercept that change per slice...) the values are
rescaled and windowed one by one. The {@link View} builds its window LUT
lazily (`#getCurrentWindowLut`): it creates it again only when the rescale
slope and intercept constancy or the data type changes (for ex after the
first slice of a volume is loaded), and only updates its VOI LUT when the
window level changes.

## Rendering

The {@link ViewLayer} only recomputes its image data when needed: a
`#needsDataUpdate` dirty flag is set when the content of the view changes:

- the view position (a change of the slice or frame),
- the window level, the colour map, the alpha function, the mask view or
  the segment highlight (events of its {@link View}),
- the image content, geometry or resampling (events of its {@link Image},
  `imagecontentchange`, `imagegeometrychange` and `imageresampled`, to
  which the {@link ViewController} subscribes the view layer).

[ViewLayer::draw]{@link ViewLayer#draw} regenerates the
[ImageData](https://developer.mozilla.org/en-US/docs/Web/API/ImageData)
only if the flag is set, and puts it on an offscreen canvas of the image
size. It then draws the offscreen canvas on the visible canvas with the
zoom and pan as a canvas transform: a zoom, pan or opacity change only
redraws, without going through the LUTs again.

The {@link DrawLayer} renders with [Konva](https://konvajs.org/): it
listens to the `annotationadd`, `annotationupdate` and `annotationremove`
events of its {@link AnnotationGroup} and adds, updates or removes the
matching Konva shape group (see
[shapes](/tutorials/tools-arch#shapes)).
