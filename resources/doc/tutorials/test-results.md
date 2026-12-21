# Tests Results

## Context

Commit: [55fdd13](https://github.com/ivmartel/dwv/commit/55fdd136c9c3446fbd0560b475fb0f2eafd91dab)

Date: Mon Dec 21 2026 16:00:36 GMT+0100 (Central European Standard Time)

Environement: jsdom ^30.0.1

## Summary
Results: 100% (1706) ✅ - 0% (0) ❌

Total tests: 1706 (skipped: 0, total time: 16256ms)

5% (80) tests with requirement(s), 95% (1626) tests with no requirement

62% (37 / 60) tested requirements

## Tests details

### annotation

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Read dwv034 arrow | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read dwv034 circle | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read dwv034 ellipse | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read dwv034 protractor | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read dwv034 rectangle | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read dwv034 roi | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read dwv034 ruler | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 arrow | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 circle | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 ellipse | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 protractor | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 rectangle | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 roi | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 ruler | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| BidimensionalLine DICOM SR import/export roundtrip | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read referenced frame number | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |
| Read tid1500 v0 bidimensional | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js](/source/tests/annotation/annotation-test-js/) |

### app

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| App load stops at data creation error | ✅ | ⚠️ No requirement reference | [application.test.js](/source/tests/app/application-test-js/) |
| DataController class | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DataController builds multi-frame files with shared origins | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DataController builds multi-frame files with multiple volumes | ✅ | URS [#DWV-REQ-IO-07-001 (Load multi-volume data)](/tutorials/user-stories#dwv-req-io-07-001-load-multi-volume-data) | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DicomSliceDataList buildData guesses volume id tag | ✅ | URS [#DWV-REQ-IO-07-001 (Load multi-volume data)](/tutorials/user-stories#dwv-req-io-07-001-load-multi-volume-data) | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DicomSliceDataList buildData uses volume id values | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DataController sets volume values once loaded | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DicomSliceDataList buildData merges meta with correct ids | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DicomSliceDataList buildData falls back to AcquisitionTime | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DicomSliceDataList buildData respects custom override | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DicomSliceDataList buildData throws with no valid candidate | ✅ | ⚠️ No requirement reference | [dataController.test.js](/source/tests/app/datacontroller-test-js/) |
| DrawController group constructor without group creates an empty one | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController group constructor with group uses it | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController group editable flag | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController group meta data | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController annotations add, update and remove | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController commands removeAnnotationWithCommand | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController commands removeAnnotationWithCommand unknown uid | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController commands updateAnnotationWithCommand | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController commands updateAnnotationWithCommand unknown uid | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController commands removeAllAnnotationsWithCommand | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| DrawController commands removeAllAnnotationsWithCommand empty group | ✅ | ⚠️ No requirement reference | [drawController.test.js](/source/tests/app/drawcontroller-test-js/) |
| LoadController loaders loadFiles - uses FilesLoader with charset | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController loaders loadURLs - uses UrlsLoader with charset and options | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController loaders loadImageObject - uses MemoryLoader | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController loaders each load creates a new loader | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events loadEventNames | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events forwards loader callbacks as tagged events | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events local info overrides loader event info | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events no timeout callback if loader does not support it | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events loaditem isfirstitem flag | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events isfirstitem is per data id | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController events load throw sends error and loadend | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController loading state getLoadingDataIds | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController loading state abort | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| LoadController loading state abort unknown or finished data id | ✅ | ⚠️ No requirement reference | [loadController.test.js](/source/tests/app/loadcontroller-test-js/) |
| ToolboxController tools tool list | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController tools init initialises all tools | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController tools setSelectedTool | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController tools setSelectedTool unknown tool | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController tools getSelectedToolEventHandler | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController tools setToolFeatures | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts init enables keydown forwarding to the selected tool | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts no keydown forwarding before init | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts default to document | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts no document: no shortcuts | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts keydown from editable elements is ignored | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts default prevented keydown is ignored | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController shortcuts enableShortcuts(false) stops keydown forwarding | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers bindLayerGroup forwards interaction events | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers tool without handler for an event is skipped | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers non interaction events are not forwarded | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers active layer change rebinds the layer group | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers active layer change during a touch keeps the previous layer bound until the touch ends | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers active layer change from the tool touchstart keeps the previous layer bound | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers previous layer stays bound while fingers remain | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers previous layer is unbound when its own touches end | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers reactivating the touched layer during the touch keeps it bound | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers active layer change without layer is ignored | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| ToolboxController layers layer groups are bound independently | ✅ | ⚠️ No requirement reference | [toolboxController.test.js](/source/tests/app/toolboxcontroller-test-js/) |
| UndoController undoEventNames | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController initial state | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController addToUndoStack | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController undo and redo | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController undo/redo at stack limits are no-ops | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController add after undo drops redo history | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController removeFromUndoStack | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController removeFromUndoStack unknown name | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController forwarded events are CustomEvents from the controller | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |
| UndoController reset | ✅ | ⚠️ No requirement reference | [undoController.test.js](/source/tests/app/undocontroller-test-js/) |

### DeleteSegmentCommand

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| makeOverlappingMask logs a warning about the overlap | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js](/source/tests/command/deletesegmentcommand-test-js/) |
| execute removes a non-overlapping segment | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js](/source/tests/command/deletesegmentcommand-test-js/) |
| execute restores the overlapping segment instead of zeroing it | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js](/source/tests/command/deletesegmentcommand-test-js/) |
| execute keeps segment 2 fully exportable after seg 1 is deleted | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js](/source/tests/command/deletesegmentcommand-test-js/) |
| undo restores the deleted segment | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js](/source/tests/command/deletesegmentcommand-test-js/) |

