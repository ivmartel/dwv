This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv view creation. It implements the
[image display](/tutorials/display-spec#image-display) part of the
[display specification](/tutorials/display-spec).

Summary:

- [View creation](#view-creation)

## View creation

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
