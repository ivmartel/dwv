This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv load process. It implements the
[IO specification](/tutorials/io-spec).

Summary:

- [Load classes](#load-classes)
- [Load sequence](#load-sequence)
- [DICOM parsing](#dicom-parsing)
- [Pixel decompression](#pixel-decompression)
- [Image construction](#image-construction)
- [Multi-volume data](#multi-volume-data)

## Load classes

Data can come from 3 types of source: url (via a [XMLHttpRequest](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest)), file (via a [FileReader](https://developer.mozilla.org/en-US/docs/Web/API/FileReader)) or directly as a memory buffer. The 3 'meta' loaders responsible for each source are: {@link UrlsLoader}, {@link FilesLoader} and {@link MemoryLoader}.

![classes-io](classes-io.png)

*Classes involved in the load process.*

Each 'meta' loader retrieves the data and passes it to a specialised loader according
to its answer to the `canLoadUrl` or `canLoadFile` call. Specialised loaders will
typically convert the binary retrieved data into a local class, for example an {@link Image}.

The current specialised loaders are:

- {@link DicomDataLoader}: for DICOM data
- {@link RawImageLoader}: for image formats supported by the browser
- {@link RawVideoLoader}: for video formats supported by the browser
- {@link ZipLoader}: for data compressed in a ZIP file
- {@link MultipartLoader}: for WADO-RS `multipart/related` responses

They all extend `LoaderBase` (which implements the `LoadHandlers` `on*`
callback contract). Loader capability is queried via `canLoadFile`,
`canLoadUrl` or `canLoadMemory` (extension or media type based) and the 'meta'
loaders pick the first matching one. The loader list is built lazily
(`getLoaderList` in `src/io/loaderList.js`) to avoid a circular import.

`LoaderBase` is a [template method](https://en.wikipedia.org/wiki/Template_method_pattern):
its `canLoadFile`, `canLoadUrl` and `canLoadMemory` read the media type
and extension of the input (and the `forceLoader` URL option) and call the
`canLoadMediaType`, `canLoadExtension` and `isLoaderName` hooks that each
specialised loader overrides. `LoadHandlers` gives the seven `on*` load handlers as no-op
stubs, so a loader only calls the ones it needs and an owner only assigns
the ones it cares about.

The loaders communicate with callback properties, not events: the 'meta'
loader assigns its own handlers to the `on*` properties of the specialised
loader it picked, and the {@link LoadController} assigns its handlers to the
`on*` properties of the 'meta' loader, where they become events (see
[events](/tutorials/app-arch#events)). The progress of the specialised
loaders is merged by a `MultiProgressHandler` (`src/utils/progress.js`),
which combines the progress of each item and of each step (for ex download
then decode) into the single `loadprogress` of the complete load.

Regarding DICOMweb, dwv is a User Agent for retrieval only (WADO-URI,
WADO-RS). Searching (QIDO-RS) or storing (STOW-RS) data is the job of the
embedding application (see the `dev/pacs` demo for an example). There is no
DIMSE networking.

The input sources these loaders support are specified in the IO
specification [input](/tutorials/io-spec#input) section: files ([DWV-REQ-IO-01-001](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files)),
discrete URLs ([DWV-REQ-IO-02-001](/tutorials/user-stories#dwv-req-io-02-001-load-dicom-discrete-urls)), multipart URLs ([DWV-REQ-IO-02-002](/tutorials/user-stories#dwv-req-io-02-002-load-dicom-multipart-url)), ZIP files and
URLs ([DWV-REQ-IO-01-002](/tutorials/user-stories#dwv-req-io-01-002-load-dicom-zip-file), [DWV-REQ-IO-02-003](/tutorials/user-stories#dwv-req-io-02-003-load-dicom-zip-url)), DICOMDIR ([DWV-REQ-IO-02-004](/tutorials/user-stories#dwv-req-io-02-004-load-dicomdir-url)), page
URL ([DWV-REQ-IO-02-005](/tutorials/user-stories#dwv-req-io-02-005-window-location-url-scheme)) and manifest ([DWV-REQ-IO-02-006](/tutorials/user-stories#dwv-req-io-02-006-load-data-manifest-url)).

The legacy JSON app state (`.json` inputs) is no longer loadable since v0.37,
annotations are loaded and saved as DICOM SR.

The main specialised loader, the {@link DicomDataLoader}, parses the binary dicom file
to extract all the meta data and then creates an {@link Image}, at first with only one slice.
When multiple items are loaded, it will append the extracted data to the first image to create a multi slice
image. Note that the dicom image data can be stored in a compressed format, in that case the DICOM loader will
decompress the data to create the image.

## Load sequence

The load methods ([App::loadFiles]{@link App#loadFiles},
[App::loadURLs]{@link App#loadURLs}...) return a unique load id (string). A
load can create several data, each with its own data id (string): the
{@link DataController} groups the loaded items by series (a localizer
being kept apart from the rest of its series), and creates one data per
instance for derived objects (SR, SEG...).

Here are the events triggered during the complete load process (meaning the
load of all the items). They all have a `loadid` and a `source` (string for
an url, `File` for a file) in their detail:

- `loadstart` ([DWV-REQ-IO-04-001](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event)): the load started,
- `loadprogress` ([DWV-REQ-IO-04-002](/tutorials/user-stories#dwv-req-io-04-002-dicom-load-progress-event)): the progress of the complete load (all items), with
  `loaded` and `total`,
- `loaddata`: a load item starts a new data, with its `dataid` and, for
  a derived data (SEG, RTSTRUCT, SR), the `refdataid` of the data it refers
  to if loaded; fired before the `loaditem` of that item,
- `loaditem` ([DWV-REQ-IO-04-005](/tutorials/user-stories#dwv-req-io-04-005-dicom-load-item-event)): an item finished loading (an item can be a url, a file, a
  buffer or a frame of a multi-frame data), with the `dataid` of the data it
  was added to, its meta `data` and `isfirstitem`, true if it is the first
  item of this data,
- `load` ([DWV-REQ-IO-04-006](/tutorials/user-stories#dwv-req-io-04-006-dicom-load-event)): all items were loaded successfully, with the `dataids` of the
  loaded data,
- `error` ([DWV-REQ-IO-04-003](/tutorials/user-stories#dwv-req-io-04-003-dicom-load-error-event)): an error has occurred during load; for an error on a loaded
  item, the `dataid` of its data, which is removed: the next items of this
  data are ignored, the other data of the load are kept,
- `timeout`: an url request timed out,
- `abort` ([DWV-REQ-IO-04-004](/tutorials/user-stories#dwv-req-io-04-004-dicom-load-abort-event)): the load process has been aborted,
- `loadend` ([DWV-REQ-IO-04-007](/tutorials/user-stories#dwv-req-io-04-007-dicom-load-end-event)): the process has completed, whether successfully (after `load`)
  or unsuccessfully (after `abort` or `error`), with the `dataids` of the
  data that are still loaded.

The public contract of these events (order, and how a load ends) is
specified in the IO specification
[load events](/tutorials/io-spec#load-events) section; `loaddata` and
`timeout` are implementation details not covered there.

Items that need the geometry of their referenced series (a SEG with pixel
data, an RTSTRUCT) are kept until all the items are loaded: their
`loaddata` and `loaditem` events are fired just before `load`.

With `viewOnFirstLoadItem` (default true), a data is rendered on its first
`loaditem` if it has a view config, and rendered again at `load` if its
image has changed.

[App::abortLoad]{@link App#abortLoad} stops a load and removes all its data;
called with a data id, it only removes this data and the load continues.

The {@link LoadController} re-dispatches the loader events tagged with the
`loadid`; the {@link App} adds the data ids, fires `loaddata` and handles
the pending items.

![sequence-load](sequence-load.png)

*Example successful load sequence for loading a list of urls.*

## DICOM parsing

[DicomParser::parse]{@link DicomParser#parse} reads the preamble, the File
Meta group (including the `TransferSyntaxUID`; up to the length given by its
first element `(0002,0000)` or, if missing, while the group is `0002`), then
the dataset via the
`DataReader` (endian and VR aware). It uses the dictionary
(`src/dicom/dictionary.js`) for the VR and transfer syntax tables and produces
a tag key indexed list of {@link DataElement}s.

Private tags (not in the dictionary) read from implicit VR data come out with
VR `UN` and raw byte values; callers decode them as needed.

Each DICOM module or macro handled by the library (for ex a code, a spatial
coordinate, a segment, an SR content item) has its own file in
`src/dicom/` with:

- a plain class holding its values (for ex `SpatialCoordinate`),
- a reader taking the data elements (for ex `getSpatialCoordinate`),
- a writer returning a `SimpleTagValues` item (for ex
  `getDicomSpatialCoordinateItem`): a tag name indexed object with direct
  values, nested for sequences.

The factories that write DICOM assemble these items and convert them to
data elements with `getElementsFromSimpleTagValues`
(`src/dicom/simpleTagValues.js`), which gets the tags and VRs from the
dictionary.

The {@link DicomWriter} writes data back using per-tag writing rules
(`copy`, `remove`, `clear` or `replace` actions). The rule of an element is
looked up from the most to the least specific: its tag key, a tag range,
its group, a group range and finally the `default` rule. The rules are
applied recursively to sequence items. `getDefaultAnonymisationRules` gives
the rules used to anonymise. Its `setRemovePrivateTags(true)` drops all odd group tags (including inside
sequences) and overrides the rules. What can be written is specified in the IO
specification [output](/tutorials/io-spec#output) and
[DICOM output](/tutorials/io-spec#dicom-output) sections: images, as
is ([DWV-REQ-IO-05-001](/tutorials/user-stories#dwv-req-io-05-001-write-dicom-file)) or anonymised ([DWV-REQ-IO-05-002](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file)), segmentations as
SEG ([DWV-REQ-IO-05-003](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg)), RTSTRUCT ([DWV-REQ-IO-05-004](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct)) or Surface
Segmentation ([DWV-REQ-IO-05-006](/tutorials/user-stories#dwv-req-io-05-006-write-dicom-surface-segmentation)), and annotations as SR ([DWV-REQ-IO-05-005](/tutorials/user-stories#dwv-req-io-05-005-write-dicom-sr-annotations)).

## Pixel decompression

`getSyntaxDecompressionName` maps the transfer syntax to one of
`jpeg2000`, `jpeg-baseline`, `jpeg-lossless` or `rle` (or undefined if
uncompressed). When decompression is needed, the `DicomBufferToData` class
(`src/image/dicomBufferToData.js`, called by the {@link DicomDataLoader})
builds a `PixelBufferDecoder` which dispatches to a `ThreadPool`
(`src/utils/thread.js`) of web workers:

- `src/decoders/pdfjs/`: vendored Mozilla [pdf.js](https://github.com/mozilla/pdf.js)
  (patched for 16-bit signed grayscale), for JPEG Baseline and JPEG2000,
- `src/decoders/rii-mango/`: vendored
  [JPEGLosslessDecoderJS](https://github.com/rii-mango/JPEGLosslessDecoderJS),
  for JPEG Lossless,
- `src/decoders/dwv/`: dwv's own RLE decoder.

The `ThreadPool` has a fixed number of `WorkerThread`s (by default half of
`navigator.hardwareConcurrency`, see `getDefaultPoolSize`). A task added
when all threads are busy is queued; a thread that ends its task runs the
next queued one with the same web worker, and terminates its worker when
the queue is empty. The pool reports with the `on*` callback properties
(`onworkstart`, `onworkitem`, `onwork`, `onworkend`, `onerror`,
`onabort`), which the decoder maps to its own (`ondecodeditem`...).

Each kind of work is a `WorkerTask` subclass whose `getWorker` method
creates its web worker (a [factory method](https://en.wikipedia.org/wiki/Factory_method_pattern)),
for ex `JpegBaselineWorkerTask` in `src/image/decoder.js`. The worker is
created with the literal
`new Worker(new URL('<path>.worker.js', import.meta.url))` form so that
bundlers can find and bundle the worker scripts.

The same `ThreadPool`/`WorkerTask` mechanism is reused for image labeling
(`src/image/labelingThread.js`, for ex flood fill) and resampling
(`src/image/resamplingThread.js`).

## Image construction

The {@link DataController} routes the parsed data to a factory according to
its content. The factories share the same contract:

1. `checkElements(dataElements)` validates the data: it throws an `Error`
   for unsupported or missing data and returns a possible warning (for ex
   a missing PET SUV information),
2. `getWarning()` returns that warning, which the data controller stores in
   the data `warn` list,
3. `create(...)` builds the object.

The factories that write DICOM have the reverse `toDicom` method (see
[saving](/tutorials/segmentation-arch#saving) and
[DICOM SR](/tutorials/annotations-arch#dicom-sr)). The factories are:

- `ImageFactory`: builds an {@link Image} (pixel buffer and
  {@link Geometry}, rescale slope and intercept, SUV factor for PET,
  per-frame functional groups, the meta `lengthUnit` ('unit.mm', or
  'unit.pixel' without spacing) and `lengthReference` ('detector' for an
  uncorrected Imager Pixel Spacing, see `getLengthInfo` in
  `src/dicom/dicomImage.js`). Mask images copy them from their reference
  image, and measures carry the reference with their unit (`NumberValue`
  `reference`, shown as for ex 'mm (detector)')),
- {@link MaskFactory} ([DWV-REQ-IO-06-001](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg)): builds a {@link MaskImage} from DICOM SEG,
- {@link AnnotationGroupFactory} ([DWV-REQ-IO-06-003](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations)): parses DICOM SR into an
  {@link AnnotationGroup} (see [annotations](/tutorials/annotations-arch)),
- {@link RtStructFactory} ([DWV-REQ-IO-06-002](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct)): rasterizes RTSTRUCT contours into a
  {@link MaskImage}.

Images are built progressively: the first load item creates the `Image`,
later items (slices, or frames of a multi-frame file) are added via
`appendSlice` or `appendFrameBuffer` into a buffer preallocated from
`meta.sliceCapacity` (load items × frames per item). It is not to be confused
with `numberOfItems` (loader option and {@link DicomData} property: how many
files, urls, buffers or multipart parts are in the load); the image factory
is where the latter becomes the former.

The DICOM content these factories support is specified in the IO
specification [DICOM input](/tutorials/io-spec#dicom-input) section, and
the access to the loaded image and meta data in its
[loaded data](/tutorials/io-spec#loaded-data) section ([DWV-REQ-IO-03-001](/tutorials/user-stories#dwv-req-io-03-001-dicom-data-load-output)).

The exported `demoCreateImage`, `demoCreateMaskImage` and `demoCreateView`
helpers are single file shortcuts for demos, not the application path.

## Multi-volume data

The tag that discriminates volumes (for ex in 4D data) is not known until all
data is loaded, so `guessVolumeIndices` (`src/dicom/dicomVolume.js`) tries an
ordered list of volume id getters (`defaultVolumeIdCandidates`:
TemporalPositionIdentifier, TemporalPositionIndex, DiffusionBValue (including
private b-value tags via `defaultPrivateBValueRules`, VR `UN` values decoded
as ASCII), ..., AcquisitionTime last) and keeps the first that yields a
valid and consistent per volume grouping. Candidates flagged `preLoad` are
also used while loading and must not vary within a volume.

The same logic serves both a series of files (`DicomSliceDataList` used by
the {@link DataController}, which buffers same-origin slices until the load
completes) and the frames of a single multi-frame file
(`getSortedFramesGeometry` in `src/dicom/dicomGeometry.js`, used by the image
factory). The candidate lists can be changed via the `custom` object, see
[extensibility](/tutorials/architecture#extensibility). The user-facing
behaviour is specified in the IO specification
[multi-volume data](/tutorials/io-spec#multi-volume-data)
section ([DWV-REQ-IO-07-001](/tutorials/user-stories#dwv-req-io-07-001-load-dicom-multi-volume-data)).