### utils

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| UndoStack | ✅ | URS [#DWV-REQ-UI-08-002 (Draw action undo/redo)](/tutorials/user-stories#dwv-req-ui-08-002-draw-action-undoredo) | [undoStack.test.js](/source/tests/command/undostack-test-js/) |
| toStringId | ✅ | ⚠️ No requirement reference | [array.test.js](/source/tests/utils/array-test-js/) |
| arrayMap | ✅ | ⚠️ No requirement reference | [array.test.js](/source/tests/utils/array-test-js/) |
| arrayContains | ✅ | ⚠️ No requirement reference | [array.test.js](/source/tests/utils/array-test-js/) |
| arraySortEquals | ✅ | ⚠️ No requirement reference | [array.test.js](/source/tests/utils/array-test-js/) |
| Parse multipart | ✅ | URS [#DWV-REQ-IO-02-002 (Load DICOM multipart URL)](/tutorials/user-stories#dwv-req-io-02-002-load-dicom-multipart-url) | [array.test.js](/source/tests/utils/array-test-js/) |
| isEqualRgb | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| ybrToRgb | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| hexToRgb | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| isDarkColour | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| cielab to ciexyz | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| ciexyz to cielab | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| ciexyz to srgb | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| srgb to ciexyz | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| cielab to rgb | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| srgb to cielab | ✅ | ⚠️ No requirement reference | [colour.test.js](/source/tests/utils/colour-test-js/) |
| i18n | ✅ | ⚠️ No requirement reference | [i18n.test.js](/source/tests/utils/i18n-test-js/) |
| logging | ✅ | ⚠️ No requirement reference | [logger.test.js](/source/tests/utils/logger-test-js/) |
| Merge objects | ✅ | ⚠️ No requirement reference | [operator.test.js](/source/tests/utils/operator-test-js/) |
| CapitaliseFirstLetter | ✅ | ⚠️ No requirement reference | [string.test.js](/source/tests/utils/string-test-js/) |
| StartsWith | ✅ | ⚠️ No requirement reference | [string.test.js](/source/tests/utils/string-test-js/) |
| EndsWith | ✅ | ⚠️ No requirement reference | [string.test.js](/source/tests/utils/string-test-js/) |
| getFlags | ✅ | ⚠️ No requirement reference | [string.test.js](/source/tests/utils/string-test-js/) |
| ReplaceFlags | ✅ | ⚠️ No requirement reference | [string.test.js](/source/tests/utils/string-test-js/) |
| getFileExtension | ✅ | ⚠️ No requirement reference | [string.test.js](/source/tests/utils/string-test-js/) |
| WorkerTask constructor stores startMessage and info | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| WorkerTask getStartMessage default | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| WorkerTask getWorker returns undefined by default | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| getDefaultPoolSize | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool constructor validates the pool size | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| clampPoolSize | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool default event handlers exist and do not throw | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool addWorkerTask fires onworkstart only for the first task | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool addWorkerTask dispatches task immediately when thread free | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool posts the task start message with its transfer list | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool addWorkerTask queues task when all threads are busy | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool fires onworkitem with augmented event on worker reply | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool fires onwork and onworkend when all tasks complete | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool runs next queued task when a thread is freed | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool handles concurrent tasks on multiple threads | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool abort stops workers, clears queue, fires onabort | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool is reusable after abort | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| ThreadPool handles worker error: stops pool and fires onerror | ✅ | ⚠️ No requirement reference | [thread.test.js](/source/tests/utils/thread-test-js/) |
| getUrlFromUri | ✅ | ⚠️ No requirement reference | [uri.test.js](/source/tests/utils/uri-test-js/) |
| splitUri | ✅ | URS [#DWV-REQ-IO-02-005 (Window location URL scheme)](/tutorials/user-stories#dwv-req-io-02-005-window-location-url-scheme) | [uri.test.js](/source/tests/utils/uri-test-js/) |
| getURIQuery | ✅ | URS [#DWV-REQ-IO-02-005 (Window location URL scheme)](/tutorials/user-stories#dwv-req-io-02-005-window-location-url-scheme) | [uri.test.js](/source/tests/utils/uri-test-js/) |
| Parse Manifest | ✅ | URS [#DWV-REQ-IO-02-006 (Load Data Manifest URL)](/tutorials/user-stories#dwv-req-io-02-006-load-data-manifest-url) | [uri.test.js](/source/tests/utils/uri-test-js/) |

### dicom

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Data element class | ✅ | ⚠️ No requirement reference | [dataElement.test.js](/source/tests/dicom/dataelement-test-js/) |
| DICOM code class | ✅ | ⚠️ No requirement reference | [dicomCode.test.js](/source/tests/dicom/dicomcode-test-js/) |
| dictionary | ✅ | ⚠️ No requirement reference | [dicomCode.test.js](/source/tests/dicom/dicomcode-test-js/) |
| getSegmentationCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js](/source/tests/dicom/dicomcode-test-js/) |
| getConceptNameCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js](/source/tests/dicom/dicomcode-test-js/) |
| getMeasurementUnitsCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js](/source/tests/dicom/dicomcode-test-js/) |
| getDateObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getTimeObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getTimeInSeconds | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getDate | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getDatetimeObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| dateToDateObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| dateToTimeObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getDicomDate | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getDicomTime | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| getDicomDateTime | ✅ | ⚠️ No requirement reference | [dicomDate.test.js](/source/tests/dicom/dicomdate-test-js/) |
| dump | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js](/source/tests/dicom/dicomelementswrapper-test-js/) |
| dump sequence | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js](/source/tests/dicom/dicomelementswrapper-test-js/) |
| dump pixel sequence | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js](/source/tests/dicom/dicomelementswrapper-test-js/) |
| dump does not change input | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js](/source/tests/dicom/dicomelementswrapper-test-js/) |
| DICOM segment functional group class | ✅ | ⚠️ No requirement reference | [dicomFunctionalGroup.test.js](/source/tests/dicom/dicomfunctionalgroup-test-js/) |
| getPixelSpacing | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| isMonochrome | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getImage2DSize | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getPixelAspectRatio | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getSpacingFromMeasure | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getTagPixelUnit | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getOrientationMatrix | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getDicomMeasureItem | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getDicomPlaneOrientationItem | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getPhotometricInterpretation | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| isSecondatyCapture | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| getReferencedSeriesUID | ✅ | ⚠️ No requirement reference | [dicomImage.test.js](/source/tests/dicom/dicomimage-test-js/) |
| ImageReference with undefined | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| ImageReference class | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| ImageReference round trip | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| getImageReference good input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| getImageReference incomplete input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| getImageReference empty input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| getDicomImageReferenceItem good input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| getDicomImageReferenceItem undefined input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js](/source/tests/dicom/dicomimagereference-test-js/) |
| getManufacturer good input | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getManufacturer returns first | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getManufacturer no tag | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getManufacturer no value | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getManufacturer undefined value | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getManufacturer undefined tag | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer GE | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer Siemens | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer Philips | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer Hitachi | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer unknown | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer empty | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer no value | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| getNormalisedManufacturer returns first | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js](/source/tests/dicom/dicommanufacturer-test-js/) |
| MeasuredValue empty | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| MeasuredValue toString | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| MeasuredValue round trip | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getMeasuredValue numeric | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getMeasuredValue float | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getMeasuredValue rational | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getMeasuredValue code | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getMeasuredValue all | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getMeasuredValue no tag | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem numeric | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem float | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem rational | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem code | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem all | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem undefined | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| getDicomMeasuredValueItem empty | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js](/source/tests/dicom/dicommeasuredvalue-test-js/) |
| NumericMeasurement undefined | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| NumericMeasurement toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| NumericMeasurement toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| NumericMeasurement code toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| NumericMeasurement undefined toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| NumericMeasurement round trip | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getNumericMeasurement value | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getNumericMeasurement code | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getNumericMeasurement good input | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getNumericMeasurement undefined | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getDicomNumericMeasurementItem value | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getDicomNumericMeasurementItem code | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getDicomNumericMeasurementItem good input | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getDicomNumericMeasurementItem undefined | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js](/source/tests/dicom/dicomnumericmeasurement-test-js/) |
| getImplementationClassUID | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| compareVersions | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| isVersionInBounds | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| Simple DICOM parsing | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| Simple DICOM parsing until tag | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| DICOM sequence parsing | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| SpecificCharacterSet ISO 2022 IR 149 with code extensions | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| cleanString | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| DICOMDIR parsing | ✅ | URS [#DWV-REQ-IO-02-004 (Load DICOMDIR URL)](/tutorials/user-stories#dwv-req-io-02-004-load-dicomdir-url) | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| 32 bits integer pixel data parsing | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| Float pixel data parsing | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| getTypedArrayLike | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| transferSyntax | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| dictionary | ✅ | ⚠️ No requirement reference | [dicomParser.test.js](/source/tests/dicom/dicomparser-test-js/) |
| getSuvFactor no corrected | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor no decay | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor no units | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor no weight | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor no radio | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor no total dose | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor no half life | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor good input | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor radio start date | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor invalid weight | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getSuvFactor correct | ✅ | ⚠️ No requirement reference | [dicomPet.test.js](/source/tests/dicom/dicompet-test-js/) |
| getContentTemplate | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js](/source/tests/dicom/dicomsrcontent-test-js/) |
| DicomSRContent toString hasHeader | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js](/source/tests/dicom/dicomsrcontent-test-js/) |
| isEqualContentItem | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js](/source/tests/dicom/dicomsrcontent-test-js/) |
| getSRContent | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js](/source/tests/dicom/dicomsrcontent-test-js/) |
| getDicomSRContentItem | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js](/source/tests/dicom/dicomsrcontent-test-js/) |
| getSRContent CODE | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js](/source/tests/dicom/dicomsrcontent-test-js/) |
| DICOM segment class | ✅ | ⚠️ No requirement reference | [dicomSegment.test.js](/source/tests/dicom/dicomsegment-test-js/) |
| SopInstanceReference good input | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| SopInstanceReference toString | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| SopInstanceReference toString SOPinstance | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| SopInstanceReference toString SOPClass | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| SopInstanceReference undefined toString | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| SopInstanceReference round trip | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getSopInstanceReference good input | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getSopInstanceReference SOPClass | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getSopInstanceReference SOPInstance | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getSopInstanceReference empty | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getSopInstanceReference other tag | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getSopInstanceReference multiple | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getDicomSopInstanceReferenceItem good input | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getDicomSopInstanceReferenceItem SOPClass | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getDicomSopInstanceReferenceItem SOPInstance | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getDicomSopInstanceReferenceItem undefined | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| getDicomSopInstanceReferenceItem mapping | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js](/source/tests/dicom/dicomsopinstancereference-test-js/) |
| SpatialCoordinate undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| SpatialCoordinate toString POINT | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| SpatialCoordinate toString POLYLINE | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| SpatialCoordinate round trip | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getSpatialCoordinate good input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getSpatialCoordinate minimum input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getSpatialCoordinate empty input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getSpatialCoordinate multiple input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getDicomSpatialCoordinateItem good input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getDicomSpatialCoordinateItem incomplete | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getDicomSpatialCoordinateItem undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape Point2D | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape Line | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape Circle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape Protractor | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape ROI | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape Ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape Rectangle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getScoordFromShape BidimensionalLine | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord BidimensionalLine polyline | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord no data | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord no coord | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord odd coord | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord point | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord polyline 2 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord circle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord bad circle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord bad ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord polyline 3 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord polyline 4 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord polyline 6 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| getShapeFromScoord multipoint | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js](/source/tests/dicom/dicomspatialcoordinate-test-js/) |
| SpatialCoordinate3D undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| SpatialCoordinate3D toString | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| SpatialCoordinate3D toString multiple | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| SpatialCoordinate3D toString empty | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| SpatialCoordinate3D round trip | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D good input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D only graphic | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D multiple | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D only frame | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D only fiducial | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D empty | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getSpatialCoordinate3D first graphic | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getDicomSpatialCoordinate3DItem good | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getDicomSpatialCoordinate3DItem only graphic | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getDicomSpatialCoordinate3DItem undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getDicomSpatialCoordinate3DItem empty | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| getDicomSpatialCoordinate3DItem graphic arr | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js](/source/tests/dicom/dicomspatialcoordinate3d-test-js/) |
| DICOM tag class | ✅ | ⚠️ No requirement reference | [dicomTag.test.js](/source/tests/dicom/dicomtag-test-js/) |
| getTagFromDictionary | ✅ | ⚠️ No requirement reference | [dicomTagInfo.test.js](/source/tests/dicom/dicomtaginfo-test-js/) |
| defaultVolumeIdCandidates has AcquisitionTime last | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter is an index | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter with no tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates EchoTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates EchoTime getter with no tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates EchoTime getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TriggerTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates InversionTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates AcquisitionTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates AcquisitionTime getter orders across midnight | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter uses root level tag for MR | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter returns undefined for non MR | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIndex getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIndex getter with no tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIndex getter with varying value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIndex getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates TemporalPositionIndex getter ignores non numeric frame | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter with per-frame enhanced MR value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter with varying per-frame value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter keeps fractional value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter with small exponent value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| defaultVolumeIdCandidates DiffusionBValue getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue uses TemporalPositionIdentifier if present | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue prefers TemporalPositionIdentifier over TemporalPositionIndex | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue uses TemporalPositionIndex for multi-frame files | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue falls back to MR diffusion b-value with no frame tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue uses explicit VR private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue decodes implicit VR (UN) private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue decodes multi-valued padded UN private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue uses Hitachi private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue falls back to standard b-value on invalid private one | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue reads padded UN private b-value from generated data | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue returns undefined with no usable tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue pre load candidates flags the explicit candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue pre load candidates ignores non pre load candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIdTagValue pre load candidates uses custom pre load candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIndices volume-major items | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIndices slice-major items | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIndices scrambled items | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIndices sorts values as numbers | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIndices accepts fractional values | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeIndices undefined for invalid groupings | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeId returns the volume id of the pre load candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeId returns undefined with no usable tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeId uses custom candidates volume id | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeId ignores custom candidates without number id | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeValues relative candidate: id relative to the first one | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeValues guesses the associated value of indices | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeValues rejects overlapping or unordered values | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeValues falls back to the next candidate | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeValues uses the temporal position time offset of frames | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getVolumeValues undefined for values and unknown sources | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| guessVolumeIndices on frames uses varying TemporalPositionIndex first | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| guessVolumeIndices on frames falls back to b-value with constant TemporalPositionIndex | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| guessVolumeIndices on frames uses Philips dimension index b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| guessVolumeIndices on frames undefined without a valid candidate | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| guessVolumeIndices on frames uses custom candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| guessVolumeIndices on frames uses custom candidates only | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| deprecated custom getters getVolumeIdTagValue warns once | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| deprecated custom getters getPostLoadVolumeIdTagValue warns once | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js](/source/tests/dicom/dicomvolume-test-js/) |
| getUID | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write multiframe | ✅ | URS [#DWV-REQ-IO-05-001 (Write DICOM file)](/tutorials/user-stories#dwv-req-io-05-001-write-dicom-file) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write anonymised | ✅ | URS [#DWV-REQ-IO-05-002 (Write anonymised DICOM file)](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write remove private tags | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| setRules name based rules warning | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| setRules unknown action warning | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write unknown action rules fallback | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write range rules | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| translateWriterRules | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write rules with sequence value reuse | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write replace rules with multiple values | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write rules in sequence | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Write anonymised and add tags | ✅ | URS [#DWV-REQ-IO-05-002 (Write anonymised DICOM file)](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Read-write synthetic explicit | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Read-write synthetic explicit with rules | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Read-write synthetic implicit | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Read-write synthetic implicit with rules | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Read-write synthetic explicit big endian | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |
| Read-write synthetic explicit BE with rules | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js](/source/tests/dicom/dicomwriter-test-js/) |

### getFramesGeometry

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| gap-fills correctly when frames are in ascending order (sanity check) | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| gap-fills correctly when frames are in descending order (e.g. MaskFactory#toDicom's frame write order) | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| handles more than two out-of-order frames with multiple gaps | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| geometric spacing computed on sorted frame origins | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |

### getSortedFramesGeometry

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| undefined without per-frame functional groups | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| undefined with duplicate origins without volume ids | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| undefined with duplicate origins and inconsistent volume ids | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| multi-volume frame geometries | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |
| frame geometries | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js](/source/tests/dicom/dicomgeometry-test-js/) |

### gui

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawLayer highlightAnnotation unknown id | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |
| DrawLayer highlightAnnotation dim and reset | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |
| DrawLayer highlightAnnotation one at a time | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |
| DrawLayer highlightAnnotation custom | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |
| canCreateCanvas | ✅ | ⚠️ No requirement reference | [generic.test.js](/source/tests/gui/generic-test-js/) |
| CanvasSizeChecker | ✅ | ⚠️ No requirement reference | [generic.test.js](/source/tests/gui/generic-test-js/) |
| InfoLayer creates and updates items without ids | ✅ | ⚠️ No requirement reference | [infoLayer.test.js](/source/tests/gui/infolayer-test-js/) |
| InfoLayer only updates from its own layer group | ✅ | ⚠️ No requirement reference | [infoLayer.test.js](/source/tests/gui/infolayer-test-js/) |
| LayerGroup string id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup creation | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup add remove view layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup add remove draw layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getLayerDetailsFromEvent returns null when no .layer ancestor | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getLayerDetailsFromEvent extracts details from .layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getScaledOffset keeps the center fixed under a new scale | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup constructor with info layer creates info layer div | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup getDivId returns the container div id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup initial scale is {x:1,y:1,z:1} | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| LayerGroup initial offset is {x:0,y:0,z:0} | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setScale updates the scale and fires zoomchange | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setOffset updates the offset and fires offsetchange | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| addTranslation shifts the offset in the opposite direction | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| flipScaleZ negates the base scale z and updates scale | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| addScale multiplies scale by (1 + step) | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| resetZoomPan restores base scale and zero offset | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getAddedScale reflects scale relative to baseScale | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| shouldBind returns false with no view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getMaxWorldSize returns undefined with no layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| includes returns false for undefined id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| includes returns true after addViewLayer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getNumberOfViewLayers counts only view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getViewLayers returns only view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getViewLayers filters with callback | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getDrawLayers returns only draw layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getDrawLayers filters with callback | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getActiveViewLayer returns view layer after addViewLayer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getActiveViewLayer returns undefined for active draw layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getActiveDrawLayer returns draw layer after addDrawLayer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getBaseViewLayer returns the first view layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getBaseViewLayer returns undefined with no view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setActiveLayer fires activelayerchange event | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setActiveLayerById sets the active layer by id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setActiveLayerByDataId sets the active layer by data id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getViewLayersByDataId returns matching view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getDrawLayersByDataId returns matching draw layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| getViewDataIndices returns data ids of all view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setImageSmoothing propagates to view layers only | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| draw delegates to all layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| display delegates flag to all layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| removeLayer fires layerremove event | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| removeLayer throws when the layer is not in the group | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| empty clears all layers and fires layerremove for each | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| removeLayersByDataId removes layers matching the data id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| setShowCrosshair get/set round-trips correctly | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder binds the full position of the same data | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder follows the volume id of the same origin | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder keeps the volume without a matching id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder keeps the target slice on a volume only move | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder follows the in-plane position of a single slice target | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder keeps the in-plane position of a single slice target on a volume only move | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder ignores an unchanged position | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder follows an unchanged index of other data | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder ignores a target still loading | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder does not modify the event value | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| ViewController canSyncVolume | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| PositionBinder syncs the volume id of stage layer groups | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| WindowLevelBinder ignores an event from different data | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| WindowLevelBinder sets the window level values when no preset name is given | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| WindowLevelBinder sets the window level values for a 'manual' preset name | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| WindowLevelBinder sets the preset when the name is known | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| WindowLevelBinder sets the window level values for an unknown preset name | ✅ | ⚠️ No requirement reference | [layerGroup.test.js](/source/tests/gui/layergroup-test-js/) |
| ViewLayer highlightSegment not a mask | ✅ | ⚠️ No requirement reference | [viewLayer.test.js](/source/tests/gui/viewlayer-test-js/) |
| ViewLayer highlightSegment dim and reset | ✅ | ⚠️ No requirement reference | [viewLayer.test.js](/source/tests/gui/viewlayer-test-js/) |
| ViewLayer highlightSegment one at a time | ✅ | ⚠️ No requirement reference | [viewLayer.test.js](/source/tests/gui/viewlayer-test-js/) |
| ViewLayer highlightSegment custom | ✅ | ⚠️ No requirement reference | [viewLayer.test.js](/source/tests/gui/viewlayer-test-js/) |
| ViewLayer shares canvas size checks | ✅ | ⚠️ No requirement reference | [viewLayer.test.js](/source/tests/gui/viewlayer-test-js/) |
| ViewLayer onimagegeometrychange fires basesizechange | ✅ | ⚠️ No requirement reference | [viewLayer.test.js](/source/tests/gui/viewlayer-test-js/) |

### gui DrawLayer getAnnotationAt

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| returns the top most annotation containing the point | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |
| skips hidden annotations | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |
| undefined without current position | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |

### gui DrawLayer setCurrentPosition

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| keeps the time index of a position without one | ✅ | ⚠️ No requirement reference | [drawLayer.test.js](/source/tests/gui/drawlayer-test-js/) |

