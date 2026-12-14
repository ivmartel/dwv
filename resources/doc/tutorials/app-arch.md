This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv application and its controllers.

Summary:

- [App](#app)
- [Controllers](#controllers)
- [Events](#events)

## App

The {@link App} class (`src/app/application.js`) is the public facade and
central event bus, but it does not do the work itself: [App::init]{@link App#init}
creates and wires five controllers. Most of the `App` own methods are thin
forwarding wrappers, deprecated since v0.37: the controllers, reachable via
`app.getLoadController()`, `app.getDataController()`... are the recommended API.

The `App` is a [facade](https://en.wikipedia.org/wiki/Facade_pattern): a
deprecated method logs (at `DEBUG` level) the version it was deprecated in
and its replacement, then forwards the call to its controller. New behaviour
goes in the controllers, not in the `App`.

The `App` is configured with plain option objects rather than many
constructor arguments: {@link AppOptions} (passed to
[App::init]{@link App#init}) holds the `dataViewConfigs` (`dataId` indexed
lists of {@link ViewConfig}), the `tools` (tool name indexed
{@link ToolConfig}), the `binders`, the `rootDocument` and other flags.

## Controllers

- `LoadController`: picks a {@link FilesLoader}, {@link UrlsLoader} or
  {@link MemoryLoader} based on the input type and re-dispatches their load
  events tagged with the `loadid`. The `App` then adds the items to the
  data controller, adds the data ids to the events and fires `loaddata`
  for each new data. See [data load](/tutorials/io-arch#load-sequence).
- {@link DataController}: owns the `dataId` indexed list of {@link DicomData}.
  It inspects the Modality and pixel data presence to route parsed data to
  the `ImageFactory`, the {@link MaskFactory} (Modality `SEG`), the
  {@link AnnotationGroupFactory} (Modality `SR`) or the {@link RtStructFactory}
  (Modality `RTSTRUCT`, rasterizes contours against an already loaded
  reference series). It also handles
  [multi-volume / 4D data](/tutorials/io-arch#multi-volume-data),
  buffering same-origin slices until the load completes.
- {@link StageController}: owns the single {@link Stage} (all layer groups
  and layers). It creates the {@link View}s via the {@link ViewFactory} at
  render time (one `View` per layer, even for a shared {@link Image}), builds
  the {@link ViewLayer}s and {@link DrawLayer}s, and keeps each stored
  {@link ViewConfig} in sync with user-driven window/level, opacity and
  colour map changes. See [display](/tutorials/display-arch).
- {@link ToolboxController}: holds the tool instances, tracks the selected
  tool and binds a layer group's pointer and keyboard events to the active
  tool. See [tools](/tutorials/tools-arch).
- {@link UndoController}: a thin wrapper around the {@link UndoStack}.

The {@link ViewController} (per view layer, wraps one {@link View} and a
{@link PlaneHelper}) and the {@link DrawController} (per draw layer, wraps one
{@link AnnotationGroup} and routes edits through undoable commands) are
created inside the {@link ViewLayer} and {@link DrawLayer} respectively, not
by the `App` directly.

## Events

The classes that are part of the API extend the native
[EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget)
and fire [CustomEvent](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent)s
(the [observer pattern](https://en.wikipedia.org/wiki/Observer_pattern)).
Events bubble up a fixed hierarchy: each level listens to the events of its
children with a private `#fireEvent` arrow function that re-dispatches them
unchanged, sometimes adding detail (for ex the `loadid` or `dataid`):

- view and draw layers -> {@link LayerGroup} -> {@link StageController}
  -> `App` (the {@link Stage} only holds the layer groups and the
  binders),
- loaders -> {@link LoadController} -> `App`,
- {@link DataController}, {@link UndoController} and the tools -> `App`.

A client can therefore listen to most events on the `App` alone, or on the
controller or layer group that fired them.

The models also fire events their views subscribe to: an {@link Image}
fires `imagecontentchange` and `imagegeometrychange` (see
[rendering](/tutorials/display-arch#rendering)), an {@link AnnotationGroup}
fires `annotationadd`, `annotationupdate` and `annotationremove` (see
[annotations](/tutorials/annotations-arch#annotation-model)).

Internal classes that have a single owner use callback properties instead,
in the style of `XMLHttpRequest` (`onload`, `onprogress`...): the owner
assigns its own function to them. This is the case of the loaders (see
[load classes](/tutorials/io-arch#load-classes)), the `ThreadPool` and the
pixel decoders (see
[pixel decompression](/tutorials/io-arch#pixel-decompression)).
