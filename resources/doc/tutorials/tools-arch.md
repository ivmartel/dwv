This page is part of the dwv [architecture](/tutorials/architecture) description and
describes the dwv tools and commands. It implements the
[tools specification](/tutorials/tools-spec).

Summary:

- [Tools](#tools)
  - [Pointer tools](#pointer-tools)
  - [Shapes](#shapes)
  - [Filters](#filters)
  - [Toolbox controller](#toolbox-controller)
- [Commands](#commands)

## Tools

The concrete tools are registered in `src/tools/toolList.js`; embedding
applications can add their own via the exported `toolList`. A tool is
selected with [App::setTool]{@link App#setTool} and configured with
[App::setToolFeatures]{@link App#setToolFeatures} (`setFeatures` on the
tool).

| Tool | Acts on | User stories |
| --- | --- | --- |
| {@link WindowLevel} | view window/level | [DWV-REQ-UI-05-001](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool), [DWV-REQ-UI-05-002](/tutorials/user-stories#dwv-req-ui-05-002-windowlevel-presets) |
| {@link Scroll} | view position (slice, frame) | [DWV-REQ-UI-05-003](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) |
| {@link ZoomAndPan} | layer group zoom and offset | [DWV-REQ-UI-05-004](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) |
| {@link Opacity} | layer opacity | [DWV-REQ-UI-05-005](/tutorials/user-stories#dwv-req-ui-05-005-opacity-tool) |
| {@link Draw} | annotations: drawn shapes (see [annotations](/tutorials/annotations-arch)) | [DWV-REQ-UI-07-001](/tutorials/user-stories#dwv-req-ui-07-001-draw-arrow), [DWV-REQ-UI-07-002](/tutorials/user-stories#dwv-req-ui-07-002-draw-circle), [DWV-REQ-UI-07-003](/tutorials/user-stories#dwv-req-ui-07-003-draw-ellipse), [DWV-REQ-UI-07-004](/tutorials/user-stories#dwv-req-ui-07-004-draw-free-hand), [DWV-REQ-UI-07-005](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor), [DWV-REQ-UI-07-006](/tutorials/user-stories#dwv-req-ui-07-006-draw-rectangle), [DWV-REQ-UI-07-007](/tutorials/user-stories#dwv-req-ui-07-007-draw-ruler), [DWV-REQ-UI-07-008](/tutorials/user-stories#dwv-req-ui-07-008-draw-roi) |
| {@link Floodfill} | annotations: ROI from a region grown on the image ([magic-wand-tool](https://github.com/Tamersoul/magic-wand-js)) | [DWV-REQ-UI-09-002](/tutorials/user-stories#dwv-req-ui-09-002-floodfill) |
| {@link Livewire} | annotations: ROI from intelligent scissors (`Scissors`, `src/image/scissors.js`) | [DWV-REQ-UI-09-001](/tutorials/user-stories#dwv-req-ui-09-001-livewire) |
| {@link Brush} | masks: paints or erases segment voxels (see [segmentations](/tutorials/segmentation-arch)) | - |
| {@link Filter} | image: threshold, sharpen or Sobel filter | [DWV-REQ-UI-06-001](/tutorials/user-stories#dwv-req-ui-06-001-image-thresholding), [DWV-REQ-UI-06-002](/tutorials/user-stories#dwv-req-ui-06-002-image-contrast-enhancement), [DWV-REQ-UI-06-003](/tutorials/user-stories#dwv-req-ui-06-003-image-contour-extraction) |

### Pointer tools

All tools apart from `Filter` extend `LayerGroupPointer`
(`src/tools/layerGroupPointer.js`), which normalises mouse and touch input
into a single pointer drag lifecycle. It is *composed* (not subclassed) from
pluggable behaviors found in `src/tools/behaviors/`: `dragBehavior`,
`wheelBehavior`, `hoverBehavior`, `doubleClickBehavior`, `tapBehavior`,
`twoTouchBehavior`, plus tool specific variants:

- draw: `drawDragBehavior`, `drawTapBehavior`, `drawSelect` (selection and
  edition of existing shapes) and `drawPreview`,
- brush: `brushDragBehavior` and `brushMaskPaint` (mask offsets, dab
  painting and new mask creation),
- floodfill: `floodfillDragBehavior`,
- livewire: `livewireTapBehavior`.

### Shapes

The `src/tools/shapes/` folder holds the shape factories and the
[Konva](https://konvajs.org/) renderers used by the annotation tools
(`Draw`, `Floodfill` and `Livewire`) and the {@link DrawLayer}: rectangle,
ellipse, circle, arrow, ruler, protractor, ROI and bidimensional, plus
label, anchor, bounds, trash and editor helpers. The brush paints voxels
and does not use them.

The draw shape factories and the filters are listed in
`defaultToolOptions` (`src/tools/toolOptions.js`); embedding applications
can add their own via the exported `toolOptions` (for ex
`toolOptions['draw'] = {LoveFactory}`).

### Filters

The {@link Filter} tool is not a pointer tool: it extends `EventTarget` and
runs the selected filter tool (`Threshold`, `Sharpen`, `Sobel`) on the
current image. These wrap the image filters of `src/image/filter.js`
(`ThresholdFilter`, `SharpenFilter`, `SobelFilter`) in a
`RunFilterCommand`.

### Toolbox controller

The {@link ToolboxController} holds the tool list and the selected tool. It
binds the pointer events of the active layer of each layer group to the
selected tool (following the `activelayerchange` events) and forwards
keyboard shortcuts to its `keydown` handler. Keyboard events are listened
to on the `rootDocument` app option (not the global `document`) and are
ignored when typed in an editable element.

## Commands

Tools never mutate state directly: they create command objects
(`src/command/`) that implement the `Command` interface (`getName`,
`execute`, `undo`; the concrete commands also have `onExecute` and
`onUndo` callbacks that fire their events):

- annotations: `AddAnnotationCommand`, `RemoveAnnotationCommand` ([DWV-REQ-UI-08-001](/tutorials/user-stories#dwv-req-ui-08-001-draw-delete)),
  `UpdateAnnotationCommand` (`drawCommands.js`),
- masks: `DrawBrushCommand`, `DeleteSegmentCommand`,
  `ChangeSegmentColourCommand`,
- images: `RunFilterCommand`.

The tool executes the command and pushes it through
[UndoController::addToUndoStack]{@link UndoController#addToUndoStack}
(adding does not execute it), so all edits can be undone and redone ([DWV-REQ-UI-08-002](/tutorials/user-stories#dwv-req-ui-08-002-draw-action-undoredo)) via the
{@link UndoStack}. Adding a command discards the commands after the current
stack index.