### gui/Stage

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| initial state: no layer groups, undefined active | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| addLayerGroup creates a layer group and marks it active | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| addLayerGroup: each new group becomes the active one | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| setActiveLayerGroup changes the active layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| setActiveLayerGroup ignores an invalid index | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getLayerGroupByDivId returns the correct group or undefined | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getViewLayersByDataId aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getViewLayers aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getViewLayers forwards the callback to each layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getDrawLayersByDataId aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getDrawLayers aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| getDrawLayers forwards the callback to each layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| setBinders throws on null input | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| setBinders throws on undefined input | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| setBinders accepts an empty list without throwing | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| empty clears all layer groups and resets the active index | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| removeLayersByDataId delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| removeLayerGroup removes the group and updates the count | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| removeLayerGroup clears active index when active group removed | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| removeLayerGroup throws when the group is not found | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| resetZoomPan delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| resetViews delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| draw delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| setImageSmoothing propagates to existing layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| fitToContainer calls fitToContainer on each layer group | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |
| fitToContainer uses minimum ratio across bound groups | ✅ | ⚠️ No requirement reference | [stage.test.js](/source/tests/gui/stage-test-js/) |

### image

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Annotation constructor sets unique non-empty ids and default values | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation instances have unique tracking ids | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation addMetaItem / getMetaItem / getMetaConceptIds | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation addMetaItem warns on duplicate concept id | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation removeMetaItem deletes an existing entry silently | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation canView returns false before init | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getText returns plain textExpr when no quantification | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getText replaces {flags} from quantification | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getText returns empty string for default textExpr | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation isCompatibleView delegates to planeHelper when no planePoints | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation isCompatibleView compares cosines when planePoints set | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getOrientationName returns undefined without planePoints | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getOrientationName returns a string when planePoints set | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation init sets referencedSopInstanceUID and enables canView | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation init sets a 1-based referencedFrameNumber | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getCentroid with volume ids | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation init is a no-op when called a second time | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation init stores planePoints for oblique orientation | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setViewController warns when UID does not match | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setViewController is ignored for incompatible view | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setViewController enables canView for compatible view | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setViewController replaces legacy plane cosines | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setTextExpr warns when no view controller is set | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setTextExpr uses modality-specific text when available | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation setTextExpr falls back to "*" key for unknown modality | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getFactory returns undefined when mathShape is not set | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| Annotation getFactory warns and returns undefined for unsupported shape | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| annotationGroupEventNames contains expected event strings | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup constructor creates an empty editable group | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup constructor accepts a pre-built list | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup setEditable updates flag and fires event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup setColour / getColour round-trip | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup add appends annotation and fires annotationadd | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup add forwards propagate flag in event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup find returns annotation by UID or undefined | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup update replaces annotation and fires event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup update triggers quantification for mathShape key | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup update triggers quantification for textExpr key | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup update skips quantification for unrelated keys | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup update warns when annotation UID is not found | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup remove deletes annotation and fires event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup remove warns when annotation UID is not found | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup remove only removes the targeted annotation | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup setViewController delegates to all annotations | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup meta data set / get / has round-trip | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| AnnotationGroup removeEventListener stops callback from firing | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js](/source/tests/image/annotationgroup-test-js/) |
| PixelBufferDecoder constructor creates a ThreadPool with the default size | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder default event handlers exist and do not throw | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode wires event handlers to pool on first call | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode wires callbacks only on the first call | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode routes jpeg-baseline to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode routes jpeg-lossless to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode routes jpeg2000 to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode routes rle to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode passes buffer, meta and info to task | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder task posts a compact transferred copy | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder decode ignores unknown algorithm names | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| PixelBufferDecoder abort delegates to pool.abort | ✅ | ⚠️ No requirement reference | [decoder.test.js](/source/tests/image/decoder-test-js/) |
| DicomBufferToData uncompressed event sequence | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed data meta and buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData non image data: no buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData parse error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData abort without decoder | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData multi frame: abort at first loaded item, uncompressed no more item nor load | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData multi frame: abort at first loaded item, RLE no more item nor load | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE test-img-00 single frame: decoded buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE test-img-00 multi frame: one data per frame | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE test-img-02 single frame: decoded buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE test-img-02 multi frame: one data per frame | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiframe one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiframe each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiframe multi-volume one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiframe multi-volume each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiple single-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiple single-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiple single-frame one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiple single-frame each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiple multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed structure: multiple multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-volume no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-volume same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-volume same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple single-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple single-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple single-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple single-frame no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple single-frame same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple single-frame same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: multiple multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: unsorted multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: unsorted multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData uncompressed assembled structure: unsorted multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiframe one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiframe each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiframe multi-volume one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiframe multi-volume each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiple single-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiple single-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiple single-frame one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiple single-frame each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiple multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE structure: multiple multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe multi-volume no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe multi-volume same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiframe multi-volume same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple single-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple single-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple single-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple single-frame no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple single-frame same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple single-frame same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: multiple multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: unsorted multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: unsorted multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE assembled structure: unsorted multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: several data indices on one converter | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: items decoded in any order reverse order: data per frame, load after the last item | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: items decoded in any order interleaved data indices | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: missing BitsAllocated for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: missing Rows for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: missing Columns for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| DicomBufferToData RLE: missing Rows and Columns for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js](/source/tests/image/dicombuffertodata-test-js/) |
| getViewFromDOMImage returns data and source | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMImage with URL origin sets info fields | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMImage with File origin sets info fields | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMImage defaults imageUid to 0 when index is falsy | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMImage creates RGB image | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMImage strips alpha channel from pixel data | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMImage sets SeriesInstanceUID in image meta | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMVideo calls onloaditem on first seek (URL origin) | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMVideo calls onloaditem on first seek (File origin) | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMVideo calls onprogress for each frame | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMVideo fires onload and onloadend after last frame | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| getViewFromDOMVideo appends frames and removes listener when done | ✅ | ⚠️ No requirement reference | [domReader.test.js](/source/tests/image/domreader-test-js/) |
| ThresholdFilter getName returns Threshold | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| ThresholdFilter min/max accessors round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| ThresholdFilter setOriginalImage/getOriginalImage round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| ThresholdFilter update returns a new image | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| ThresholdFilter keeps values inside [min, max] | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| ThresholdFilter replaces out-of-range values with imageMin | ✅ | URS [#DWV-REQ-UI-06-001 (Image thresholding)](/tutorials/user-stories#dwv-req-ui-06-001-image-thresholding) | [filter.test.js](/source/tests/image/filter-test-js/) |
| SharpenFilter getName returns Sharpen | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SharpenFilter setOriginalImage/getOriginalImage round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SharpenFilter update returns a new image | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SharpenFilter preserves a uniform image | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SharpenFilter amplifies isolated centre pixel by factor 5 | ✅ | URS [#DWV-REQ-UI-06-002 (Image contrast enhancement)](/tutorials/user-stories#dwv-req-ui-06-002-image-contrast-enhancement) | [filter.test.js](/source/tests/image/filter-test-js/) |
| SobelFilter getName returns Sobel | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SobelFilter setOriginalImage/getOriginalImage round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SobelFilter update returns a new image | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SobelFilter produces zero gradient for a uniform image | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/image/filter-test-js/) |
| SobelFilter detects a vertical step edge | ✅ | URS [#DWV-REQ-UI-06-003 (Image contour extraction)](/tutorials/user-stories#dwv-req-ui-06-003-image-contour-extraction) | [filter.test.js](/source/tests/image/filter-test-js/) |
| Geometry class | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry isSimilar | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry worldToIndex resolves the correct slice for irregular spacing | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry worldToIndex falls back to arithmetic for out-of-range positions | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry worldToIndex and getSliceIndex resolve the correct slice for a real gantry-tilted geometry | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry worldToIndex does not duplicate the mask's last slice at the reference slice just past it | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry getSliceIndex | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry getSliceIndex with time | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry checkTimeOrigins | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry non integer times | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry volume id position | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry large volume ids | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry canSyncVolume | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry time checks and updates | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry setVolumeValues | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry sortOrigins | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry sortOrigins orders origins along a tilted normal | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Geometry canAppendSlice orientation tolerance | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| Image getValue | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image histogram | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image append slice | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image append slice window presets | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image convolute2D | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image transform | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image compose | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| ImageFactory | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| hasValues | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| clone | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image resample keeps volume ids | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| Image getRescaledValuesAtPosition | ✅ | ⚠️ No requirement reference | [image.test.js](/source/tests/image/image-test-js/) |
| ImageHistogram identity RSI | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram rescales non integer values | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram merges equal values from different RSI | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram sorts entries with negative slope | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram unit | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram empty | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram getIntervalPercentages uses rescaled values | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| ImageHistogram getStats matches getStats on values | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js](/source/tests/image/imagehistogram-test-js/) |
| simpleRange iterator | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| Range iterator axial | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| Range iterator coronal | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| Range iterator sagittal | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| RGB iterator | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| getSliceIterator | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| Region iterator | ✅ | ⚠️ No requirement reference | [iterator.test.js](/source/tests/image/iterator-test-js/) |
| LabelingFilter class | ✅ | ⚠️ No requirement reference | [labeling.test.js](/source/tests/image/labeling-test-js/) |
| MaskSegmentHelper constructor reads pre-existing segments | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper constructor initialises meta.custom when absent | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper constructor adds segments array when missing | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper getMask returns the mask image | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper hasSegment and getSegment | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper getNumberOfSegments tracks add/remove | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper addSegment calls updatePaletteColourMap | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper addSegment ignores duplicate segment number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper removeSegment removes the correct segment | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper removeSegment is a no-op for unknown number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper updateSegment replaces an existing segment | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper updateSegment is a no-op for unknown number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper maskHasSegments uses displayValue when available | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper maskHasSegments falls back to segment.number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper maskHasSegments returns false for unknown segments | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper findOverlap returns empty for blank masks | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper findOverlap: identical masks give 100% overlap | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper findOverlap: non-overlapping masks | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper findOverlap: partial overlap gives correct % | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentHelper findOverlap | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js](/source/tests/image/masksegmenthelper-test-js/) |
| MaskSegmentViewHelper isHidden returns false initially | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js](/source/tests/image/masksegmentviewhelper-test-js/) |
| MaskSegmentViewHelper addToHidden makes segment hidden | ✅ | URS [#DWV-REQ-UI-02-004 (Display segmentation)](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation) | [maskSegmentViewHelper.test.js](/source/tests/image/masksegmentviewhelper-test-js/) |
| MaskSegmentViewHelper addToHidden ignores duplicate | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js](/source/tests/image/masksegmentviewhelper-test-js/) |
| MaskSegmentViewHelper removeFromHidden unhides a segment | ✅ | URS [#DWV-REQ-UI-02-004 (Display segmentation)](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation) | [maskSegmentViewHelper.test.js](/source/tests/image/masksegmentviewhelper-test-js/) |
| MaskSegmentViewHelper removeFromHidden is a no-op for unknown | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js](/source/tests/image/masksegmentviewhelper-test-js/) |
| MaskSegmentViewHelper manages multiple segments independently | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js](/source/tests/image/masksegmentviewhelper-test-js/) |
| isLutBitsStored | ✅ | ⚠️ No requirement reference | [modalityLut.test.js](/source/tests/image/modalitylut-test-js/) |
| ModalityLut class | ✅ | ⚠️ No requirement reference | [modalityLut.test.js](/source/tests/image/modalitylut-test-js/) |
| PositionHelper getGeometry returns the image geometry | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getScrollDimIndex returns scroll dim from view | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getMaximumDimValue returns size - 1 | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getMaximumScrollValue returns max scroll index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getCurrentPosition reflects initial index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getCurrentIndex matches initial index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getCurrentPositionDimValue returns index per axis | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getCurrentPositionScrollValue returns z index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getCurrentPositionAtDimValue replaces one axis | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getCurrentPositionAtScrollValue replaces scroll axis | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper setCurrentPosition updates position | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper setCurrentPosition with undefined returns false | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper isPositionInBounds returns true/false correctly | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper setCurrentPositionSafe rejects out-of-bounds | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper getIncrementPosition and getDecrementPosition | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper incrementPosition: moves in bounds, fails at max | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper decrementPosition: moves in bounds, fails at 0 | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper increment/decrementPositionAlongScroll | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper merge throws on incompatible scroll dims | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper merge extends the scroll size | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| PositionHelper merge scrolls a 4D underlay with a 3D overlay at volume > 0 | ✅ | ⚠️ No requirement reference | [positionHelper.test.js](/source/tests/image/positionhelper-test-js/) |
| ResamplingFilter class | ✅ | ⚠️ No requirement reference | [resampling.test.js](/source/tests/image/resampling-test-js/) |
| generateWorkerMessages passes frame views for 4D data | ✅ | ⚠️ No requirement reference | [resampling.test.js](/source/tests/image/resampling-test-js/) |
| ResamplingThread task posts a compact transferred copy | ✅ | ⚠️ No requirement reference | [resampling.test.js](/source/tests/image/resampling-test-js/) |
| Size class | ✅ | ⚠️ No requirement reference | [size.test.js](/source/tests/image/size-test-js/) |
| Index to and from offset | ✅ | ⚠️ No requirement reference | [size.test.js](/source/tests/image/size-test-js/) |
| Index normalise Point | ✅ | ⚠️ No requirement reference | [size.test.js](/source/tests/image/size-test-js/) |
| Size normalise Index | ✅ | ⚠️ No requirement reference | [size.test.js](/source/tests/image/size-test-js/) |
| Spacing class | ✅ | ⚠️ No requirement reference | [spacing.test.js](/source/tests/image/spacing-test-js/) |
| View wlchange event | ✅ | URS [#DWV-REQ-UI-03-001 (Change image window/level)](/tutorials/user-stories#dwv-req-ui-03-001-change-image-windowlevel) | [view.test.js](/source/tests/image/view-test-js/) |
| Playback milliseconds | ✅ | ⚠️ No requirement reference | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data MONO | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data MONO with RSI | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data MONO float | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data MONO int32 | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data MONO no bits stored | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data RGB | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| Generate data timing | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js](/source/tests/image/view-test-js/) |
| View initial index | ✅ | ⚠️ No requirement reference | [view.test.js](/source/tests/image/view-test-js/) |
| View segment highlight | ✅ | ⚠️ No requirement reference | [view.test.js](/source/tests/image/view-test-js/) |
| generateImageDataMonochrome writes correct RGBA values | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js](/source/tests/image/viewmonochrome-test-js/) |
| generateImageDataMonochrome applies windowLut before colour-map lookup | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js](/source/tests/image/viewmonochrome-test-js/) |
| generateImageDataMonochrome alpha check | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js](/source/tests/image/viewmonochrome-test-js/) |
| generateImageDataMonochrome does nothing for an empty iterator | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js](/source/tests/image/viewmonochrome-test-js/) |
| generateImageDataPaletteColor writes correct RGBA for 8-bit data | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js](/source/tests/image/viewpalettecolor-test-js/) |
| generateImageDataPaletteColor right-shifts lut values for 16-bit data | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js](/source/tests/image/viewpalettecolor-test-js/) |
| generateImageDataPaletteColor passes pixel value and index to alpha | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js](/source/tests/image/viewpalettecolor-test-js/) |
| generateImageDataPaletteColor does nothing for empty iterator | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js](/source/tests/image/viewpalettecolor-test-js/) |
| generateImageDataPaletteColor logs info for 16-bit data | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js](/source/tests/image/viewpalettecolor-test-js/) |
| generateImageDataRgb writes RGB triplets verbatim into the buffer | ✅ | ⚠️ No requirement reference | [viewRgb.test.js](/source/tests/image/viewrgb-test-js/) |
| generateImageDataRgb passes RGB triplet and index to alpha | ✅ | ⚠️ No requirement reference | [viewRgb.test.js](/source/tests/image/viewrgb-test-js/) |
| generateImageDataRgb does nothing for an empty iterator | ✅ | ⚠️ No requirement reference | [viewRgb.test.js](/source/tests/image/viewrgb-test-js/) |
| generateImageDataRgb does not alter channel values | ✅ | ⚠️ No requirement reference | [viewRgb.test.js](/source/tests/image/viewrgb-test-js/) |
| generateImageDataYbrFull converts YBR to RGB correctly | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js](/source/tests/image/viewybrfull-test-js/) |
| generateImageDataYbrFull with neutral chroma yields R=G=B=Y | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js](/source/tests/image/viewybrfull-test-js/) |
| generateImageDataYbrFull passes YBR triplet and index to alpha | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js](/source/tests/image/viewybrfull-test-js/) |
| generateImageDataYbrFull does nothing for an empty iterator | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js](/source/tests/image/viewybrfull-test-js/) |
| generateImageDataYbrFull clamps out-of-range RGB values | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js](/source/tests/image/viewybrfull-test-js/) |
| VoiLutLinearFunction class | ✅ | ⚠️ No requirement reference | [voiLut.test.js](/source/tests/image/voilut-test-js/) |
| VoiLutSigmoidFunction class | ✅ | ⚠️ No requirement reference | [voiLut.test.js](/source/tests/image/voilut-test-js/) |
| WindowLevel class | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/image/windowlevel-test-js/) |
| validateWindowLevel | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/image/windowlevel-test-js/) |
| getMinWindowWidth | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/image/windowlevel-test-js/) |
| WindowLut class | ✅ | ⚠️ No requirement reference | [windowLut.test.js](/source/tests/image/windowlut-test-js/) |

