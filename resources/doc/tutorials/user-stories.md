# User Stories

## Introduction
`dwv` is a DICOM Web Viewer library. Its user stories (requirements) split the [specifications](/tutorials/specifications) into items with an identifier, so that tests can refer to them. Each group follows a part of a specification page.

## io-in
Specification: [input](/tutorials/io-spec#input) (input/output specification).

Definitions:
- _HTML File_: represents file data typically obtained from the underlying file system. It is provided via an HTML input field with the 'file' type or via drag and drop (see W3C [FileAPI](https://www.w3.org/TR/FileAPI/)).
- _URL_: the data is accessed via a URL which resolves to data published on the same server as the application or on one that allows Cross-Origin Resource Sharing (CORS). A _discrete_ URL is a URL that represents a single file or medium. A _multipart_ URL represents a document that's comprised of multiple component parts (see wikipedia [MIME#Multipart_messages](https://en.wikipedia.org/wiki/MIME#Multipart_messages)).
- _ZIP_: archive file format that supports lossless data compression. A ZIP file may contain one or more files or directories that may have been compressed (see wikipedia [ZIP](<https://en.wikipedia.org/wiki/ZIP_(file_format)>)).

### DWV-REQ-IO-01-001 Load DICOM file(s)
The user can load DICOM data provided as one or multiple HTML File(s) representing DICOM files.

### DWV-REQ-IO-01-002 Load DICOM ZIP file
The user can load DICOM data provided as one HTML file representing a ZIP file containing one or multiple DICOM file(s).

### DWV-REQ-IO-02-001 Load DICOM discrete URL(s)
The user can load DICOM data provided as one or multiple discrete URL(s) representing DICOM files.

### DWV-REQ-IO-02-002 Load DICOM multipart URL
The user can load DICOM data provided as one multipart URL representing one or multiple DICOM file(s).

### DWV-REQ-IO-02-003 Load DICOM ZIP URL
The user can load DICOM data provided as one discrete URL representing a ZIP file containing one or multiple DICOM file(s).

### DWV-REQ-IO-02-004 Load DICOMDIR URL
The user can load DICOM data provided as one discrete URL representing a DICOMDIR file. A DICOMDIR file is a file containing references to one or multiple DICOM file(s).

### DWV-REQ-IO-02-005 Window location URL scheme
The user can load data from the window location using the `input` keyword. The scheme is:

`[dwv root]?input=[data url]`

The data url must be URI encoded if it includes special query parameters such as `&`, `?` and `/`. This can be done with the `encodeURIComponent` javascript function.

Multiple data can be loaded via a key/value pair mechanism on the data URL. The scheme is:

`[url root]?key0=value00&key0=value01&key1=value10`

The `[url root]` part can either be a query (`root?key=value`) or a direct link (`root/file.dcm`). If a key is repeated (`key0` in the example above), the URL will be split and resolve to the following list:
- `[url root]?key0=value00&key1=value10`
- `[url root]?key0=value01&key1=value10`

In the case of local files, the `[url root]` needs to contain the final `/`. The repeated key needs to be named `file` for file links (removes the question mark).

Parameters:
- `dwvReplaceMode`: replacement for the repeated key, the (default) value `key` keeping it. Example: `[dwv root]?input=[multiple urls]&dwvReplaceMode=void`
- `type`: the URL type, for now only `manifest` is accepted (see Data Manifest URL). Example: `[dwv root]?input=[manifest url]&type=manifest`

Note that the current URL size limit of modern browsers is around 2000 characters (see [ref](http://stackoverflow.com/questions/417142/what-is-the-maximum-length-of-a-url-in-different-browsers)).

### DWV-REQ-IO-02-006 Load Data Manifest URL
The user can load multiple data via an XML manifest file passed via the window location URL. The scheme is:

`[dwv root]?input=[manifest file]&type=manifest`

The manifest structure is the one used by the Weasis PACS connector of dcm4chee (see [link](http://www.dcm4che.org/confluence/display/WEA/How+to+launch+Weasis+from+any+environments) and [schema](https://github.com/nroduit/Weasis/blob/master/weasis-dicom/weasis-dicom-explorer/src/main/resources/config/wado_query.xsd)). The minimum information needed is:

```xml
<wado_query wadoURL="http://localhost:8080/wado">
  <Patient PatientID="VafMYPDf">
    <Study StudyInstanceUID="2.16.840.1.113669.632.20.1211.10000322126">
      <Series SeriesInstanceUID="1.3.12.2.1107.5.2.31.30222.6100606325120300005943">
        <Instance SOPInstanceUID="1.3.12.2.1107.5.2.31.30222.6100606325120300006058" />
        <Instance SOPInstanceUID="1.3.12.2.1107.5.2.31.30222.6100606325120300006176" />
      </Series>
    </Study>
  </Patient>
</wado_query>
```

Only the first series of the first study of the first patient will be loaded.

### DWV-REQ-IO-03-001 DICOM data load output
Once loaded, the user can programmatically access the loaded data: the image and its meta data. The meta data will follow the DICOM JSON model defined with the DICOM standard.

## io-events
Specification: [load events](/tutorials/io-spec#load-events) (input/output specification).

Events fired while loading data. A load ends with one of `load`, `error` or `abort`, always followed by `loadend`.

### DWV-REQ-IO-04-001 DICOM load start event
The user can listen to `loadstart` events. The event is fired when a load has started.

### DWV-REQ-IO-04-002 DICOM load progress event
The user can listen to `loadprogress` events. The event is fired periodically when a request receives more data.

### DWV-REQ-IO-04-003 DICOM load error event
The user can listen to `error` events. The event is fired when the load encountered an error.

### DWV-REQ-IO-04-004 DICOM load abort event
The user can listen to `abort` events. The event is fired when a load has been aborted.

### DWV-REQ-IO-04-005 DICOM load item event
The user can listen to `loaditem` events. The event is fired when a DICOM file has been successfully loaded.

### DWV-REQ-IO-04-006 DICOM load event
The user can listen to `load` events. The event is fired when all the DICOM files have been successfully loaded.

### DWV-REQ-IO-04-007 DICOM load end event
The user can listen to `loadend` events. The event is fired when a request has completed, whether successfully (after `load`) or unsuccessfully (after `abort` or `error`).

## io-out
Specification: [output](/tutorials/io-spec#output) (input/output specification).

Writing the loaded image and its meta data to a DICOM file, as is or anonymised.

### DWV-REQ-IO-05-001 Write DICOM file
The user can save image and meta data to a DICOM file.

### DWV-REQ-IO-05-002 Write anonymised DICOM file
The user can save image and anonymised meta data to a DICOM file.

## io-dicom-out
Specification: [DICOM output](/tutorials/io-spec#dicom-output) (input/output specification).

Writing segmentations and annotations to DICOM files: SEG, RTSTRUCT, Surface Segmentation and SR.

Note: for more details about which parts of the DICOM standard are supported, see the DICOM [conformance](../conformance/) page.

### DWV-REQ-IO-05-003 Write DICOM SEG
The user can save a segmentation as a DICOM Segmentation (SEG) file. The segmentation is saved as a binary segmentation that references the image it was created on: each frame references the image (and frame, for a multi-frame image) of its slice. Each segment keeps its number, label and colour.

### DWV-REQ-IO-05-004 Write DICOM RTSTRUCT
The user can save a segmentation as a DICOM RT Structure Set (RTSTRUCT) file. The segments are converted to closed planar contours (one or more per slice) that reference the image the segmentation was created on: each contour references the image (and frame, for a multi-frame image) of its slice. Each segment is saved as a Region Of Interest (ROI) that keeps its number, name and colour.

### DWV-REQ-IO-05-005 Write DICOM SR annotations
The user can save annotations as a DICOM Structured Report (SR) file following the TID 1500 Measurement Report template. Each annotation is saved with its shape, its label, its measures and quantifications, and a reference to the image it was drawn on.

### DWV-REQ-IO-05-006 Write DICOM Surface Segmentation
The user can save a segmentation as a DICOM Surface Segmentation file. Each connected region of a segment is converted to a closed triangulated surface, in the patient coordinates of the image the segmentation was created on, and the file references that image. Each segment keeps its number, label and colour.

## io-dicom-in
Specification: [DICOM input](/tutorials/io-spec#dicom-input) (input/output specification).

Support of the loaded DICOM content, whatever its source: file meta information, multi-volume data, segmentations and annotations.

Note: for more details about which parts of the DICOM standard are supported, see the DICOM [conformance](../conformance/) page.

### DWV-REQ-IO-06-001 Load DICOM SEG
The user can load a DICOM Segmentation (SEG) file. Once loaded, the user can access the segmentation as a mask image and its list of segments (number, label and colour).

### DWV-REQ-IO-06-002 Load DICOM RTSTRUCT
The user can load a DICOM RT Structure Set (RTSTRUCT) file. The image series referenced by the structure set must be loaded first. The contours of each Region Of Interest (ROI) are converted into a mask image aligned with the referenced image; each ROI becomes a segment (number, name and colour).

### DWV-REQ-IO-06-003 Load DICOM SR annotations
The user can load annotations from a DICOM Structured Report (SR) file following the TID 1500 Measurement Report template. Once loaded, the user can access the annotations: their shape, label, measures, quantifications and the image they reference.

### DWV-REQ-IO-07-001 Load DICOM multi-volume data
The user can load data that contains multiple volumes of the same geometry, for example a time series or a diffusion acquisition with multiple b-values. The data can be provided as multiple single-frame files or as one multi-frame file. The volumes are identified using DICOM tags such as Temporal Position Identifier, Temporal Position Index or Diffusion b-value. The embedding application can change the list of tags used.

### DWV-REQ-IO-08-001 Load DICOM without meta group length
The user can load a DICOM file whose File Meta Information does not contain the File Meta Information Group Length `(0002,0000)`, required by the standard but omitted by some devices.

## ui
Specification: [integration](/tutorials/display-spec#integration), [image display](/tutorials/display-spec#image-display) (display specification).

Definitions:
- _View_: the display of an image (or part of it) in an HTML `<canvas>` element. Multiple views can display the same data, for example with different orientations.

Integration of the library in a web application and display of the loaded data: views, intensities, window/level and colours.

### DWV-REQ-UI-01-001 Integration in web application
The library can be integrated in a web application, a browser without any extensions must be sufficient to run the application. The supported browsers are the last two versions of browsers that have more than 1% audience worldwide (at the time of the dwv package creation).

### DWV-REQ-UI-02-001 Display image
The user can generate a view of the image data according to properties set in the DICOM data. The image will be created in a `<canvas>` HTML element inside an HTML element provided by the user (via its `id`).

### DWV-REQ-UI-02-002 Image reorientation
The user can decide which orientation the displayed image should use: the acquisition orientation, 'axial', 'coronal' or 'sagittal'. Axial uses `z` as main axis, coronal uses `y` and sagittal uses `x`.

### DWV-REQ-UI-02-003 Image overlay
The user can load multiple data in a single HTML div. This will result in multiple HTML `<canvas>` aligned with each other by using the Image Position Patient DICOM tag.

### DWV-REQ-UI-02-004 Display segmentation
The user can display a segmentation (loaded from a DICOM SEG or RTSTRUCT file, or created by the user) over the image it references. The segmentation is aligned with the image and each segment is shown with its colour. The user can show or hide each segment.

### DWV-REQ-UI-02-005 Display annotations
The user can display annotations (loaded from a DICOM SR file or drawn by the user) over the image they reference. Each annotation is shown on the slice it was drawn on, with its label, measures and quantifications.

### DWV-REQ-UI-02-006 Intensity rescale
The displayed intensities are the stored pixel values converted with the Modality LUT: `value = slope * stored + intercept`, using the Rescale Slope (0028,1053) and Rescale Intercept (0028,1052), which can change from frame to frame.

### DWV-REQ-UI-02-007 PET SUV
For PET (`PT` modality) monochrome images that are not secondary captures, the displayed intensities are Standardized Uptake Values (SUV) when the data allows it. When it does not, the image is displayed without the SUV conversion and the load reports a warning.

### DWV-REQ-UI-02-008 Initial window/level
The initial window/level is the first one defined in the DICOM data (Window Center (0028,1050) and Window Width (0028,1051)), and otherwise the 'minmax' one that covers the full intensity range of the image.

### DWV-REQ-UI-02-009 VOI LUT function
The window/level is applied with the VOI LUT Function (0028,1056) of the data (`LINEAR`, `LINEAR_EXACT` or `SIGMOID`), otherwise with `LINEAR_EXACT` for floating point data and `LINEAR` for the others.

### DWV-REQ-UI-02-010 Colour map
Monochrome intensities are displayed with a grey scale colour map, inverted for `MONOCHROME1` images. The user can choose another colour map: `plain`, `invPlain`, `rainbow`, `hot`, `hot_iron`, `pet`, `hot_metal_blue` or `pet_20step`.

### DWV-REQ-UI-02-011 Colour images
Colour images (`RGB`, `YBR`, `PALETTE COLOR`) are displayed with their own colours: they are not affected by the window/level or the colour map.

## ui-events
Events fired when the display of an image changes, whatever the origin of the change: a tool, the API or a views synchronisation. Each event contains the changed values.

### DWV-REQ-UI-03-001 Window/level change event
The user can listen to `wlchange` events. The event is fired when the window/level of the displayed image has changed.

### DWV-REQ-UI-03-002 Position change event
The user can listen to `positionchange` events. The event is fired when the current position of the displayed image has changed.

### DWV-REQ-UI-03-003 Zoom/pan change events
The user can listen to `zoomchange` and `offsetchange` events. The `zoomchange` event is fired when the zoom of the displayed image has changed, the `offsetchange` one when its pan has changed.

### DWV-REQ-UI-03-004 Opacity change event
The user can listen to `opacitychange` events. The event is fired when the opacity of the displayed image has changed.

### DWV-REQ-UI-03-005 Volume change event
For multi-volume data, the user can listen to `positionchange` events when the displayed volume changes. The position in the volume is kept, only the volume index of the position changes.

## ui-sync
Specification: [views synchronisation](/tutorials/display-spec#views-synchronisation) (display specification).

Synchronisation of the display properties (window/level, position, zoom/pan, opacity, colour map, segmentation display) between different views.

### DWV-REQ-UI-04-001 Views window/level synchronisation
The user can decide to synchronise or not the window/level between different views of the same data.

### DWV-REQ-UI-04-002 Views position synchronisation
The user can decide to synchronise or not the position between different views.

### DWV-REQ-UI-04-003 Views zoom/pan synchronisation
The user can decide to synchronise or not the zoom/pan between different views.

### DWV-REQ-UI-04-004 Views opacity synchronisation
The user can decide to synchronise or not the opacity between different views of the same data.

### DWV-REQ-UI-04-005 Views colour map synchronisation
The user can decide to synchronise or not the colour map between different views of the same data.

### DWV-REQ-UI-04-006 Views segmentation display synchronisation
The user can decide to synchronise or not the segmentation display (fill opacity and contour thickness) between different views of the same segmentation.

## ui-tools
Specification: [view tools](/tutorials/tools-spec#view-tools), [filters](/tutorials/tools-spec#filters) (tools specification).

Definitions:
- _Tool_: an interaction mode that transforms user input (mouse, touch or keyboard) on a view into changes of the displayed data or of its annotations.

Tools to change the display of the image (window/level, position, zoom/pan, opacity) and to filter it.

### DWV-REQ-UI-05-001 Window/Level tool
The user can change the window/level of the displayed data via specific interaction on the image `<canvas>`:
- `left click drag up/down` or `one touch drag up/down` changes the window,
- `left click drag left/right` or `one touch drag left/right` changes the level,
- `double left click` or `double touch` centres the window/level on the clicked intensity,
- `left click` or `touch` shows the position and intensity.

The user must be able to reset the window/level to their original values.

### DWV-REQ-UI-05-002 Window/Level presets
Specific window/level presets must be made available: the ones defined in the DICOM data, a 'minmax' one calculated from the image intensities and, depending on the data modality, default ones. The default presets can be overridden by the embedding application. Only data with CT modality has default presets, they are ['name' (window center, window width)]:
- 'mediastinum' (40, 400),
- 'lung' (-500, 1500),
- 'bone' (500, 2000),
- 'brain' (40, 80),
- 'head' (90, 350).

### DWV-REQ-UI-05-003 Slice scroll tool
The user can change the current position via specific interaction on the image `<canvas>`:
- `left click drag up/down` or `one touch drag up/down` to change the scroll index,
- `mouse wheel` to change the scroll index.

For multi-volume data, the user can change the displayed volume while keeping the current position in the volume:
- `left click drag left/right` or `one touch drag left/right` to change the volume,
- `mouse wheel` to change the volume when the data cannot be scrolled (single slice).

### DWV-REQ-UI-05-004 Zoom/Pan tool
The user can zoom/pan the displayed data via specific interaction on the image `<canvas>`:
- `left click drag` or `one touch drag` for panning,
- `mouse scroll` or `pinch` for zooming.

The user must be able to reset the zoom/pan value to their original values.

### DWV-REQ-UI-05-005 Opacity tool
The user can change the image opacity via specific interaction on the image `<canvas>`:
- `left click drag` or `one touch drag` to change the opacity.

### DWV-REQ-UI-06-001 Image thresholding
The user can filter the input image using a thresholding filter.

### DWV-REQ-UI-06-002 Image contrast enhancement
The user can filter the input image using a contrast enhancement filter.

### DWV-REQ-UI-06-003 Image contour extraction
The user can filter the input image using a contour extraction filter.

## ui-draw
Specification: [draw tools](/tutorials/tools-spec#draw-tools) (tools specification).

Tools to draw annotations on a view: shapes with modifiable anchor points, their deletion and the undo/redo of the draw actions, and the guided drawing of regions of interest.

### DWV-REQ-UI-07-001 Draw arrow
The user can draw an arrow shape on the displayed data. An arrow is characterised by two modifiable anchor points situated at the extremities of the shape. The shape can be moved in its entirety. A label can be associated to the shape. No measures nor quantifications are provided with the shape.

### DWV-REQ-UI-07-002 Draw circle
The user can draw a circle shape on the displayed data. A circle is characterised by a center point and a radius. The center can be changed when moving the complete shape, the radius via control points on the shape. A label can be associated to the shape. The following measures are provided with the shape: radius and surface. The following quantifications are provided with the shape: minimum, maximum, mean, standard deviation, median, 25th and 75th percentiles of the intensities covered by the shape.

### DWV-REQ-UI-07-003 Draw ellipse
The user can draw an ellipse shape on the displayed data. An ellipse is characterised by a center point and two radiuses. The center can be changed when moving the complete shape, the radiuses via control points on the shape. A label can be associated to the shape. The following measures are provided with the shape: radius a, radius b and surface. The following quantifications are provided with the shape: minimum, maximum, mean, standard deviation, median, 25th and 75th percentiles of the intensities covered by the shape.

### DWV-REQ-UI-07-004 Draw free hand
The user can draw a free hand shape on the displayed data. A free hand shape is a non closed shape characterised by multiple modifiable anchor points. The shape can be moved in its entirety. No measures nor quantifications are provided with the shape.

### DWV-REQ-UI-07-005 Draw protractor
The user can draw a protractor shape on the displayed data. A protractor is characterised by three modifiable anchor points. The shape can be moved in its entirety. The following measures are provided with the shape: the angle between the two lines that form the protractor. No quantifications are provided with the shape.

### DWV-REQ-UI-07-006 Draw rectangle
The user can draw a rectangle shape on the displayed data. A rectangle is characterised by four modifiable anchor points situated at the extremities of the shape. The shape can be moved in its entirety. The following measures are provided with the shape: width, height and surface. The following quantifications are provided with the shape: minimum, maximum, mean, standard deviation, median, 25th and 75th percentiles of the intensities covered by the shape.

### DWV-REQ-UI-07-007 Draw ruler
The user can draw a ruler shape on the displayed data. A ruler is characterised by two modifiable anchor points situated at the extremities of the shape. The shape can be moved in its entirety. The following measures are provided with the shape: the length of the line. No quantifications are provided with the shape.

### DWV-REQ-UI-07-008 Draw ROI
The user can draw a Region Of Interest (ROI) shape on the displayed data. A ROI is a closed shape characterised by multiple modifiable anchor points. The shape can be moved in its entirety. No measures nor quantifications are provided with the shape.

### DWV-REQ-UI-07-009 Measure units
Shape lengths are in millimetres and surfaces in square centimetres when the image has a pixel spacing, and in pixels otherwise. On a projection image whose spacing only comes from the Imager Pixel Spacing, with no magnification factor or source distances to correct it, the measures are the sizes at the detector plane and their units are labelled 'mm (detector)' and 'cm² (detector)'.

### DWV-REQ-UI-08-001 Draw delete
The user can delete draws.

### DWV-REQ-UI-08-002 Draw action undo/redo
The user can undo/redo all actions of the draw tool using `CTRL-Z` and `CTRL-Y` or special buttons on touch enabled devices. The actions are: anchor move, shape move, shape creation and shape deletion.

### DWV-REQ-UI-09-001 Livewire
The user can draw a region of interest while guided with a [livewire segmentation technique](https://en.wikipedia.org/wiki/Livewire_Segmentation_Technique).

### DWV-REQ-UI-09-002 Floodfill
The user can draw a region of interest based on [floodfill](https://en.wikipedia.org/wiki/Flood_fill) technique.

