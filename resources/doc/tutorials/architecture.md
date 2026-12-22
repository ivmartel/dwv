This page is the entry point for the dwv architecture description: how the
library implements its [specifications](/tutorials/specifications). See:

- [App and controllers](/tutorials/app-arch)
- [Input/output](/tutorials/io-arch)
- [Display](/tutorials/display-arch)
- [Tools](/tutorials/tools-arch)
- [Annotations](/tutorials/annotations-arch)
- [Segmentations](/tutorials/segmentation-arch)

Summary:

- [Overview](#overview)
- [Design patterns](#design-patterns)
- [Extensibility](#extensibility)
- [Cross-cutting utilities](#cross-cutting-utilities)

## Overview

The library entry point `src/index.js` re-exports each subsystem's own
`index.js`: `app`, `command`, `dicom`, `gui`, `image`, `math`, `tools` and
`utils`.

Everything uses the native [EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget)/[CustomEvent](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent)
for communication: controllers listen to their children's events and
re-dispatch them upward, so most state changes eventually surface as an
event on the top-level {@link App} (see
[events](/tutorials/app-arch#events)).

Public typedefs (the ones that are part of the API) live in a single
`<folder>/types.js` per source folder (currently `dicom`, `image`, `math`),
re-exported by the folder's `index.js`. Typedefs only used inside one module
stay in that module. The `types.js` files are type only (typedefs and JSDoc
`@import`, no runtime code) so that they stay leaves of the module graph and
cannot create circular dependencies.

## Design patterns

The patterns that recur in the library, and where they are described:

| Pattern | Where | See |
| --- | --- | --- |
| Facade | `App`, thin deprecated wrappers over the controllers | [App](/tutorials/app-arch#app) |
| Observer | `EventTarget`/`CustomEvent` re-dispatched up to the `App`; `on*` callback properties for internal single owner classes (loaders, thread pool) | [events](/tutorials/app-arch#events) |
| Model-view-controller | `View`/`ViewLayer`/`ViewController`, `AnnotationGroup`/`DrawLayer`/`DrawController` | [layers](/tutorials/display-arch#layers) |
| Named registry | `toolList`, `toolOptions`, `binderList`, `getLoaderList`, the shape painters: classes found by name or capability, extensible by the client | [tools](/tutorials/tools-arch#tools), [load classes](/tutorials/io-arch#load-classes) |
| Factory | `checkElements`/`getWarning`/`create`/`toDicom` of the image, mask, RTSTRUCT, SR and surface factories | [image construction](/tutorials/io-arch#image-construction) |
| Template method | `LoaderBase` `canLoad*` hooks, `DragBehavior` `onDrag` | [load classes](/tutorials/io-arch#load-classes), [pointer tools](/tutorials/tools-arch#pointer-tools) |
| Strategy | tool behaviors, photometric `generateImageData*` functions, VOI LUT functions | [pointer tools](/tutorials/tools-arch#pointer-tools), [view creation](/tutorials/display-arch#view-creation) |
| Adapter | shape factories over an annotator and a renderer | [shapes](/tutorials/tools-arch#shapes) |
| Command | undoable `Command`s in the `UndoStack` | [commands](/tutorials/tools-arch#commands) |
| Iterator | slice iterators over the image buffer | [view creation](/tutorials/display-arch#view-creation) |
| Worker pool | `ThreadPool`/`WorkerTask` for decoding, labeling, resampling | [pixel decompression](/tutorials/io-arch#pixel-decompression) |
| Dirty flag and lookup tables | view layer offscreen canvas, precomputed `WindowLut` | [rendering](/tutorials/display-arch#rendering) |

## Extensibility

`src/app/custom.js` exports a single mutable `custom` object meant to be
overridden by embedding applications. It holds:

- window/level presets per modality,
- shape label texts,
- private b-value rules and volume-id candidates (see
  [multi-volume data](/tutorials/io-arch#multi-volume-data)),
- the pixel-unit getter,
- the ROI dialog override.

`custom.volumeIdCandidates` and `custom.privateBValueRules` replace the
defaults: extend the exported `defaultVolumeIdCandidates` and
`defaultPrivateBValueRules` rather than rewriting them.
`custom.getVolumeIdTagValue` and `custom.getPostLoadVolumeIdTagValue` are
deprecated since v0.37.

## Cross-cutting utilities

The `src/utils/` folder contains:

- `logger.js`: a global mutable `logger` singleton (levels `TRACE` to `ERROR`,
  default `WARN`), used throughout the library, including to flag deprecated
  calls.
- `thread.js`: the shared `ThreadPool`/`WorkerTask`/`WorkerThread` web worker
  infrastructure, used for pixel decoding, labeling and resampling.
- `listen.js`: a manual `ListenerHandler` (not an `EventTarget`) used only by
  {@link ViewLayer} and {@link DrawLayer}, distinct from the
  `EventTarget`/`CustomEvent` pattern used everywhere else.
- `i18n.js`: a minimal translation namespace (currently unit symbols),
  designed to be overridden by the embedding application.