### Annotation contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| delegates to the math shape | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| arrow uses the tip to tail segment | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |
| false without a math shape contains | ✅ | ⚠️ No requirement reference | [annotation.test.js](/source/tests/image/annotation-test-js/) |

### getSliceGeometrySpacing

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| undefined for less than two origins | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| throws for zero slice spacing | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| constant spacing, no warning | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| varying spacing: rounded mean and warning | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |

### mergeGeometries

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| rounded orientation | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| different orientation | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |
| 4D volume ids survive a merge with a 3D geometry | ✅ | ⚠️ No requirement reference | [geometry.test.js](/source/tests/image/geometry-test-js/) |

### ImageContour

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ImageContour getDistance | ✅ | ⚠️ No requirement reference | [imageContour.test.js](/source/tests/image/imagecontour-test-js/) |

### ImageFactory

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| test-img-00 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-00 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-01 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-02 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-03 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-04 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-05 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-06 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-07 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-08 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-09 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-10 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| test-img-11 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe - test-img-00 1.2.840.10008.… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe - test-img-00 1.2.840.10008.… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe - test-img-00 1.2.840.10008.… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe - test-img-00 1.2.840.10008.… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe - test-img-00 1.2.840.10008.… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe - test-img-00 1.2.840.10008.… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-slice - test-img-00 1.… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-slice - test-img-00 1.… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-slice - test-img-00 1.… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-slice - test-img-00 1.… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-slice - test-img-00 1.… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-slice - test-img-00 1.… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-volume - test-img-00 1… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-volume - test-img-00 1… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-volume - test-img-00 1… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-volume - test-img-00 1… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-volume - test-img-00 1… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiframe multi-volume - test-img-00 1… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-slice - test-img-00 1.2… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-slice - test-img-00 1.2… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-slice - test-img-00 1.2… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-slice - test-img-00 1.2… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-slice - test-img-00 1.2… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-slice - test-img-00 1.2… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-frame - test-img-00 1.2… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-frame - test-img-00 1.2… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-frame - test-img-00 1.2… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-frame - test-img-00 1.2… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-frame - test-img-00 1.2… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple single-frame - test-img-00 1.2… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple multiframe multi-slice - test-… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple multiframe multi-slice - test-… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple multiframe multi-slice - test-… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple multiframe multi-slice - test-… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple multiframe multi-slice - test-… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multiple multiframe multi-slice - test-… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| time frames frame image: one slice with the frame number as time | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| unsorted frames frames image: origins are sorted | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| unsorted frames frames image: buffer in spatial order | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| unsorted frames frame image: one slice at the frame position | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multi-volume frames: unsorted multiframe multi-volume frame image: frame position and volume id as time | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multi-volume frames: unsorted multiframe multi-volume frames image: slices and volumes | ✅ | URS [#DWV-REQ-IO-07-001 (Load multi-volume data)](/tutorials/user-stories#dwv-req-io-07-001-load-multi-volume-data) | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multi-volume frames: unsorted multiframe multi-volume frames image: append order does not matter | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multi-volume frames: unsorted multiframe multi-volume b-value frame image: frame position and volume id as time | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multi-volume frames: unsorted multiframe multi-volume b-value frames image: slices and volumes | ✅ | URS [#DWV-REQ-IO-07-001 (Load multi-volume data)](/tutorials/user-stories#dwv-req-io-07-001-load-multi-volume-data) | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| multi-volume frames: unsorted multiframe multi-volume b-value frames image: append order does not matter | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |
| duplicate frame positions without volume ids | ✅ | ⚠️ No requirement reference | [imageFactory.test.js](/source/tests/image/imagefactory-test-js/) |

### MaskFactory

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| create: non-overlapping squares, no overlap flag | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| create: throws for incomplete per-frame functional groups | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| create: non-overlapping squares pixel values in label map | ✅ | URS [#DWV-REQ-IO-06-001 (Load DICOM SEG)](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg) | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| create: non-overlapping squares segment collection | ✅ | URS [#DWV-REQ-IO-06-001 (Load DICOM SEG)](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg) | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| toDicom: non-overlapping squares round-trip | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| create: overlapping squares, overlap flag detected | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| create: overlapping squares pixel values in label map | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| create: overlapping squares segment collection | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| toDicom: overlapping squares round-trip | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |

### mergeMaskImages

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| merge: segments from both masks appear in merged metadata | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: pixel data from both masks present in label map | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: conflicting segment number in mask2 is remapped | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: segment collection contains both segments | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge round-trip via toDicom: NumberOfFrames matches combined input | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: brush mask (no #segments) as mask2 pixel data is preserved | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: brush mask (no #segments) as mask1 pixel data is preserved | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: mask2 local slice index is remapped to mask1 slice position | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: wider mask2 geometry is used as merged geometry, mask1 not clipped | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |
| merge: result geometry is the same regardless of input order | ✅ | ⚠️ No requirement reference | [maskFactory.test.js](/source/tests/image/maskfactory-test-js/) |

### MaskImage

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isMask/getHasOverlap defaults differ from a plain Image | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| constructing without a SegmentCollection creates one aliased to the buffer (brush path) | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| constructing with a SegmentCollection uses it as-is (loaded-mask path) | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| segment collection label map follows the buffer after a realloc | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| setAtOffsets keeps the segment collection in sync (e.g. DeleteSegmentCommand / ChangeSegmentColourCommand) | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getOffsets returns offsets matching a value | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| clone copies the segment collection, not just the buffer | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| initializeContour/getContour | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| appendSlice shifts the contour buffer in step with the image buffer | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| appendSlice + brush-add on the new slice keeps segments on distinct, correctly-indexed slices (export round-trip) | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment returns one volume histogram for 3D data | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment resolves segment by trackingUid | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment returns empty array for unknown segment | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment returns a histogram per 4D volume using a 3D mask | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment maps mask slices to image slices by origin | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment rescales with a constant RSI | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment rescales each slice with its own RSI | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment throws when spatial sizes differ | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment throws when orientations differ | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment throws when origins differ | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getLabels is undefined before labeling | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment adds a histogram per label after labeling | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| getHistogramBySegment has no label histograms if labels share slices | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |

### MaskImage getSegmentNumbersAtIndex

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| without overlap | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |
| with overlap | ✅ | ⚠️ No requirement reference | [maskImage.test.js](/source/tests/image/maskimage-test-js/) |

### PlaneHelper identity geo, identity view

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isAquisitionOrientation | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getNativeScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientedVector3D applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetDeOrientedVector3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetDeOrientedPoint3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageOrientedVector3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageDeOrientedVector3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageOrientedPoint3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageDeOrientedPoint3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getOffset3DFromPlaneOffset maps {x:2,y:3} via T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlaneOffsetFromOffset3D inverts getOffset3DFromPlaneOffset | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| offset round-trip: 2D → 3D → 2D | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPositionFromPlanePoint: plane (0,1) k=0 → world | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlanePointFromPosition: world (0,0,1) → plane | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| position round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getCosines returns first two columns of T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getLegacyCosines returns first two columns of L | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientedPositiveXYZ applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |

### PlaneHelper identity geo, coronal view

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isAquisitionOrientation | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getNativeScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientedVector3D applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetDeOrientedVector3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetDeOrientedPoint3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageOrientedVector3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageDeOrientedVector3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageOrientedPoint3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageDeOrientedPoint3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getOffset3DFromPlaneOffset maps {x:2,y:3} via T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlaneOffsetFromOffset3D inverts getOffset3DFromPlaneOffset | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| offset round-trip: 2D → 3D → 2D | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPositionFromPlanePoint: plane (0,1) k=0 → world | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlanePointFromPosition: world (0,0,1) → plane | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| position round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getCosines returns first two columns of T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getLegacyCosines returns first two columns of L | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientedPositiveXYZ applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |

### PlaneHelper coronal geo, identity view

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isAquisitionOrientation | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getNativeScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientedVector3D applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetDeOrientedVector3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetDeOrientedPoint3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageOrientedVector3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageDeOrientedVector3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageOrientedPoint3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getImageDeOrientedPoint3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getOffset3DFromPlaneOffset maps {x:2,y:3} via T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlaneOffsetFromOffset3D inverts getOffset3DFromPlaneOffset | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| offset round-trip: 2D → 3D → 2D | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPositionFromPlanePoint: plane (0,1) k=0 → world | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlanePointFromPosition: world (0,0,1) → plane | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| position round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getCosines returns first two columns of T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getLegacyCosines returns first two columns of L | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientedPositiveXYZ applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |

### PlaneHelper orientation-independent

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getViewOrientation returns the constructor argument | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getTargetOrientation returns a Matrix33 | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| worldToIndex/indexToWorld round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getOffset3DFromPlaneOffset scales by spacing | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |

### PlaneHelper non-zero origin

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getPositionFromPlanePoint adds origin | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| getPlanePointFromPosition subtracts origin | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |
| position round-trip with non-zero origin | ✅ | ⚠️ No requirement reference | [planeHelper.test.js](/source/tests/image/planehelper-test-js/) |

### RtStructFactory

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| create: non-overlapping squares, no overlap flag | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: frame of reference UID | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: non-overlapping squares pixel values in label map | ✅ | URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: non-overlapping squares segment collection | ✅ | URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| toDicom: non-overlapping squares round-trip | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: overlapping squares, overlap flag detected | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: overlapping squares pixel values in label map | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: overlapping squares segment collection | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| toDicom: overlapping squares round-trip | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: square with hole punches out the hole | ✅ | URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| toDicom: square with hole round-trip preserves the hole | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: accepts CLOSEDPLANAR_XOR contours and punches out the hole | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |
| create: keyhole-style single contour with bridge produces correct hole | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js](/source/tests/image/rtstructfactory-test-js/) |

### SegmentCollection

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getLabelMap returns a zero-filled buffer when no frames are added | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getLabelMap writes correct pixels for a single segment | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getLabelMap handles multiple segments on different slices | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getLabelMap is lazily cached: returns the same object on re-call | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getHasOverlap is false when segments share no voxels | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getHasOverlap is true when two segments share a voxel | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getLabelMap first-wins: lower segment number keeps overlap voxel | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getHasOverlap works correctly before getLabelMap is called explicitly | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| setLabelMap stores the buffer and getHasOverlap stays false | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| addFrame merges a second frame into the same (segment, slice) | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getSegmentBuffers (MaskFactory path) preserves overlap pixels per segment | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getSegmentBuffers (brush path) reconstructs from label map | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| updateAtOffset is a no-op when there is no per-segment data | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| updateAtOffset reflects a brush edit into an existing segment (loaded-mask path) | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| updateAtOffset removes a pixel from a segment when erased | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| updateAtOffset moves a pixel from one existing segment to another | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getSegmentBuffers (MaskFactory path) skips slices emptied by edits | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getOtherValueAtOffset returns the overlapping segment's value | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getOtherValueAtOffset returns 0 for a brush-created mask | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| shiftSlices moves entries at or after the threshold, leaves earlier ones alone | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| shiftSlices keeps the content of adjacent slices added in ascending order | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| shiftSlices is a no-op for a brush-created mask (no #segments) | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| shiftSlices invalidates the cached union contour | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getOrBuildUnionContour returns same object when visibility is unchanged | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |
| getOrBuildUnionContour rebuilds when hidden-segment set changes | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js](/source/tests/image/segmentcollection-test-js/) |

### io

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DICOM data loader canloadurl | ✅ | URS [#DWV-REQ-IO-02-001 (Load DICOM discrete URL(s))](/tutorials/user-stories#dwv-req-io-02-001-load-dicom-discrete-urls) | [dicomDataLoader.test.js](/source/tests/io/dicomdataloader-test-js/) |
| load returns early for empty input | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| load throws when no matching loader is found | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| load reads files and fires aggregate events | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| load picks file reader mode from loader type | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| reader error triggers error callback with file source | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| load throws for mixed file types | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| abort aborts active readers and running loader | ✅ | ⚠️ No requirement reference | [filesLoader.test.js](/source/tests/io/filesloader-test-js/) |
| MemoryLoader events single frame | ✅ | URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | [memoryLoader.test.js](/source/tests/io/memoryloader-test-js/) |
| MemoryLoader events multi frame | ✅ | URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | [memoryLoader.test.js](/source/tests/io/memoryloader-test-js/) |
| MemoryLoader events zip | ✅ | URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | [memoryLoader.test.js](/source/tests/io/memoryloader-test-js/) |
| MultipartLoader load - two DICOM parts end-to-end | ✅ | ⚠️ No requirement reference | [multipartLoader.load.test.js](/source/tests/io/multipartloader-load-test-js/) |
| MultipartLoader canLoadMediaType | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader isLoaderName | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader loadFileAs | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader loadUrlAs | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader canLoadFile | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader canLoadUrl | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader canLoadMemory | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader load fires onloadstart and calls parseMultipart | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader load transforms progress: loaded = 50 + inner / 2, index forwarded | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader load: onloaditem by reference; onload fires once per URL | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader load: onloadend resets isLoading then fires | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader load assigns onerror and onabort by reference | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader load with 2 URLs: accumulates parts, fires MemoryLoader once | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| MultipartLoader abort resets isLoading and fires onabort and onloadend | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js](/source/tests/io/multipartloader-test-js/) |
| RAW image loader canloadurl | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader canloadfile | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader canloadmemory | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader content and state helpers | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader load file data and fires callbacks | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader load url data creates object url | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader forwards view conversion errors | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW image loader abort fires abort and loadend | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js](/source/tests/io/rawimageloader-test-js/) |
| RAW video loader canloadurl | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader canloadfile | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader canloadmemory | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader content and state helpers | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader load url converts ArrayBuffer to data uri | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader load file uses source buffer directly | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader delegates metadata event to DOM reader | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader forwards metadata processing errors | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| RAW video loader abort fires abort and loadend | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js](/source/tests/io/rawvideoloader-test-js/) |
| load throws when no matching loader is found | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| load requests urls and fires aggregate events | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| load applies request options and arraybuffer response type | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| http status error triggers onerror with formatted message | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| load throws for mixed url types | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| abort aborts pending requests and running loader | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| DICOMDIR request error forwards source and ends load | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js](/source/tests/io/urlsloader-test-js/) |
| ZIP loader canloadurl | ✅ | URS [#DWV-REQ-IO-02-003 (Load DICOM ZIP URL)](/tutorials/user-stories#dwv-req-io-02-003-load-dicom-zip-url) | [zipLoader.test.js](/source/tests/io/ziploader-test-js/) |

### BidimensionalLine

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| constructor and getters | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| getCentroid returns midpoint | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| getLength returns correct value | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| getSlope returns correct value | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| getDeltaX and getDeltaY | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| quantify returns correct axes (default spacing, no short axis) | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| quantify returns correct axes (with short axis, spacing) | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| quantify throws if getLengthUnit missing | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |

### BidimensionalLine contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| main axis only | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |
| main and short axis | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js](/source/tests/math/bidimensionalline-test-js/) |

### math

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| BucketQueue class | ✅ | ⚠️ No requirement reference | [bucketQueue.test.js](/source/tests/math/bucketqueue-test-js/) |
| Circle class | ✅ | URS [#DWV-REQ-UI-07-002 (Draw circle)](/tutorials/user-stories#dwv-req-ui-07-002-draw-circle) | [circle.test.js](/source/tests/math/circle-test-js/) |
| Circle quantification | ✅ | URS [#DWV-REQ-UI-07-002 (Draw circle)](/tutorials/user-stories#dwv-req-ui-07-002-draw-circle) | [circle.test.js](/source/tests/math/circle-test-js/) |
| Ellipse class | ✅ | URS [#DWV-REQ-UI-07-003 (Draw ellipse)](/tutorials/user-stories#dwv-req-ui-07-003-draw-ellipse) | [ellipse.test.js](/source/tests/math/ellipse-test-js/) |
| Ellipse quantification | ✅ | URS [#DWV-REQ-UI-07-003 (Draw ellipse)](/tutorials/user-stories#dwv-req-ui-07-003-draw-ellipse) | [ellipse.test.js](/source/tests/math/ellipse-test-js/) |
| getEllipseIndices | ✅ | ⚠️ No requirement reference | [ellipse.test.js](/source/tests/math/ellipse-test-js/) |
| Histogram add | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram keeps negative values | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram empty | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getCountInRange | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getIntervalPercentages | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getIntervalPercentages returns 0 when empty | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getIntervalPercentages uses semi-open bounds | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getIntervalPercentages relative to intervals total | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getIntervalPercentages with unbounded ends | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getIntervalPercentages with less than 2 thresholds | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getStats matches getStats on values | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getStats interpolates median | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Histogram getStats single value | ✅ | ⚠️ No requirement reference | [histogram.test.js](/source/tests/math/histogram-test-js/) |
| Index class | ✅ | ⚠️ No requirement reference | [index.test.js](/source/tests/math/index-test-js/) |
| Index getZeroIndex | ✅ | ⚠️ No requirement reference | [index.test.js](/source/tests/math/index-test-js/) |
| Line class | ✅ | URS [#DWV-REQ-UI-07-007 (Draw ruler)](/tutorials/user-stories#dwv-req-ui-07-007-draw-ruler) | [line.test.js](/source/tests/math/line-test-js/) |
| Angle between lines | ✅ | URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | [line.test.js](/source/tests/math/line-test-js/) |
| areOrthogonal | ✅ | ⚠️ No requirement reference | [line.test.js](/source/tests/math/line-test-js/) |
| Perpendicular line | ✅ | ⚠️ No requirement reference | [line.test.js](/source/tests/math/line-test-js/) |
| Line getPerpendicularLineAtDistance | ✅ | ⚠️ No requirement reference | [line.test.js](/source/tests/math/line-test-js/) |
| Line isPointInLineRange | ✅ | ⚠️ No requirement reference | [line.test.js](/source/tests/math/line-test-js/) |
| Matrix33 class | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 tostring | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 multiply vector | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 multiply | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 inverse | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 abs | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 asOneAndZeros | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| Matrix33 factories | ✅ | ⚠️ No requirement reference | [matrix.test.js](/source/tests/math/matrix-test-js/) |
| isSimilar | ✅ | ⚠️ No requirement reference | [number.test.js](/source/tests/math/number-test-js/) |
| isAboveEpsilon | ✅ | ⚠️ No requirement reference | [number.test.js](/source/tests/math/number-test-js/) |
| precisionRound | ✅ | ⚠️ No requirement reference | [number.test.js](/source/tests/math/number-test-js/) |
| orientation matrix factories | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getOrientationFromCosines | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getOrientationStringLPS | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getOrientationName | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getOrientationStringLPS all codes | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getDisplayOrientation | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getViewFlips previous table | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| getViewFlips all codes | ✅ | ⚠️ No requirement reference | [orientation.test.js](/source/tests/math/orientation-test-js/) |
| Path class | ✅ | URS [#DWV-REQ-UI-07-004 (Draw free hand)](/tutorials/user-stories#dwv-req-ui-07-004-draw-free-hand) | [path.test.js](/source/tests/math/path-test-js/) |
| Point2D class | ✅ | ⚠️ No requirement reference | [point.test.js](/source/tests/math/point-test-js/) |
| Point3D class | ✅ | ⚠️ No requirement reference | [point.test.js](/source/tests/math/point-test-js/) |
| Point class | ✅ | ⚠️ No requirement reference | [point.test.js](/source/tests/math/point-test-js/) |
| Protractor class | ✅ | URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | [protractor.test.js](/source/tests/math/protractor-test-js/) |
| Protractor quantification | ✅ | URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | [protractor.test.js](/source/tests/math/protractor-test-js/) |
| Rectangle class | ✅ | URS [#DWV-REQ-UI-07-006 (Draw rectangle)](/tutorials/user-stories#dwv-req-ui-07-006-draw-rectangle) | [rectangle.test.js](/source/tests/math/rectangle-test-js/) |
| Rectangle quantification | ✅ | URS [#DWV-REQ-UI-07-006 (Draw rectangle)](/tutorials/user-stories#dwv-req-ui-07-006-draw-rectangle) | [rectangle.test.js](/source/tests/math/rectangle-test-js/) |
| Rectangle getRectangleIndices | ✅ | ⚠️ No requirement reference | [rectangle.test.js](/source/tests/math/rectangle-test-js/) |
| ROI class | ✅ | URS [#DWV-REQ-UI-07-008 (Draw ROI)](/tutorials/user-stories#dwv-req-ui-07-008-draw-roi) | [roi.test.js](/source/tests/math/roi-test-js/) |
| getBasicStats | ✅ | ⚠️ No requirement reference | [stats.test.js](/source/tests/math/stats-test-js/) |
| getFullStats | ✅ | ⚠️ No requirement reference | [stats.test.js](/source/tests/math/stats-test-js/) |
| GUID | ✅ | ⚠️ No requirement reference | [stats.test.js](/source/tests/math/stats-test-js/) |
| Vector3D class | ✅ | ⚠️ No requirement reference | [vector.test.js](/source/tests/math/vector-test-js/) |
| Vector3D crossProduct | ✅ | ⚠️ No requirement reference | [vector.test.js](/source/tests/math/vector-test-js/) |
| Vector3D dotProduct | ✅ | ⚠️ No requirement reference | [vector.test.js](/source/tests/math/vector-test-js/) |

### math circle contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Circle contains | ✅ | ⚠️ No requirement reference | [circle.test.js](/source/tests/math/circle-test-js/) |

### math ellipse contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Ellipse contains | ✅ | ⚠️ No requirement reference | [ellipse.test.js](/source/tests/math/ellipse-test-js/) |

### math line contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getDistanceToSegment | ✅ | ⚠️ No requirement reference | [line.test.js](/source/tests/math/line-test-js/) |
| Line contains | ✅ | ⚠️ No requirement reference | [line.test.js](/source/tests/math/line-test-js/) |

### math point contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Point2D contains | ✅ | ⚠️ No requirement reference | [point.test.js](/source/tests/math/point-test-js/) |

### math protractor contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Protractor contains | ✅ | ⚠️ No requirement reference | [protractor.test.js](/source/tests/math/protractor-test-js/) |

### math rectangle contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Rectangle contains | ✅ | ⚠️ No requirement reference | [rectangle.test.js](/source/tests/math/rectangle-test-js/) |

### math roi contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ROI contains | ✅ | ⚠️ No requirement reference | [roi.test.js](/source/tests/math/roi-test-js/) |

### Brush

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| exposes expected tool events, help, and init | ✅ | ⚠️ No requirement reference | [brush.test.js](/source/tests/tools/brush-test-js/) |
| keydown forwards to app with Brush context | ✅ | ⚠️ No requirement reference | [brush.test.js](/source/tests/tools/brush-test-js/) |
| keydown adjusts brush size and mode via BrushDragBehavior | ✅ | ⚠️ No requirement reference | [brush.test.js](/source/tests/tools/brush-test-js/) |
| contextmenu prevents the default browser menu | ✅ | ⚠️ No requirement reference | [brush.test.js](/source/tests/tools/brush-test-js/) |
| activate(false) cancels the current brush action | ✅ | ⚠️ No requirement reference | [brush.test.js](/source/tests/tools/brush-test-js/) |
| setFeatures forwards to brush drag behavior | ✅ | ⚠️ No requirement reference | [brush.test.js](/source/tests/tools/brush-test-js/) |

### tools/draw

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Draw extends LayerGroupPointer and EventTarget | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| getEventNames, getOptionsType, init | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| setOptions forwards to drag and tap behaviors | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| hasShape reflects options on tap behavior | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| setFeatures forwards mouseOverCursor to shape handler | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| Escape calls resetPlacement on drag and tap behaviors | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| cancel calls resetPlacement on drag and tap behaviors | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| keydown forwards to app when tap inactive | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| keydown does not forward to app when tap placement is active | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| activate wires draw layers for shape handler and position listener | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| activate(false) removes position listener and calls shape mouse out | ✅ | ⚠️ No requirement reference | [draw.test.js](/source/tests/tools/draw-test-js/) |
| Delete removes annotation via undo stack | ✅ | URS [#DWV-REQ-UI-08-001 (Draw delete)](/tutorials/user-stories#dwv-req-ui-08-001-draw-delete) | [draw.test.js](/source/tests/tools/draw-test-js/) |

### tools/filter

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Filter getOptionsType returns instance | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter getEventNames lists filterrun and filterundo | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter setOptions builds filter instances | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter hasFilter returns entry when defined | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter setFeatures throws for unknown filter name | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter keydown forwards to app with Filter context | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter activate wires filterrun/filterundo to Filter listeners | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Filter setFeatures selects filter and optional run dispatches command | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Threshold run throws without dataId | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Threshold run executes filter command and pushes undo | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Sharpen run throws without dataId | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Sharpen run executes filter command and pushes undo | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Sobel run throws without dataId | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |
| Sobel run executes filter command and pushes undo | ✅ | ⚠️ No requirement reference | [filter.test.js](/source/tests/tools/filter-test-js/) |

### Floodfill

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| constructs as Floodfill / LayerGroupPointer / EventTarget | ✅ | ⚠️ No requirement reference | [floodfill.test.js](/source/tests/tools/floodfill-test-js/) |
| drag + wheel stack handles lifecycle without throwing | ✅ | ⚠️ No requirement reference | [floodfill.test.js](/source/tests/tools/floodfill-test-js/) |
| keydown sets tool context and forwards to app | ✅ | ⚠️ No requirement reference | [floodfill.test.js](/source/tests/tools/floodfill-test-js/) |

### tools/layerGroupPointer

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| LayerGroupPointer extends EventTarget | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mousedown starts drag when canStart; mousemove updates drag | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseout ends active drag and calls hoverBehavior.onEnd | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseout calls hoverBehavior.onEnd when drag is inactive | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseout clears pressed-button state so hover moves resume | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseout calls tapBehavior.onEnd when tap is active | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchstart, touchmove, touchend drive drag lifecycle | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchstart with two touches ends active one-finger drag | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| two-touch events drive TwoTouchBehavior lifecycle | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| cancel ends active TwoTouchBehavior | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mousedown does not start drag when canStart returns false | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| undefined dragBehavior skips drag; hover and tap still work | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mousemove calls hoverBehavior.onUpdate when drag is inactive | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| wheel calls onWheel, preventDefault, and onWheelTick on tick | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| wheel without wheelBehavior does not prevent default | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| wheel onWheel each move; onWheelTick when tick threshold met | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseup invokes tap when there was no move | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseup does reset active drag if pointer did not move | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseup does not tap after mousemove past tolerance | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseup still taps after a small mousemove within tolerance | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseup taps on a live tolerance check: a move far from the down point that returns within tolerance still taps | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| mouseup invokes tap when tap is active even after mousemove | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| cancel clears long-touch timer | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchstart schedules dblclick after default delay | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchmove clears long-touch dblclick timer | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchstart prevents default without long-touch delay | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchstart prevents default with two touches | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| preventDefault is only called on non passive interaction events | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |
| touchcancel clears long-touch timer and resets drag | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js](/source/tests/tools/layergrouppointer-test-js/) |

### Livewire

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| constructs as Livewire / LayerGroupPointer / EventTarget | ✅ | ⚠️ No requirement reference | [livewire.test.js](/source/tests/tools/livewire-test-js/) |
| tap + wheel stack handles lifecycle without throwing | ✅ | ⚠️ No requirement reference | [livewire.test.js](/source/tests/tools/livewire-test-js/) |
| keydown sets tool context and forwards to app | ✅ | ⚠️ No requirement reference | [livewire.test.js](/source/tests/tools/livewire-test-js/) |

### Opacity

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [opacity.test.js](/source/tests/tools/opacity-test-js/) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [opacity.test.js](/source/tests/tools/opacity-test-js/) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [opacity.test.js](/source/tests/tools/opacity-test-js/) |

### Scroll

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [scroll.test.js](/source/tests/tools/scroll-test-js/) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [scroll.test.js](/source/tests/tools/scroll-test-js/) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [scroll.test.js](/source/tests/tools/scroll-test-js/) |
| forwards the tap behavior events | ✅ | ⚠️ No requirement reference | [scroll.test.js](/source/tests/tools/scroll-test-js/) |

### WindowLevel

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/tools/windowlevel-test-js/) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/tools/windowlevel-test-js/) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/tools/windowlevel-test-js/) |
| should handle activeViewLayerOnly feature | ✅ | ⚠️ No requirement reference | [windowLevel.test.js](/source/tests/tools/windowlevel-test-js/) |

### ZoomAndPan

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [zoomPan.test.js](/source/tests/tools/zoompan-test-js/) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [zoomPan.test.js](/source/tests/tools/zoompan-test-js/) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [zoomPan.test.js](/source/tests/tools/zoompan-test-js/) |
| should call cancel when deactivated | ✅ | ⚠️ No requirement reference | [zoomPan.test.js](/source/tests/tools/zoompan-test-js/) |
| forwards the tap behavior events | ✅ | ⚠️ No requirement reference | [zoomPan.test.js](/source/tests/tools/zoompan-test-js/) |

### decoders

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RleDecoder runs literal run | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder runs replicate run | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder runs mixed runs | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder runs -128 is a no-op | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder runs odd segment padded with zero | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder runs fragment not at the start of its buffer | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder 8 bits unsigned | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder 8 bits signed | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder 16 bits unsigned | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder 16 bits signed | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder RGB planar configuration 0: interleaved | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |
| RleDecoder RGB planar configuration 1: by plane | ✅ | ⚠️ No requirement reference | [rle.test.js](/source/tests/decoders/dwv/rle-test-js/) |

### BrushDragBehavior

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| canStart is false when active layer is not a ViewLayer | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |
| canStart is false when selected segment is undefined | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |
| canStart is false when series is blacklisted | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |
| canStart is true with ViewLayer, segment, not blacklisted | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |
| setFeatures forwards blacklist used by canStart | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |
| onStart with right button fires erasingactivated | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |
| onEnd after right-button stroke fires erasingdeactivated | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js](/source/tests/tools/behaviors/brushdragbehavior-test-js/) |

### BrushMaskPaint

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| defaults: brush size 10, mode del, no segment | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js](/source/tests/tools/behaviors/brushmaskpaint-test-js/) |
| setFeatures clamps brush size to range | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js](/source/tests/tools/behaviors/brushmaskpaint-test-js/) |
| brushSizeAdd dispatches brushsizechange when size changes | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js](/source/tests/tools/behaviors/brushmaskpaint-test-js/) |
| brushSizeAdd does not dispatch when clamped unchanged | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js](/source/tests/tools/behaviors/brushmaskpaint-test-js/) |
| setBrushMode delegates to setFeatures | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js](/source/tests/tools/behaviors/brushmaskpaint-test-js/) |
| setFeatures updates selected segment number | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js](/source/tests/tools/behaviors/brushmaskpaint-test-js/) |

### brushPaintMessages

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| formatString replaces {0} with first value | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js](/source/tests/tools/behaviors/brushpaintmessages-test-js/) |
| formatString replaces multiple placeholders in order | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js](/source/tests/tools/behaviors/brushpaintmessages-test-js/) |
| formatString uses empty string for missing values | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js](/source/tests/tools/behaviors/brushpaintmessages-test-js/) |
| ERROR_MESSAGES.brush contains expected stable keys used by brush tooling | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js](/source/tests/tools/behaviors/brushpaintmessages-test-js/) |

### tools/behaviors

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DoubleClickBehavior onDoubleClick is a no-op by default | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| WindowLevelDoubleClickBehavior initializes with dataController and default activeViewLayerOnly=true | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| WindowLevelDoubleClickBehavior setActiveViewLayerOnly changes configuration | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| WindowLevelDoubleClickBehavior onDoubleClick sets window center from clicked pixel | ✅ | URS [#DWV-REQ-UI-05-001 (Window/Level tool)](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool) | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| WindowLevelDoubleClickBehavior onDoubleClick does nothing when no view layer | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| WindowLevelDoubleClickBehavior onDoubleClick does nothing when layer is not monochrome | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| WindowLevelDoubleClickBehavior onDoubleClick creates WindowLevel from pixel intensity | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| PlayDoubleClickBehavior onDoubleClick calls play() on the view controller | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| PlayDoubleClickBehavior onDoubleClick does nothing when no view layer | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js](/source/tests/tools/behaviors/doubleclickbehavior-test-js/) |
| DragStep stores points and computes delta Scalar2D | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep computes negative deltas | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThresholdX returns true when no threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThresholdX returns true when abs(dx) >= threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThresholdX returns false when abs(dx) < threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThresholdY returns true when no threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThresholdY returns true when abs(dy) >= threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThreshold returns true when either X or Y passes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep passesThreshold returns false when neither X nor Y passes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep handles negative thresholds as no threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep omitted threshold options default both axes to zero | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragStep partial threshold treats missing axis as zero (no minimum) | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior DragBehavior extends EventTarget | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior is not active initially | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior canStart returns true by default | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onStart makes behavior active | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onStart accepts optional layerGroup and pointerStart context | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onUpdate before onStart throws (no anchor point) | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior prevPoint getter matches onStart and null after onEnd | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior during onDrag prevPoint is current move endpoint | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onEnd makes behavior inactive | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior reset clears drag state like onEnd | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onUpdate passes layerGroup through to onDrag | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onUpdate calls onDrag when threshold passes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onUpdate does not call onDrag when threshold fails | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior onUpdate advances prevPoint before onDrag for next step | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior setDragThreshold changes drag sensitivity | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| DragBehavior constructor defaults threshold to zero on both axes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| WindowLevelDragBehavior initializes with default activeViewLayerOnly=true | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| WindowLevelDragBehavior setActiveViewLayerOnly changes the configuration | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| WindowLevelDragBehavior canStart returns false when no monochrome layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| WindowLevelDragBehavior canStart returns true when monochrome layer available | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| WindowLevelDragBehavior activeViewLayerOnly false: first monochrome active layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| WindowLevelDragBehavior onDrag updates window level with dy delta | ✅ | URS [#DWV-REQ-UI-05-001 (Window/Level tool)](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool) | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior initializes with 15px threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior canStart returns false when no view layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior canStart returns true when view layer exists | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior canStart true when draw layer references view layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior onDrag decrements scroll when dy > 0 and canScroll | ✅ | URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior onDrag increments scroll when dy < 0 and canScroll | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| ScrollDragBehavior onDrag increments dimension 3 when dx > 0 and moreThanOne(3) | ✅ | URS [#DWV-REQ-UI-03-005 (Change image volume)](/tutorials/user-stories#dwv-req-ui-03-005-change-image-volume) | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| OpacityDragBehavior canStart returns false when no active layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| OpacityDragBehavior canStart returns true when active layer exists | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| OpacityDragBehavior onDrag updates opacity when thresholdX passes | ✅ | URS [#DWV-REQ-UI-05-005 (Opacity tool)](/tutorials/user-stories#dwv-req-ui-05-005-opacity-tool) | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| OpacityDragBehavior onDrag does not update opacity when thresholdX fails | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| PanDragBehavior onDrag translates using display deltas in plane space | ✅ | URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| PanDragBehavior onDrag does nothing when no view layer and no draw reference | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| PanDragBehavior onDrag uses view layer resolved from active draw layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js](/source/tests/tools/behaviors/dragbehavior-test-js/) |
| HoverBehavior onUpdate is a no-op by default | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| HoverBehavior onEnd is a no-op by default | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior initializes with tooltipEnabled=false by default | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior setTooltipEnabled changes configuration | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior onUpdate shows tooltip when enabled | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior onUpdate does not show tooltip when disabled | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior onEnd removes tooltip | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior onEnd does nothing before any hover | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TooltipHoverBehavior onUpdate with enabled=true tracks current layer group | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js](/source/tests/tools/behaviors/hoverbehavior-test-js/) |
| TapBehavior TapBehavior extends EventTarget | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| TapBehavior default onTap does not set active | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| TapBehavior reset clears an in-progress multi-tap session | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| TapBehavior sticky onTap does set active | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap sets current position from tap point | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap does nothing when no view layer | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap converts display coords to plane coords | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap on an annotation fires tap with the annotation | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap on a segment fires tap with the segments | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap on empty space fires tap with empty hits | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| PositionSetTapBehavior onTap fires no tap when no view layer | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js](/source/tests/tools/behaviors/tapbehavior-test-js/) |
| TwoTouchBehavior isActive returns false by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| TwoTouchBehavior onStart is a no-op by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| TwoTouchBehavior onUpdate returns false by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| TwoTouchBehavior onEnd is a no-op by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior isActive returns false initially | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior isActive returns true after onStart | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior onStart stores the initial touch line | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior onUpdate returns true when points move (zoom) | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior onUpdate returns false when not active | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior onUpdate zooms when line length ratio != 1 | ✅ | URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior onUpdate scrolls when points move vertically with ratio=1 | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior onEnd clears the active state | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior can be restarted after onEnd | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior handles zoom in correctly | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| ZoomScrollTwoTouchBehavior handles zoom out correctly | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js](/source/tests/tools/behaviors/twotouchbehavior-test-js/) |
| WheelBehavior onWheel is a no-op by default | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| WheelBehavior onWheelTick is a no-op by default | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ScrollWheelBehavior onWheelTick increments scroll when up=true and canScroll | ✅ | URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ScrollWheelBehavior onWheelTick decrements scroll when up=false and canScroll | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ScrollWheelBehavior onWheelTick increments dimension 3 when up=true and moreThanOne(3) | ✅ | URS [#DWV-REQ-UI-03-005 (Change image volume)](/tutorials/user-stories#dwv-req-ui-03-005-change-image-volume) | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ScrollWheelBehavior onWheelTick decrements dimension 3 when up=false and moreThanOne(3) | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ZoomWheelBehavior onWheel zooms when layerGroup is defined | ✅ | URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ZoomWheelBehavior onWheel does nothing when layerGroup is undefined | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| ZoomWheelBehavior onWheel computes correct zoom step | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js](/source/tests/tools/behaviors/wheelbehavior-test-js/) |
| WheelTick initializes with sum=0 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick isTick returns false initially | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick getSum returns accumulated spin | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick add accumulates spin from wheel events | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick add handles negative deltaY | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick isTick returns true when abs(sum) >= 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick isTick returns false when abs(sum) < 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick clear resets accumulation | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick isTick returns true for negative threshold | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick multiple events can reach tick threshold | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick can accumulate multiple ticks | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick clear works after multiple events | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick handles trackpad small delta values | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick handles mouse wheel large delta values | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick wheelDeltaY undefined falls back to deltaY normalization | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick normalizes positive wheelDeltaY to 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick normalizes negative wheelDeltaY to -1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick handles wheelDeltaY below threshold as trackpad | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |
| WheelTick isTick boundary at exactly 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js](/source/tests/tools/behaviors/wheeltick-test-js/) |

### tools/behaviors/drawDragBehavior

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawDragBehavior extends DragBehavior / EventTarget | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| canStart is false until a two-point shape is configured | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| setOptions / setFeatures forward to preview | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| onStart dispatches warn when placement cannot begin | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| onStart calls shapeHandler and activates drag when placement begins | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| resetPlacement clears drag active state | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| onDrag skips preview when plane point is invalid | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |
| drag session creates a valid rectangle after start, move, end | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js](/source/tests/tools/behaviors/drawdragbehavior-test-js/) |

### tools/behaviors/drawPreview

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| hasShape is false before setOptions | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| setOptions and setFeatures register shape and getNPoints | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| setFeatures throws for unknown shape name | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| tryBeginPlacement returns false when shape is not configured | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| tryBeginPlacement returns true when draw layer exists and shape is set | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| getCannotCreateReason mentions base data when base image is resampled | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| getCannotCreateReason mentions reference when ref validator fails | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| resetPlacement does not throw when no preview exists | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| RectangleFactory registers via setOptions | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |
| onFinalPoints creates a valid rectangle annotation end-to-end | ✅ | ⚠️ No requirement reference | [drawPreview.test.js](/source/tests/tools/behaviors/drawpreview-test-js/) |

### tools/behaviors/drawTapBehavior

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawTapBehavior extends TapBehavior / EventTarget | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| hasShape reflects DrawPreview options | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| onTap dispatches warn when draw layer cannot be created | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| onTap begins placement and disableAndResetEditor when allowed | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| resetPlacement clears tap session | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| onUpdate skips preview when plane point is invalid | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| second tap at same coordinates does not duplicate point | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |
| two taps create a valid rectangle annotation end-to-end | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js](/source/tests/tools/behaviors/drawtapbehavior-test-js/) |

### tools/shapes/arrow

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ArrowFactory.supports matches ArrowAnnotator.supports | ✅ | ⚠️ No requirement reference | [arrow.test.js](/source/tests/tools/shapes/arrow-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [arrow.test.js](/source/tests/tools/shapes/arrow-test-js/) |
| setAnnotationMathShape sets tip and tail like annotator | ✅ | URS [#DWV-REQ-UI-07-001 (Draw arrow)](/tutorials/user-stories#dwv-req-ui-07-001-draw-arrow) | [arrow.test.js](/source/tests/tools/shapes/arrow-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [arrow.test.js](/source/tests/tools/shapes/arrow-test-js/) |

### tools

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| BidimensionalFactory Tier 1 - annotation logic supports returns true only for BidimensionalLine | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic getName, getGroupName, getNPoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape stores a BidimensionalLine | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape initialises short axis to half length | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape sets shortAxisT = 0.5 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape sets shortAxisCenter to midpoint | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape calls setTextExpr and updateQuantification | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic getPointAlongLine: t=0 returns begin, t=1 returns end | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic getPointAlongLine: t=0.5 returns midpoint | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic getShortAxisEndpoints: symmetric perpendicular endpoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic getShortAxisEndpoints: asymmetric L1/L2 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic getShortAxisEndpoints: zero-length line returns mid,mid | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic updateAnnotationOnTranslation shifts begin, end and center | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 1 - annotation logic updateAnnotationOnTranslation preserves short axis scalars | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup has correct name, id and visibility | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup has 8 children | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup contains all named child shapes | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup main axis has correct points | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup short axis has correct initial points | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering short axis is dashed before any interaction | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering short axis is solid after hasShortAxisInteraction is true | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering getAnchors returns 4 anchors | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering getAnchors anchor0/anchor1 are at long axis endpoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering getAnchors anchor2/anchor3 are at short axis endpoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering constrainAnchorMove is no-op for long axis anchors | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering constrainAnchorMove updates shortAxisT and L1 for anchor2 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering constrainAnchorMove updates L2 for anchor3 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateAnnotationOnAnchorMove updates long axis from anchors | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateAnnotationOnAnchorMove preserves short axis L1/L2 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateAnnotationOnAnchorMove ignores orphaned anchor | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateShapeGroupOnAnchorMove updates main axis after anchor0 move | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateShortAxisToSolid removes the dash from short axis | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateLabelContent delegates to labelFactory | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| BidimensionalFactory Tier 2 - Konva rendering updateConnector updates the connector line | ✅ | ⚠️ No requirement reference | [bidimensional.test.js](/source/tests/tools/shapes/bidimensional-test-js/) |
| RectangleAnnotator supports: true for Rectangle, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator isComplete always true | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator setAnnotationMathShape creates Rectangle from 2 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator setAnnotationMathShape normalises flipped coords | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator setAnnotationMathShape calls hooks | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator setAnnotationMathShape sets default label {surface} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator updateAnnotationOnTranslation shifts both corners | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator updateAnnotationOnAnchorMove rebuilds Rectangle from corners | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RectangleAnnotator getAnchors returns 4 corners | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator supports: true for Circle, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator setAnnotationMathShape from center + edge point | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator setAnnotationMathShape radius is Euclidean distance (3-4-5) | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator setAnnotationMathShape calls hooks | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator setAnnotationMathShape sets default label {surface} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator updateAnnotationOnTranslation shifts center, keeps radius | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator constrainAnchorMove locks horizontal anchors to same y | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator constrainAnchorMove locks vertical anchors to same x | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator updateAnnotationOnAnchorMove updates radius | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| CircleAnnotator getAnchors returns 4 cardinal points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator supports: true for Ellipse, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator setAnnotationMathShape computes a and b from two points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator setAnnotationMathShape calls hooks | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator setAnnotationMathShape sets default label {surface} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator updateAnnotationOnTranslation shifts center, keeps radii | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator constrainAnchorMove locks horizontal anchors | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator constrainAnchorMove locks vertical anchors | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator updateAnnotationOnAnchorMove anchor0 updates radiusX | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator updateAnnotationOnAnchorMove anchor2 updates radiusY | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| EllipseAnnotator getAnchors returns 4 cardinal points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator supports: true for Line, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator setAnnotationMathShape stores a Line from 2 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator setAnnotationMathShape sets default label {length} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator updateAnnotationOnTranslation shifts both endpoints | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator updateAnnotationOnAnchorMove: anchor1 updates end | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator updateAnnotationOnAnchorMove: anchor0 updates begin | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RulerAnnotator getAnchors returns [begin, end] | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator supports: true for Point2D, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator setAnnotationMathShape sets mathShape and referencePoints | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator setAnnotationMathShape sets default label empty string | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator updateAnnotationOnTranslation shifts both endpoints | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator updateAnnotationOnAnchorMove: anchor0 updates tip | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator updateAnnotationOnAnchorMove: anchor1 updates tail | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ArrowAnnotator getAnchors returns [tip, tail] | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator supports: true for ROI, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator setAnnotationMathShape stores all points as ROI | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator setAnnotationMathShape sets default label empty string | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator updateAnnotationOnTranslation shifts all points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator updateAnnotationOnAnchorMove updates only the moved vertex | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| RoiAnnotator getAnchors returns one position per vertex | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator supports: true for Protractor, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator isComplete: true for 3 points, false for 2 | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator setAnnotationMathShape stores all 3 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator setAnnotationMathShape sets default label {angle} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator updateAnnotationOnTranslation shifts all 3 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator updateAnnotationOnAnchorMove: anchor0 updates point 0 | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| ProtractorAnnotator getAnchors returns 3 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js](/source/tests/tools/shapes/shapeannotators-test-js/) |
| shapePainters RectanglePainter createShape returns Konva.Rect with geometry | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RectanglePainter updateShape updates position and size | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RectanglePainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters CirclePainter createShape returns Konva.Circle with center/radius | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters CirclePainter updateShape updates radius (center is immutable) | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters CirclePainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters EllipsePainter createShape returns Konva.Ellipse with radii | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters EllipsePainter updateShape updates radii | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters EllipsePainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RulerPainter createShape returns Konva.Line with 4 flat point values | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RulerPainter updateShape updates line points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RulerPainter createExtras returns 2 tick Konva.Lines | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RulerPainter updateExtras repositions ticks in group | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ArrowPainter createShape returns Konva.Line with tip and tail | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ArrowPainter updateShape updates line points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ArrowPainter createExtras returns 1 triangle Konva.Line | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RoiPainter createShape returns closed Konva.Line with vertex coords | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RoiPainter updateShape updates points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters RoiPainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ProtractorPainter createShape with 2 points returns Konva.Line (partial) | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ProtractorPainter createShape with 3 points returns 6-coord Konva.Line | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ProtractorPainter updateShape updates line points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ProtractorPainter createExtras with 2-point protractor returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| shapePainters ProtractorPainter createExtras with 3-point protractor returns arc | ✅ | ⚠️ No requirement reference | [shapePainters.test.js](/source/tests/tools/shapes/shapepainters-test-js/) |
| ShapeRenderer (via factory) Rectangle createShapeGroup returns Konva.Group with name and id | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Rectangle createShapeGroup has shape, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Rectangle createShapeGroup shape is Konva.Rect with correct geometry | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Rectangle getAnchors returns 4 corner Ellipses in order | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Rectangle updateShapeGroupOnAnchorMove: anchor0 updates rect | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Rectangle updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Rectangle updateConnector does not throw | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Circle createShapeGroup shape is Konva.Circle with center/radius | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Circle getAnchors returns 4 cardinal Ellipses | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Circle updateShapeGroupOnAnchorMove: anchor1 updates radius | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Circle updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ellipse createShapeGroup shape is Konva.Ellipse with radii | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ellipse getAnchors returns 4 cardinal Ellipses | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ellipse updateShapeGroupOnAnchorMove: anchor2 (bottom) updates b | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ruler createShapeGroup has shape, tick0, tick1, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ruler createShapeGroup shape is Konva.Line with 4 flat coords | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ruler getAnchors returns 2 Ellipses at begin and end | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ruler updateShapeGroupOnAnchorMove updates shape points | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ruler updateShapeGroupOnAnchorMove updates tick positions | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Ruler updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Arrow createShapeGroup has shape, triangle, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Arrow createShapeGroup shape is Konva.Line with 4 flat coords | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Arrow getAnchors returns 2 Ellipses at tip and tail | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Arrow updateShapeGroupOnAnchorMove updates shape points | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) ROI createShapeGroup shape is closed Konva.Line | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) ROI getAnchors returns one Ellipse per vertex | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) ROI updateShapeGroupOnAnchorMove updates vertex | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Protractor createShapeGroup with 3 pts: shape, arc, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Protractor createShapeGroup with 2 pts has only shape child | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Protractor createShapeGroup shape has 6 flat point coords | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Protractor getAnchors returns 3 Ellipses at the 3 points | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Protractor updateShapeGroupOnAnchorMove updates shape line | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |
| ShapeRenderer (via factory) Protractor updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js](/source/tests/tools/shapes/shaperenderer-test-js/) |

### tools/shapes/circle

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| CircleFactory.supports matches CircleAnnotator.supports | ✅ | ⚠️ No requirement reference | [circle.test.js](/source/tests/tools/shapes/circle-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [circle.test.js](/source/tests/tools/shapes/circle-test-js/) |
| setAnnotationMathShape sets circle from two points like annotator | ✅ | ⚠️ No requirement reference | [circle.test.js](/source/tests/tools/shapes/circle-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [circle.test.js](/source/tests/tools/shapes/circle-test-js/) |

### tools/shapes/ellipse

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| EllipseFactory.supports matches EllipseAnnotator.supports | ✅ | ⚠️ No requirement reference | [ellipse.test.js](/source/tests/tools/shapes/ellipse-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [ellipse.test.js](/source/tests/tools/shapes/ellipse-test-js/) |
| setAnnotationMathShape sets ellipse from two points like annotator | ✅ | ⚠️ No requirement reference | [ellipse.test.js](/source/tests/tools/shapes/ellipse-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [ellipse.test.js](/source/tests/tools/shapes/ellipse-test-js/) |

### tools/shapes/protractor

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ProtractorFactory.supports matches ProtractorAnnotator.supports | ✅ | ⚠️ No requirement reference | [protractor.test.js](/source/tests/tools/shapes/protractor-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [protractor.test.js](/source/tests/tools/shapes/protractor-test-js/) |
| setAnnotationMathShape sets protractor from points like annotator | ✅ | ⚠️ No requirement reference | [protractor.test.js](/source/tests/tools/shapes/protractor-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [protractor.test.js](/source/tests/tools/shapes/protractor-test-js/) |

### tools/shapes/rectangle

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RectangleFactory.supports matches RectangleAnnotator.supports | ✅ | ⚠️ No requirement reference | [rectangle.test.js](/source/tests/tools/shapes/rectangle-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [rectangle.test.js](/source/tests/tools/shapes/rectangle-test-js/) |
| setAnnotationMathShape sets rectangle from two corners like annotator | ✅ | ⚠️ No requirement reference | [rectangle.test.js](/source/tests/tools/shapes/rectangle-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [rectangle.test.js](/source/tests/tools/shapes/rectangle-test-js/) |

### tools/shapes/roi

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RoiFactory.supports matches RoiAnnotator.supports | ✅ | ⚠️ No requirement reference | [roi.test.js](/source/tests/tools/shapes/roi-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [roi.test.js](/source/tests/tools/shapes/roi-test-js/) |
| setAnnotationMathShape sets ROI from points like annotator | ✅ | ⚠️ No requirement reference | [roi.test.js](/source/tests/tools/shapes/roi-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [roi.test.js](/source/tests/tools/shapes/roi-test-js/) |

### tools/shapes/ruler

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RulerFactory.supports matches RulerAnnotator.supports | ✅ | ⚠️ No requirement reference | [ruler.test.js](/source/tests/tools/shapes/ruler-test-js/) |
| metadata | ✅ | ⚠️ No requirement reference | [ruler.test.js](/source/tests/tools/shapes/ruler-test-js/) |
| setAnnotationMathShape sets line from two points like annotator | ✅ | ⚠️ No requirement reference | [ruler.test.js](/source/tests/tools/shapes/ruler-test-js/) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [ruler.test.js](/source/tests/tools/shapes/ruler-test-js/) |

## Traceability

### io

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | Simple DICOM parsing | ✅ |
|  | DICOM sequence parsing | ✅ |
|  | Read-write synthetic explicit | ✅ |
|  | Read-write synthetic explicit with rules | ✅ |
|  | Read-write synthetic implicit | ✅ |
|  | Read-write synthetic implicit with rules | ✅ |
|  | Read-write synthetic explicit big endian | ✅ |
|  | Read-write synthetic explicit BE with rules | ✅ |
| URS [#DWV-REQ-IO-01-002 (Load DICOM ZIP file)](/tutorials/user-stories#dwv-req-io-01-002-load-dicom-zip-file) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-02-001 (Load DICOM discrete URL(s))](/tutorials/user-stories#dwv-req-io-02-001-load-dicom-discrete-urls) | DICOM data loader canloadurl | ✅ |
| URS [#DWV-REQ-IO-02-002 (Load DICOM multipart URL)](/tutorials/user-stories#dwv-req-io-02-002-load-dicom-multipart-url) | Parse multipart | ✅ |
| URS [#DWV-REQ-IO-02-003 (Load DICOM ZIP URL)](/tutorials/user-stories#dwv-req-io-02-003-load-dicom-zip-url) | ZIP loader canloadurl | ✅ |
| URS [#DWV-REQ-IO-02-004 (Load DICOMDIR URL)](/tutorials/user-stories#dwv-req-io-02-004-load-dicomdir-url) | DICOMDIR parsing | ✅ |
| URS [#DWV-REQ-IO-02-005 (Window location URL scheme)](/tutorials/user-stories#dwv-req-io-02-005-window-location-url-scheme) | splitUri | ✅ |
|  | getURIQuery | ✅ |
| URS [#DWV-REQ-IO-02-006 (Load Data Manifest URL)](/tutorials/user-stories#dwv-req-io-02-006-load-data-manifest-url) | Parse Manifest | ✅ |
| URS [#DWV-REQ-IO-03-001 (DICOM data load output)](/tutorials/user-stories#dwv-req-io-03-001-dicom-data-load-output) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | MemoryLoader events single frame | ✅ |
|  | MemoryLoader events multi frame | ✅ |
|  | MemoryLoader events zip | ✅ |
| URS [#DWV-REQ-IO-04-002 (DICOM load progress event)](/tutorials/user-stories#dwv-req-io-04-002-dicom-load-progress-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-003 (DICOM load error event)](/tutorials/user-stories#dwv-req-io-04-003-dicom-load-error-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-004 (DICOM load abort event)](/tutorials/user-stories#dwv-req-io-04-004-dicom-load-abort-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-005 (DICOM load item event)](/tutorials/user-stories#dwv-req-io-04-005-dicom-load-item-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-006 (DICOM load event)](/tutorials/user-stories#dwv-req-io-04-006-dicom-load-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-007 (DICOM load end event)](/tutorials/user-stories#dwv-req-io-04-007-dicom-load-end-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-05-001 (Write DICOM file)](/tutorials/user-stories#dwv-req-io-05-001-write-dicom-file) | Write multiframe | ✅ |
| URS [#DWV-REQ-IO-05-002 (Write anonymised DICOM file)](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file) | Write anonymised | ✅ |
|  | Write anonymised and add tags | ✅ |
| URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | toDicom: non-overlapping squares round-trip | ✅ |
|  | toDicom: overlapping squares round-trip | ✅ |
| URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | toDicom: non-overlapping squares round-trip | ✅ |
|  | toDicom: square with hole round-trip preserves the hole | ✅ |
| URS [#DWV-REQ-IO-05-005 (Write DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-05-005-write-dicom-sr-annotations) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-06-001 (Load DICOM SEG)](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg) | create: non-overlapping squares pixel values in label map | ✅ |
|  | create: non-overlapping squares segment collection | ✅ |
| URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | create: non-overlapping squares pixel values in label map | ✅ |
|  | create: non-overlapping squares segment collection | ✅ |
|  | create: square with hole punches out the hole | ✅ |
| URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | Read tid1500 v0 arrow | ✅ |
|  | Read tid1500 v0 circle | ✅ |
|  | Read tid1500 v0 ellipse | ✅ |
|  | Read tid1500 v0 protractor | ✅ |
|  | Read tid1500 v0 rectangle | ✅ |
|  | Read tid1500 v0 roi | ✅ |
|  | Read tid1500 v0 ruler | ✅ |
|  | Read tid1500 v0 bidimensional | ✅ |
| URS [#DWV-REQ-IO-07-001 (Load multi-volume data)](/tutorials/user-stories#dwv-req-io-07-001-load-multi-volume-data) | DataController builds multi-frame files with multiple volumes | ✅ |
|  | DicomSliceDataList buildData guesses volume id tag | ✅ |
|  | multi-volume frames: unsorted multiframe multi-volume frames image: slices and volumes | ✅ |
|  | multi-volume frames: unsorted multiframe multi-volume b-value frames image: slices and volumes | ✅ |

### ui

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-UI-01-001 (Integration in web application)](/tutorials/user-stories#dwv-req-ui-01-001-integration-in-web-application) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | Generate data MONO | ✅ |
|  | Generate data MONO with RSI | ✅ |
|  | Generate data MONO float | ✅ |
|  | Generate data MONO int32 | ✅ |
|  | Generate data MONO no bits stored | ✅ |
|  | Generate data RGB | ✅ |
|  | Generate data timing | ✅ |
| URS [#DWV-REQ-UI-02-002 (Image reorientation)](/tutorials/user-stories#dwv-req-ui-02-002-image-reorientation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-003 (Image overlay)](/tutorials/user-stories#dwv-req-ui-02-003-image-overlay) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-004 (Display segmentation)](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation) | MaskSegmentViewHelper addToHidden makes segment hidden | ✅ |
|  | MaskSegmentViewHelper removeFromHidden unhides a segment | ✅ |
| URS [#DWV-REQ-UI-02-005 (Display annotations)](/tutorials/user-stories#dwv-req-ui-02-005-display-annotations) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-001 (Change image window/level)](/tutorials/user-stories#dwv-req-ui-03-001-change-image-windowlevel) | View wlchange event | ✅ |
| URS [#DWV-REQ-UI-03-002 (Change image position)](/tutorials/user-stories#dwv-req-ui-03-002-change-image-position) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-003 (Change image zoom/pan)](/tutorials/user-stories#dwv-req-ui-03-003-change-image-zoompan) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-004 (Change image opacity)](/tutorials/user-stories#dwv-req-ui-03-004-change-image-opacity) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-005 (Change image volume)](/tutorials/user-stories#dwv-req-ui-03-005-change-image-volume) | ScrollDragBehavior onDrag increments dimension 3 when dx > 0 and moreThanOne(3) | ✅ |
|  | ScrollWheelBehavior onWheelTick increments dimension 3 when up=true and moreThanOne(3) | ✅ |
| URS [#DWV-REQ-UI-04-001 (Views window/level synchronisation)](/tutorials/user-stories#dwv-req-ui-04-001-views-windowlevel-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-002 (Views position synchronisation)](/tutorials/user-stories#dwv-req-ui-04-002-views-position-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-003 (Views zoom/pan synchronisation)](/tutorials/user-stories#dwv-req-ui-04-003-views-zoompan-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-004 (Views opacity synchronisation)](/tutorials/user-stories#dwv-req-ui-04-004-views-opacity-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-05-001 (Window/Level tool)](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool) | WindowLevelDoubleClickBehavior onDoubleClick sets window center from clicked pixel | ✅ |
|  | WindowLevelDragBehavior onDrag updates window level with dy delta | ✅ |
| URS [#DWV-REQ-UI-05-002 (Window/Level presets)](/tutorials/user-stories#dwv-req-ui-05-002-windowlevel-presets) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | ScrollDragBehavior onDrag decrements scroll when dy > 0 and canScroll | ✅ |
|  | ScrollWheelBehavior onWheelTick increments scroll when up=true and canScroll | ✅ |
| URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | PanDragBehavior onDrag translates using display deltas in plane space | ✅ |
|  | ZoomScrollTwoTouchBehavior onUpdate zooms when line length ratio != 1 | ✅ |
|  | ZoomWheelBehavior onWheel zooms when layerGroup is defined | ✅ |
| URS [#DWV-REQ-UI-05-005 (Opacity tool)](/tutorials/user-stories#dwv-req-ui-05-005-opacity-tool) | OpacityDragBehavior onDrag updates opacity when thresholdX passes | ✅ |
| URS [#DWV-REQ-UI-06-001 (Image thresholding)](/tutorials/user-stories#dwv-req-ui-06-001-image-thresholding) | ThresholdFilter replaces out-of-range values with imageMin | ✅ |
| URS [#DWV-REQ-UI-06-002 (Image contrast enhancement)](/tutorials/user-stories#dwv-req-ui-06-002-image-contrast-enhancement) | SharpenFilter amplifies isolated centre pixel by factor 5 | ✅ |
| URS [#DWV-REQ-UI-06-003 (Image contour extraction)](/tutorials/user-stories#dwv-req-ui-06-003-image-contour-extraction) | SobelFilter detects a vertical step edge | ✅ |
| URS [#DWV-REQ-UI-07-001 (Draw arrow)](/tutorials/user-stories#dwv-req-ui-07-001-draw-arrow) | setAnnotationMathShape sets tip and tail like annotator | ✅ |
| URS [#DWV-REQ-UI-07-002 (Draw circle)](/tutorials/user-stories#dwv-req-ui-07-002-draw-circle) | Circle class | ✅ |
|  | Circle quantification | ✅ |
| URS [#DWV-REQ-UI-07-003 (Draw ellipse)](/tutorials/user-stories#dwv-req-ui-07-003-draw-ellipse) | Ellipse class | ✅ |
|  | Ellipse quantification | ✅ |
| URS [#DWV-REQ-UI-07-004 (Draw free hand)](/tutorials/user-stories#dwv-req-ui-07-004-draw-free-hand) | Path class | ✅ |
| URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | Angle between lines | ✅ |
|  | Protractor class | ✅ |
|  | Protractor quantification | ✅ |
| URS [#DWV-REQ-UI-07-006 (Draw rectangle)](/tutorials/user-stories#dwv-req-ui-07-006-draw-rectangle) | Rectangle class | ✅ |
|  | Rectangle quantification | ✅ |
| URS [#DWV-REQ-UI-07-007 (Draw ruler)](/tutorials/user-stories#dwv-req-ui-07-007-draw-ruler) | Line class | ✅ |
| URS [#DWV-REQ-UI-07-008 (Draw ROI)](/tutorials/user-stories#dwv-req-ui-07-008-draw-roi) | ROI class | ✅ |
| URS [#DWV-REQ-UI-08-001 (Draw delete)](/tutorials/user-stories#dwv-req-ui-08-001-draw-delete) | Delete removes annotation via undo stack | ✅ |
| URS [#DWV-REQ-UI-08-002 (Draw action undo/redo)](/tutorials/user-stories#dwv-req-ui-08-002-draw-action-undoredo) | UndoStack | ✅ |
| URS [#DWV-REQ-UI-09-001 (Livewire)](/tutorials/user-stories#dwv-req-ui-09-001-livewire) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-09-002 (Floodfill)](/tutorials/user-stories#dwv-req-ui-09-002-floodfill) | ⚠️ No tests |  |

