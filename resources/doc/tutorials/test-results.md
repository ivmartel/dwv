# Tests Results

## Context

Commit: [51da73f](https://github.com/ivmartel/dwv/commit/51da73fef779c27d0638907695bee8a006ff13a1)

Date: Tue Dec 22 2026 19:02:33 GMT+0100 (Central European Standard Time)

Environement: jsdom ^31.0.1

## Summary
Results: 100% (1908) ✅ - 0% (0) ❌

Total tests: 1908 (skipped: 0, total time: 19744ms)

5% (91) tests with requirement(s), 95% (1813) tests with no requirement, 0% (4) tests with bad requirement reference

54% (38 / 71) tested requirements

## Tests details

### annotation

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Read dwv034 arrow | ✅ | ⚠️ No requirement reference | [annotation.test.js:363](/source/tests/annotation/annotation-test-js/#L363) |
| Read dwv034 circle | ✅ | ⚠️ No requirement reference | [annotation.test.js:372](/source/tests/annotation/annotation-test-js/#L372) |
| Read dwv034 ellipse | ✅ | ⚠️ No requirement reference | [annotation.test.js:381](/source/tests/annotation/annotation-test-js/#L381) |
| Read dwv034 protractor | ✅ | ⚠️ No requirement reference | [annotation.test.js:390](/source/tests/annotation/annotation-test-js/#L390) |
| Read dwv034 rectangle | ✅ | ⚠️ No requirement reference | [annotation.test.js:399](/source/tests/annotation/annotation-test-js/#L399) |
| Read dwv034 roi | ✅ | ⚠️ No requirement reference | [annotation.test.js:408](/source/tests/annotation/annotation-test-js/#L408) |
| Read dwv034 ruler | ✅ | ⚠️ No requirement reference | [annotation.test.js:417](/source/tests/annotation/annotation-test-js/#L417) |
| Read tid1500 v0 arrow | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:430](/source/tests/annotation/annotation-test-js/#L430) |
| Read tid1500 v0 circle | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:441](/source/tests/annotation/annotation-test-js/#L441) |
| Read tid1500 v0 ellipse | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:452](/source/tests/annotation/annotation-test-js/#L452) |
| Read tid1500 v0 protractor | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:463](/source/tests/annotation/annotation-test-js/#L463) |
| Read tid1500 v0 rectangle | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:474](/source/tests/annotation/annotation-test-js/#L474) |
| Read tid1500 v0 roi | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:485](/source/tests/annotation/annotation-test-js/#L485) |
| Read tid1500 v0 ruler | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:496](/source/tests/annotation/annotation-test-js/#L496) |
| BidimensionalLine DICOM SR import/export roundtrip | ✅ | ⚠️ No requirement reference | [annotation.test.js:507](/source/tests/annotation/annotation-test-js/#L507) |
| Read referenced frame number | ✅ | ⚠️ No requirement reference | [annotation.test.js:576](/source/tests/annotation/annotation-test-js/#L576) |
| Read tid1500 v0 bidimensional | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:660](/source/tests/annotation/annotation-test-js/#L660) |
| Read synthetic SR | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotation.test.js:673](/source/tests/annotation/annotation-test-js/#L673) |
| Write TID 1500 annotations | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:273](/source/tests/annotation/annotationwriter-test-js/#L273) |
| Write intensity concept | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:472](/source/tests/annotation/annotationwriter-test-js/#L472) |
| Write character set | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:497](/source/tests/annotation/annotationwriter-test-js/#L497) |
| Write non acquisition plane annotations | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:512](/source/tests/annotation/annotationwriter-test-js/#L512) |
| Write non acquisition plane annotation without view | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:620](/source/tests/annotation/annotationwriter-test-js/#L620) |
| Round trip TID 1500 annotations | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotationWriter.test.js:671](/source/tests/annotation/annotationwriter-test-js/#L671) |
| Round trip non acquisition plane annotations | ✅ | URS [#DWV-REQ-IO-06-003 (Load DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-06-003-load-dicom-sr-annotations) | [annotationWriter.test.js:819](/source/tests/annotation/annotationwriter-test-js/#L819) |
| Non acquisition plane annotation pixel center | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:1015](/source/tests/annotation/annotationwriter-test-js/#L1015) |
| Write annotation without shape | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:1105](/source/tests/annotation/annotationwriter-test-js/#L1105) |
| Write group of annotations without shape | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:1144](/source/tests/annotation/annotationwriter-test-js/#L1144) |
| Round trip annotation without shape | ✅ | ⚠️ No requirement reference | [annotationWriter.test.js:1169](/source/tests/annotation/annotationwriter-test-js/#L1169) |

### app

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| App load ignores the items of a data with an error | ✅ | ⚠️ No requirement reference | [application.test.js:35](/source/tests/app/application-test-js/#L35) |
| App load creates one data per series and object | ✅ | ⚠️ No requirement reference | [application.test.js:145](/source/tests/app/application-test-js/#L145) |
| App load creates a segmentation listed before its image | ✅ | ⚠️ No requirement reference | [application.test.js:212](/source/tests/app/application-test-js/#L212) |
| App load creates a segmentation of a multiframe image | ✅ | ⚠️ No requirement reference | [application.test.js:260](/source/tests/app/application-test-js/#L260) |
| App load creates a segmentation of a multiple single-slice image | ✅ | ⚠️ No requirement reference | [application.test.js:260](/source/tests/app/application-test-js/#L260) |
| App load creates a segmentation of a multiframe multi-slice image | ✅ | ⚠️ No requirement reference | [application.test.js:260](/source/tests/app/application-test-js/#L260) |
| App load creates a segmentation of a multiframe multi-volume image | ✅ | ⚠️ No requirement reference | [application.test.js:260](/source/tests/app/application-test-js/#L260) |
| App load creates a RTSTRUCT segmentation of a multiframe image | ✅ | ⚠️ No requirement reference | [application.test.js:300](/source/tests/app/application-test-js/#L300) |
| App load creates a RTSTRUCT segmentation of a multiple single-slice image | ✅ | ⚠️ No requirement reference | [application.test.js:300](/source/tests/app/application-test-js/#L300) |
| App load creates a RTSTRUCT segmentation of a multiframe multi-slice image | ✅ | ⚠️ No requirement reference | [application.test.js:300](/source/tests/app/application-test-js/#L300) |
| App load creates a RTSTRUCT segmentation of a multiframe multi-volume image | ✅ | ⚠️ No requirement reference | [application.test.js:300](/source/tests/app/application-test-js/#L300) |
| App load reports a segmentation with no referenced series | ✅ | ⚠️ No requirement reference | [application.test.js:338](/source/tests/app/application-test-js/#L338) |
| App load gives the referenced data of a SEG and an RTSTRUCT | ✅ | ⚠️ No requirement reference | [application.test.js:361](/source/tests/app/application-test-js/#L361) |
| DataController getReferencedDataId for annotations | ✅ | ⚠️ No requirement reference | [application.test.js:398](/source/tests/app/application-test-js/#L398) |
| App load error removes only the data of the item | ✅ | ⚠️ No requirement reference | [application.test.js:432](/source/tests/app/application-test-js/#L432) |
| App abortLoad with a data id keeps the other data | ✅ | ⚠️ No requirement reference | [application.test.js:466](/source/tests/app/application-test-js/#L466) |
| App abortLoad after the load end keeps its data | ✅ | ⚠️ No requirement reference | [application.test.js:496](/source/tests/app/application-test-js/#L496) |
| DataController class | ✅ | ⚠️ No requirement reference | [dataController.test.js:77](/source/tests/app/datacontroller-test-js/#L77) |
| DataController builds multi-frame files with shared origins | ✅ | ⚠️ No requirement reference | [dataController.test.js:128](/source/tests/app/datacontroller-test-js/#L128) |
| DataController builds multi-frame files with multiple volumes | ✅ | URS #DWV-REQ-IO-07-001 Load multi-volume data (⚠️ Unknown) | [dataController.test.js:190](/source/tests/app/datacontroller-test-js/#L190) |
| DicomSliceDataList buildData guesses volume id tag | ✅ | URS #DWV-REQ-IO-07-001 Load multi-volume data (⚠️ Unknown) | [dataController.test.js:270](/source/tests/app/datacontroller-test-js/#L270) |
| DicomSliceDataList buildData uses volume id values | ✅ | ⚠️ No requirement reference | [dataController.test.js:307](/source/tests/app/datacontroller-test-js/#L307) |
| DataController sets volume values once loaded | ✅ | ⚠️ No requirement reference | [dataController.test.js:342](/source/tests/app/datacontroller-test-js/#L342) |
| DicomSliceDataList buildData merges meta with correct ids | ✅ | ⚠️ No requirement reference | [dataController.test.js:398](/source/tests/app/datacontroller-test-js/#L398) |
| DicomSliceDataList buildData falls back to AcquisitionTime | ✅ | ⚠️ No requirement reference | [dataController.test.js:424](/source/tests/app/datacontroller-test-js/#L424) |
| DicomSliceDataList buildData respects custom override | ✅ | ⚠️ No requirement reference | [dataController.test.js:453](/source/tests/app/datacontroller-test-js/#L453) |
| DicomSliceDataList buildData throws with no valid candidate | ✅ | ⚠️ No requirement reference | [dataController.test.js:479](/source/tests/app/datacontroller-test-js/#L479) |
| getDataGroupKey | ✅ | ⚠️ No requirement reference | [dataController.test.js:522](/source/tests/app/datacontroller-test-js/#L522) |
| DataController addLoadItem groups the items of a load | ✅ | ⚠️ No requirement reference | [dataController.test.js:575](/source/tests/app/datacontroller-test-js/#L575) |
| DataController addLoadItem appends items of the same data | ✅ | ⚠️ No requirement reference | [dataController.test.js:616](/source/tests/app/datacontroller-test-js/#L616) |
| DataController creates an image with a factory warning | ✅ | ⚠️ No requirement reference | [dataController.test.js:632](/source/tests/app/datacontroller-test-js/#L632) |
| DataController removeLoadData ignores the next items | ✅ | ⚠️ No requirement reference | [dataController.test.js:653](/source/tests/app/datacontroller-test-js/#L653) |
| DrawController group constructor without group creates an empty one | ✅ | ⚠️ No requirement reference | [drawController.test.js:67](/source/tests/app/drawcontroller-test-js/#L67) |
| DrawController group constructor with group uses it | ✅ | ⚠️ No requirement reference | [drawController.test.js:75](/source/tests/app/drawcontroller-test-js/#L75) |
| DrawController group editable flag | ✅ | ⚠️ No requirement reference | [drawController.test.js:84](/source/tests/app/drawcontroller-test-js/#L84) |
| DrawController group meta data | ✅ | ⚠️ No requirement reference | [drawController.test.js:98](/source/tests/app/drawcontroller-test-js/#L98) |
| DrawController annotations add, update and remove | ✅ | ⚠️ No requirement reference | [drawController.test.js:114](/source/tests/app/drawcontroller-test-js/#L114) |
| DrawController commands removeAnnotationWithCommand | ✅ | ⚠️ No requirement reference | [drawController.test.js:150](/source/tests/app/drawcontroller-test-js/#L150) |
| DrawController commands removeAnnotationWithCommand unknown uid | ✅ | ⚠️ No requirement reference | [drawController.test.js:171](/source/tests/app/drawcontroller-test-js/#L171) |
| DrawController commands updateAnnotationWithCommand | ✅ | ⚠️ No requirement reference | [drawController.test.js:184](/source/tests/app/drawcontroller-test-js/#L184) |
| DrawController commands updateAnnotationWithCommand unknown uid | ✅ | ⚠️ No requirement reference | [drawController.test.js:208](/source/tests/app/drawcontroller-test-js/#L208) |
| DrawController commands removeAllAnnotationsWithCommand | ✅ | ⚠️ No requirement reference | [drawController.test.js:221](/source/tests/app/drawcontroller-test-js/#L221) |
| DrawController commands removeAllAnnotationsWithCommand empty group | ✅ | ⚠️ No requirement reference | [drawController.test.js:242](/source/tests/app/drawcontroller-test-js/#L242) |
| LoadController loaders loadFiles - uses FilesLoader with charset | ✅ | ⚠️ No requirement reference | [loadController.test.js:123](/source/tests/app/loadcontroller-test-js/#L123) |
| LoadController loaders loadURLs - uses UrlsLoader with charset and options | ✅ | ⚠️ No requirement reference | [loadController.test.js:136](/source/tests/app/loadcontroller-test-js/#L136) |
| LoadController loaders loadImageObject - uses MemoryLoader | ✅ | ⚠️ No requirement reference | [loadController.test.js:149](/source/tests/app/loadcontroller-test-js/#L149) |
| LoadController loaders each load creates a new loader | ✅ | ⚠️ No requirement reference | [loadController.test.js:161](/source/tests/app/loadcontroller-test-js/#L161) |
| LoadController events loadEventNames | ✅ | ⚠️ No requirement reference | [loadController.test.js:176](/source/tests/app/loadcontroller-test-js/#L176) |
| LoadController events forwards loader callbacks as tagged events | ✅ | ⚠️ No requirement reference | [loadController.test.js:189](/source/tests/app/loadcontroller-test-js/#L189) |
| LoadController events local info overrides loader event info | ✅ | ⚠️ No requirement reference | [loadController.test.js:227](/source/tests/app/loadcontroller-test-js/#L227) |
| LoadController events no timeout callback if loader does not support it | ✅ | ⚠️ No requirement reference | [loadController.test.js:235](/source/tests/app/loadcontroller-test-js/#L235) |
| LoadController events getNextLoadId | ✅ | ⚠️ No requirement reference | [loadController.test.js:242](/source/tests/app/loadcontroller-test-js/#L242) |
| LoadController events loaditem events are tagged with their load id | ✅ | ⚠️ No requirement reference | [loadController.test.js:250](/source/tests/app/loadcontroller-test-js/#L250) |
| LoadController events load throw sends error and loadend | ✅ | ⚠️ No requirement reference | [loadController.test.js:274](/source/tests/app/loadcontroller-test-js/#L274) |
| LoadController loading state getCurrentLoadIds | ✅ | ⚠️ No requirement reference | [loadController.test.js:297](/source/tests/app/loadcontroller-test-js/#L297) |
| LoadController loading state abort | ✅ | ⚠️ No requirement reference | [loadController.test.js:319](/source/tests/app/loadcontroller-test-js/#L319) |
| LoadController loading state abort unknown or finished load id | ✅ | ⚠️ No requirement reference | [loadController.test.js:339](/source/tests/app/loadcontroller-test-js/#L339) |
| ToolboxController tools tool list | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:183](/source/tests/app/toolboxcontroller-test-js/#L183) |
| ToolboxController tools init initialises all tools | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:192](/source/tests/app/toolboxcontroller-test-js/#L192) |
| ToolboxController tools setSelectedTool | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:199](/source/tests/app/toolboxcontroller-test-js/#L199) |
| ToolboxController tools setSelectedTool unknown tool | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:214](/source/tests/app/toolboxcontroller-test-js/#L214) |
| ToolboxController tools getSelectedToolEventHandler | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:225](/source/tests/app/toolboxcontroller-test-js/#L225) |
| ToolboxController tools setToolFeatures | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:234](/source/tests/app/toolboxcontroller-test-js/#L234) |
| ToolboxController shortcuts init enables keydown forwarding to the selected tool | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:266](/source/tests/app/toolboxcontroller-test-js/#L266) |
| ToolboxController shortcuts no keydown forwarding before init | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:278](/source/tests/app/toolboxcontroller-test-js/#L278) |
| ToolboxController shortcuts default to document | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:286](/source/tests/app/toolboxcontroller-test-js/#L286) |
| ToolboxController shortcuts no document: no shortcuts | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:301](/source/tests/app/toolboxcontroller-test-js/#L301) |
| ToolboxController shortcuts keydown from editable elements is ignored | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:309](/source/tests/app/toolboxcontroller-test-js/#L309) |
| ToolboxController shortcuts default prevented keydown is ignored | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:326](/source/tests/app/toolboxcontroller-test-js/#L326) |
| ToolboxController shortcuts enableShortcuts(false) stops keydown forwarding | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:338](/source/tests/app/toolboxcontroller-test-js/#L338) |
| ToolboxController layers bindLayerGroup forwards interaction events | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:367](/source/tests/app/toolboxcontroller-test-js/#L367) |
| ToolboxController layers tool without handler for an event is skipped | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:389](/source/tests/app/toolboxcontroller-test-js/#L389) |
| ToolboxController layers non interaction events are not forwarded | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:400](/source/tests/app/toolboxcontroller-test-js/#L400) |
| ToolboxController layers active layer change rebinds the layer group | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:410](/source/tests/app/toolboxcontroller-test-js/#L410) |
| ToolboxController layers active layer change during a touch keeps the previous layer bound until the touch ends | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:429](/source/tests/app/toolboxcontroller-test-js/#L429) |
| ToolboxController layers active layer change from the tool touchstart keeps the previous layer bound | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:457](/source/tests/app/toolboxcontroller-test-js/#L457) |
| ToolboxController layers previous layer stays bound while fingers remain | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:481](/source/tests/app/toolboxcontroller-test-js/#L481) |
| ToolboxController layers previous layer is unbound when its own touches end | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:500](/source/tests/app/toolboxcontroller-test-js/#L500) |
| ToolboxController layers reactivating the touched layer during the touch keeps it bound | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:518](/source/tests/app/toolboxcontroller-test-js/#L518) |
| ToolboxController layers active layer change without layer is ignored | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:540](/source/tests/app/toolboxcontroller-test-js/#L540) |
| ToolboxController layers layer groups are bound independently | ✅ | ⚠️ No requirement reference | [toolboxController.test.js:553](/source/tests/app/toolboxcontroller-test-js/#L553) |
| UndoController undoEventNames | ✅ | ⚠️ No requirement reference | [undoController.test.js:83](/source/tests/app/undocontroller-test-js/#L83) |
| UndoController initial state | ✅ | ⚠️ No requirement reference | [undoController.test.js:92](/source/tests/app/undocontroller-test-js/#L92) |
| UndoController addToUndoStack | ✅ | ⚠️ No requirement reference | [undoController.test.js:97](/source/tests/app/undocontroller-test-js/#L97) |
| UndoController undo and redo | ✅ | ⚠️ No requirement reference | [undoController.test.js:111](/source/tests/app/undocontroller-test-js/#L111) |
| UndoController undo/redo at stack limits are no-ops | ✅ | ⚠️ No requirement reference | [undoController.test.js:145](/source/tests/app/undocontroller-test-js/#L145) |
| UndoController add after undo drops redo history | ✅ | ⚠️ No requirement reference | [undoController.test.js:164](/source/tests/app/undocontroller-test-js/#L164) |
| UndoController removeFromUndoStack | ✅ | ⚠️ No requirement reference | [undoController.test.js:184](/source/tests/app/undocontroller-test-js/#L184) |
| UndoController removeFromUndoStack unknown name | ✅ | ⚠️ No requirement reference | [undoController.test.js:197](/source/tests/app/undocontroller-test-js/#L197) |
| UndoController forwarded events are CustomEvents from the controller | ✅ | ⚠️ No requirement reference | [undoController.test.js:206](/source/tests/app/undocontroller-test-js/#L206) |
| UndoController reset | ✅ | ⚠️ No requirement reference | [undoController.test.js:229](/source/tests/app/undocontroller-test-js/#L229) |

### DeleteSegmentCommand

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| makeOverlappingMask logs a warning about the overlap | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js:57](/source/tests/command/deletesegmentcommand-test-js/#L57) |
| execute removes a non-overlapping segment | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js:67](/source/tests/command/deletesegmentcommand-test-js/#L67) |
| execute restores the overlapping segment instead of zeroing it | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js:78](/source/tests/command/deletesegmentcommand-test-js/#L78) |
| execute keeps segment 2 fully exportable after seg 1 is deleted | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js:94](/source/tests/command/deletesegmentcommand-test-js/#L94) |
| undo restores the deleted segment | ✅ | ⚠️ No requirement reference | [deleteSegmentCommand.test.js:110](/source/tests/command/deletesegmentcommand-test-js/#L110) |

### command

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawBrushCommand: drawing over a segment edits it | ✅ | ⚠️ No requirement reference | [drawBrushCommand.test.js:90](/source/tests/command/drawbrushcommand-test-js/#L90) |
| DrawBrushCommand: drawing a segment edits it | ✅ | ⚠️ No requirement reference | [drawBrushCommand.test.js:109](/source/tests/command/drawbrushcommand-test-js/#L109) |
| DrawBrushCommand: erasing edits the erased segments | ✅ | ⚠️ No requirement reference | [drawBrushCommand.test.js:121](/source/tests/command/drawbrushcommand-test-js/#L121) |
| DrawBrushCommand: already applied stroke | ✅ | ⚠️ No requirement reference | [drawBrushCommand.test.js:139](/source/tests/command/drawbrushcommand-test-js/#L139) |

### utils

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| UndoStack | ✅ | URS [#DWV-REQ-UI-08-002 (Draw action undo/redo)](/tutorials/user-stories#dwv-req-ui-08-002-draw-action-undoredo) | [undoStack.test.js:28](/source/tests/command/undostack-test-js/#L28) |
| toStringId | ✅ | ⚠️ No requirement reference | [array.test.js:23](/source/tests/utils/array-test-js/#L23) |
| arrayMap | ✅ | ⚠️ No requirement reference | [array.test.js:86](/source/tests/utils/array-test-js/#L86) |
| arrayContains | ✅ | ⚠️ No requirement reference | [array.test.js:133](/source/tests/utils/array-test-js/#L133) |
| arraySortEquals | ✅ | ⚠️ No requirement reference | [array.test.js:197](/source/tests/utils/array-test-js/#L197) |
| Parse multipart | ✅ | URS [#DWV-REQ-IO-02-002 (Load DICOM multipart URL)](/tutorials/user-stories#dwv-req-io-02-002-load-dicom-multipart-url) | [array.test.js:352](/source/tests/utils/array-test-js/#L352) |
| isEqualRgb | ✅ | ⚠️ No requirement reference | [colour.test.js:36](/source/tests/utils/colour-test-js/#L36) |
| ybrToRgb | ✅ | ⚠️ No requirement reference | [colour.test.js:65](/source/tests/utils/colour-test-js/#L65) |
| hexToRgb | ✅ | ⚠️ No requirement reference | [colour.test.js:85](/source/tests/utils/colour-test-js/#L85) |
| isDarkColour | ✅ | ⚠️ No requirement reference | [colour.test.js:118](/source/tests/utils/colour-test-js/#L118) |
| cielab to ciexyz | ✅ | ⚠️ No requirement reference | [colour.test.js:140](/source/tests/utils/colour-test-js/#L140) |
| ciexyz to cielab | ✅ | ⚠️ No requirement reference | [colour.test.js:159](/source/tests/utils/colour-test-js/#L159) |
| ciexyz to srgb | ✅ | ⚠️ No requirement reference | [colour.test.js:178](/source/tests/utils/colour-test-js/#L178) |
| srgb to ciexyz | ✅ | ⚠️ No requirement reference | [colour.test.js:197](/source/tests/utils/colour-test-js/#L197) |
| cielab to rgb | ✅ | ⚠️ No requirement reference | [colour.test.js:217](/source/tests/utils/colour-test-js/#L217) |
| srgb to cielab | ✅ | ⚠️ No requirement reference | [colour.test.js:236](/source/tests/utils/colour-test-js/#L236) |
| i18n | ✅ | ⚠️ No requirement reference | [i18n.test.js:13](/source/tests/utils/i18n-test-js/#L13) |
| logging | ✅ | ⚠️ No requirement reference | [logger.test.js:41](/source/tests/utils/logger-test-js/#L41) |
| Merge objects | ✅ | ⚠️ No requirement reference | [operator.test.js:13](/source/tests/utils/operator-test-js/#L13) |
| CapitaliseFirstLetter | ✅ | ⚠️ No requirement reference | [string.test.js:20](/source/tests/utils/string-test-js/#L20) |
| StartsWith | ✅ | ⚠️ No requirement reference | [string.test.js:49](/source/tests/utils/string-test-js/#L49) |
| EndsWith | ✅ | ⚠️ No requirement reference | [string.test.js:102](/source/tests/utils/string-test-js/#L102) |
| getFlags | ✅ | ⚠️ No requirement reference | [string.test.js:143](/source/tests/utils/string-test-js/#L143) |
| ReplaceFlags | ✅ | ⚠️ No requirement reference | [string.test.js:185](/source/tests/utils/string-test-js/#L185) |
| getFileExtension | ✅ | ⚠️ No requirement reference | [string.test.js:244](/source/tests/utils/string-test-js/#L244) |
| WorkerTask constructor stores startMessage and info | ✅ | ⚠️ No requirement reference | [thread.test.js:79](/source/tests/utils/thread-test-js/#L79) |
| WorkerTask getStartMessage default | ✅ | ⚠️ No requirement reference | [thread.test.js:91](/source/tests/utils/thread-test-js/#L91) |
| WorkerTask getWorker returns undefined by default | ✅ | ⚠️ No requirement reference | [thread.test.js:102](/source/tests/utils/thread-test-js/#L102) |
| getDefaultPoolSize | ✅ | ⚠️ No requirement reference | [thread.test.js:110](/source/tests/utils/thread-test-js/#L110) |
| ThreadPool constructor validates the pool size | ✅ | ⚠️ No requirement reference | [thread.test.js:130](/source/tests/utils/thread-test-js/#L130) |
| clampPoolSize | ✅ | ⚠️ No requirement reference | [thread.test.js:144](/source/tests/utils/thread-test-js/#L144) |
| ThreadPool default event handlers exist and do not throw | ✅ | ⚠️ No requirement reference | [thread.test.js:159](/source/tests/utils/thread-test-js/#L159) |
| ThreadPool addWorkerTask fires onworkstart only for the first task | ✅ | ⚠️ No requirement reference | [thread.test.js:176](/source/tests/utils/thread-test-js/#L176) |
| ThreadPool addWorkerTask dispatches task immediately when thread free | ✅ | ⚠️ No requirement reference | [thread.test.js:196](/source/tests/utils/thread-test-js/#L196) |
| ThreadPool posts the task start message with its transfer list | ✅ | ⚠️ No requirement reference | [thread.test.js:223](/source/tests/utils/thread-test-js/#L223) |
| ThreadPool addWorkerTask queues task when all threads are busy | ✅ | ⚠️ No requirement reference | [thread.test.js:245](/source/tests/utils/thread-test-js/#L245) |
| ThreadPool fires onworkitem with augmented event on worker reply | ✅ | ⚠️ No requirement reference | [thread.test.js:265](/source/tests/utils/thread-test-js/#L265) |
| ThreadPool fires onwork and onworkend when all tasks complete | ✅ | ⚠️ No requirement reference | [thread.test.js:294](/source/tests/utils/thread-test-js/#L294) |
| ThreadPool runs next queued task when a thread is freed | ✅ | ⚠️ No requirement reference | [thread.test.js:308](/source/tests/utils/thread-test-js/#L308) |
| ThreadPool handles concurrent tasks on multiple threads | ✅ | ⚠️ No requirement reference | [thread.test.js:342](/source/tests/utils/thread-test-js/#L342) |
| ThreadPool abort stops workers, clears queue, fires onabort | ✅ | ⚠️ No requirement reference | [thread.test.js:375](/source/tests/utils/thread-test-js/#L375) |
| ThreadPool is reusable after abort | ✅ | ⚠️ No requirement reference | [thread.test.js:393](/source/tests/utils/thread-test-js/#L393) |
| ThreadPool handles worker error: stops pool and fires onerror | ✅ | ⚠️ No requirement reference | [thread.test.js:428](/source/tests/utils/thread-test-js/#L428) |
| getUrlFromUri | ✅ | ⚠️ No requirement reference | [uri.test.js:21](/source/tests/utils/uri-test-js/#L21) |
| splitUri | ✅ | URS [#DWV-REQ-IO-02-005 (Window location URL scheme)](/tutorials/user-stories#dwv-req-io-02-005-window-location-url-scheme) | [uri.test.js:78](/source/tests/utils/uri-test-js/#L78) |
| getURIQuery | ✅ | URS [#DWV-REQ-IO-02-005 (Window location URL scheme)](/tutorials/user-stories#dwv-req-io-02-005-window-location-url-scheme) | [uri.test.js:154](/source/tests/utils/uri-test-js/#L154) |
| Parse Manifest | ✅ | URS [#DWV-REQ-IO-02-006 (Load Data Manifest URL)](/tutorials/user-stories#dwv-req-io-02-006-load-data-manifest-url) | [uri.test.js:347](/source/tests/utils/uri-test-js/#L347) |

### dicom

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Data element class | ✅ | ⚠️ No requirement reference | [dataElement.test.js:18](/source/tests/dicom/dataelement-test-js/#L18) |
| DICOM code class | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:64](/source/tests/dicom/dicomcode-test-js/#L64) |
| dictionary | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:147](/source/tests/dicom/dicomcode-test-js/#L147) |
| getSegmentationCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:163](/source/tests/dicom/dicomcode-test-js/#L163) |
| getConceptNameCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:174](/source/tests/dicom/dicomcode-test-js/#L174) |
| getDerivationCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:202](/source/tests/dicom/dicomcode-test-js/#L202) |
| getIntensityConceptCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:230](/source/tests/dicom/dicomcode-test-js/#L230) |
| report codes | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:243](/source/tests/dicom/dicomcode-test-js/#L243) |
| getMeasurementUnitsCode | ✅ | ⚠️ No requirement reference | [dicomCode.test.js:264](/source/tests/dicom/dicomcode-test-js/#L264) |
| getDateObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:24](/source/tests/dicom/dicomdate-test-js/#L24) |
| getTimeObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:45](/source/tests/dicom/dicomdate-test-js/#L45) |
| getTimeInSeconds | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:87](/source/tests/dicom/dicomdate-test-js/#L87) |
| getDate | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:110](/source/tests/dicom/dicomdate-test-js/#L110) |
| getDatetimeObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:144](/source/tests/dicom/dicomdate-test-js/#L144) |
| dateToDateObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:209](/source/tests/dicom/dicomdate-test-js/#L209) |
| dateToTimeObj | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:227](/source/tests/dicom/dicomdate-test-js/#L227) |
| getDicomDate | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:255](/source/tests/dicom/dicomdate-test-js/#L255) |
| getDicomTime | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:269](/source/tests/dicom/dicomdate-test-js/#L269) |
| getDicomDateTime | ✅ | ⚠️ No requirement reference | [dicomDate.test.js:283](/source/tests/dicom/dicomdate-test-js/#L283) |
| dump | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js:21](/source/tests/dicom/dicomelementswrapper-test-js/#L21) |
| dump sequence | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js:79](/source/tests/dicom/dicomelementswrapper-test-js/#L79) |
| dump pixel sequence | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js:188](/source/tests/dicom/dicomelementswrapper-test-js/#L188) |
| dump does not change input | ✅ | ⚠️ No requirement reference | [dicomElementsWrapper.test.js:211](/source/tests/dicom/dicomelementswrapper-test-js/#L211) |
| DICOM segment functional group class | ✅ | ⚠️ No requirement reference | [dicomFunctionalGroup.test.js:66](/source/tests/dicom/dicomfunctionalgroup-test-js/#L66) |
| getPixelSpacing | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:29](/source/tests/dicom/dicomimage-test-js/#L29) |
| getLengthInfo | ✅ | URS [#DWV-REQ-UI-07-009 (Measure units)](/tutorials/user-stories#dwv-req-ui-07-009-measure-units) | [dicomImage.test.js:150](/source/tests/dicom/dicomimage-test-js/#L150) |
| isMonochrome | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:208](/source/tests/dicom/dicomimage-test-js/#L208) |
| getImage2DSize | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:229](/source/tests/dicom/dicomimage-test-js/#L229) |
| getPixelAspectRatio | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:258](/source/tests/dicom/dicomimage-test-js/#L258) |
| getSpacingFromMeasure | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:280](/source/tests/dicom/dicomimage-test-js/#L280) |
| getTagPixelUnit | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:313](/source/tests/dicom/dicomimage-test-js/#L313) |
| getOrientationMatrix | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:347](/source/tests/dicom/dicomimage-test-js/#L347) |
| getDicomMeasureItem | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:378](/source/tests/dicom/dicomimage-test-js/#L378) |
| getDicomPlaneOrientationItem | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:390](/source/tests/dicom/dicomimage-test-js/#L390) |
| getPhotometricInterpretation | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:407](/source/tests/dicom/dicomimage-test-js/#L407) |
| isSecondatyCapture | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:466](/source/tests/dicom/dicomimage-test-js/#L466) |
| getReferencedSeriesUID | ✅ | ⚠️ No requirement reference | [dicomImage.test.js:482](/source/tests/dicom/dicomimage-test-js/#L482) |
| ImageReference with undefined | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:35](/source/tests/dicom/dicomimagereference-test-js/#L35) |
| ImageReference class | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:45](/source/tests/dicom/dicomimagereference-test-js/#L45) |
| ImageReference round trip | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:62](/source/tests/dicom/dicomimagereference-test-js/#L62) |
| getImageReference good input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:116](/source/tests/dicom/dicomimagereference-test-js/#L116) |
| getImageReference image item fallback | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:155](/source/tests/dicom/dicomimagereference-test-js/#L155) |
| getImageReference incomplete input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:192](/source/tests/dicom/dicomimagereference-test-js/#L192) |
| getImageReference empty input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:219](/source/tests/dicom/dicomimagereference-test-js/#L219) |
| getDicomImageReferenceItem good input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:233](/source/tests/dicom/dicomimagereference-test-js/#L233) |
| getDicomImageReferenceItem undefined input | ✅ | ⚠️ No requirement reference | [dicomImageReference.test.js:260](/source/tests/dicom/dicomimagereference-test-js/#L260) |
| getManufacturer good input | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:27](/source/tests/dicom/dicommanufacturer-test-js/#L27) |
| getManufacturer returns first | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:42](/source/tests/dicom/dicommanufacturer-test-js/#L42) |
| getManufacturer no tag | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:57](/source/tests/dicom/dicommanufacturer-test-js/#L57) |
| getManufacturer no value | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:66](/source/tests/dicom/dicommanufacturer-test-js/#L66) |
| getManufacturer undefined value | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:81](/source/tests/dicom/dicommanufacturer-test-js/#L81) |
| getManufacturer undefined tag | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:95](/source/tests/dicom/dicommanufacturer-test-js/#L95) |
| getNormalisedManufacturer GE | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:111](/source/tests/dicom/dicommanufacturer-test-js/#L111) |
| getNormalisedManufacturer Siemens | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:141](/source/tests/dicom/dicommanufacturer-test-js/#L141) |
| getNormalisedManufacturer Philips | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:171](/source/tests/dicom/dicommanufacturer-test-js/#L171) |
| getNormalisedManufacturer Hitachi | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:201](/source/tests/dicom/dicommanufacturer-test-js/#L201) |
| getNormalisedManufacturer unknown | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:222](/source/tests/dicom/dicommanufacturer-test-js/#L222) |
| getNormalisedManufacturer empty | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:243](/source/tests/dicom/dicommanufacturer-test-js/#L243) |
| getNormalisedManufacturer no value | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:252](/source/tests/dicom/dicommanufacturer-test-js/#L252) |
| getNormalisedManufacturer returns first | ✅ | ⚠️ No requirement reference | [dicomManufacturer.test.js:268](/source/tests/dicom/dicommanufacturer-test-js/#L268) |
| MeasuredValue empty | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:35](/source/tests/dicom/dicommeasuredvalue-test-js/#L35) |
| MeasuredValue toString | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:47](/source/tests/dicom/dicommeasuredvalue-test-js/#L47) |
| MeasuredValue round trip | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:63](/source/tests/dicom/dicommeasuredvalue-test-js/#L63) |
| getMeasuredValue numeric | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:117](/source/tests/dicom/dicommeasuredvalue-test-js/#L117) |
| getMeasuredValue float | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:145](/source/tests/dicom/dicommeasuredvalue-test-js/#L145) |
| getMeasuredValue rational | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:161](/source/tests/dicom/dicommeasuredvalue-test-js/#L161) |
| getMeasuredValue code | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:195](/source/tests/dicom/dicommeasuredvalue-test-js/#L195) |
| getMeasuredValue all | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:225](/source/tests/dicom/dicommeasuredvalue-test-js/#L225) |
| getMeasuredValue no tag | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:275](/source/tests/dicom/dicommeasuredvalue-test-js/#L275) |
| getDicomMeasuredValueItem numeric | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:291](/source/tests/dicom/dicommeasuredvalue-test-js/#L291) |
| getDicomMeasuredValueItem float | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:306](/source/tests/dicom/dicommeasuredvalue-test-js/#L306) |
| getDicomMeasuredValueItem rational | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:318](/source/tests/dicom/dicommeasuredvalue-test-js/#L318) |
| getDicomMeasuredValueItem code | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:332](/source/tests/dicom/dicommeasuredvalue-test-js/#L332) |
| getDicomMeasuredValueItem all | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:351](/source/tests/dicom/dicommeasuredvalue-test-js/#L351) |
| getDicomMeasuredValueItem undefined | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:374](/source/tests/dicom/dicommeasuredvalue-test-js/#L374) |
| getDicomMeasuredValueItem empty | ✅ | ⚠️ No requirement reference | [dicomMeasuredValue.test.js:390](/source/tests/dicom/dicommeasuredvalue-test-js/#L390) |
| NumericMeasurement undefined | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:38](/source/tests/dicom/dicomnumericmeasurement-test-js/#L38) |
| NumericMeasurement toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:47](/source/tests/dicom/dicomnumericmeasurement-test-js/#L47) |
| NumericMeasurement toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:66](/source/tests/dicom/dicomnumericmeasurement-test-js/#L66) |
| NumericMeasurement code toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:90](/source/tests/dicom/dicomnumericmeasurement-test-js/#L90) |
| NumericMeasurement undefined toString | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:104](/source/tests/dicom/dicomnumericmeasurement-test-js/#L104) |
| NumericMeasurement round trip | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:113](/source/tests/dicom/dicomnumericmeasurement-test-js/#L113) |
| getNumericMeasurement value | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:173](/source/tests/dicom/dicomnumericmeasurement-test-js/#L173) |
| getNumericMeasurement code | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:215](/source/tests/dicom/dicomnumericmeasurement-test-js/#L215) |
| getNumericMeasurement good input | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:246](/source/tests/dicom/dicomnumericmeasurement-test-js/#L246) |
| getNumericMeasurement undefined | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:306](/source/tests/dicom/dicomnumericmeasurement-test-js/#L306) |
| getDicomNumericMeasurementItem value | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:320](/source/tests/dicom/dicomnumericmeasurement-test-js/#L320) |
| getDicomNumericMeasurementItem code | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:337](/source/tests/dicom/dicomnumericmeasurement-test-js/#L337) |
| getDicomNumericMeasurementItem good input | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:354](/source/tests/dicom/dicomnumericmeasurement-test-js/#L354) |
| getDicomNumericMeasurementItem undefined | ✅ | ⚠️ No requirement reference | [dicomNumericMeasurement.test.js:374](/source/tests/dicom/dicomnumericmeasurement-test-js/#L374) |
| getImplementationClassUID | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:52](/source/tests/dicom/dicomparser-test-js/#L52) |
| compareVersions | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:93](/source/tests/dicom/dicomparser-test-js/#L93) |
| isVersionInBounds | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:147](/source/tests/dicom/dicomparser-test-js/#L147) |
| Simple DICOM parsing | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomParser.test.js:166](/source/tests/dicom/dicomparser-test-js/#L166) |
| Simple DICOM parsing until tag | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:221](/source/tests/dicom/dicomparser-test-js/#L221) |
| DICOM sequence parsing | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomParser.test.js:284](/source/tests/dicom/dicomparser-test-js/#L284) |
| SpecificCharacterSet ISO 2022 IR 149 with code extensions | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:419](/source/tests/dicom/dicomparser-test-js/#L419) |
| Missing meta group length | ✅ | URS [#DWV-REQ-IO-08-001 (Load DICOM without meta group length)](/tutorials/user-stories#dwv-req-io-08-001-load-dicom-without-meta-group-length) | [dicomParser.test.js:447](/source/tests/dicom/dicomparser-test-js/#L447) |
| DICOM sequence parsing with mixed length items | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:552](/source/tests/dicom/dicomparser-test-js/#L552) |
| cleanString | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:596](/source/tests/dicom/dicomparser-test-js/#L596) |
| DICOMDIR parsing | ✅ | URS [#DWV-REQ-IO-02-004 (Load DICOMDIR URL)](/tutorials/user-stories#dwv-req-io-02-004-load-dicomdir-url) | [dicomParser.test.js:655](/source/tests/dicom/dicomparser-test-js/#L655) |
| 32 bits integer pixel data parsing | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:748](/source/tests/dicom/dicomparser-test-js/#L748) |
| Float pixel data parsing | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:777](/source/tests/dicom/dicomparser-test-js/#L777) |
| getTypedArrayLike | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:793](/source/tests/dicom/dicomparser-test-js/#L793) |
| transferSyntax | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:816](/source/tests/dicom/dicomparser-test-js/#L816) |
| dictionary | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:844](/source/tests/dicom/dicomparser-test-js/#L844) |
| padded 8 bits colour pixel data | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:851](/source/tests/dicom/dicomparser-test-js/#L851) |
| encapsulated 8 bits colour pixel data | ✅ | ⚠️ No requirement reference | [dicomParser.test.js:871](/source/tests/dicom/dicomparser-test-js/#L871) |
| getSuvFactor no corrected | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:40](/source/tests/dicom/dicompet-test-js/#L40) |
| getSuvFactor no decay | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:62](/source/tests/dicom/dicompet-test-js/#L62) |
| getSuvFactor no units | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:88](/source/tests/dicom/dicompet-test-js/#L88) |
| getSuvFactor no weight | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:118](/source/tests/dicom/dicompet-test-js/#L118) |
| getSuvFactor no radio | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:153](/source/tests/dicom/dicompet-test-js/#L153) |
| getSuvFactor no total dose | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:192](/source/tests/dicom/dicompet-test-js/#L192) |
| getSuvFactor no half life | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:234](/source/tests/dicom/dicompet-test-js/#L234) |
| getSuvFactor good input | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:281](/source/tests/dicom/dicompet-test-js/#L281) |
| getSuvFactor radio start date | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:333](/source/tests/dicom/dicompet-test-js/#L333) |
| getSuvFactor invalid weight | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:389](/source/tests/dicom/dicompet-test-js/#L389) |
| getSuvFactor correct | ✅ | ⚠️ No requirement reference | [dicomPet.test.js:427](/source/tests/dicom/dicompet-test-js/#L427) |
| getContentTemplate | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js:36](/source/tests/dicom/dicomsrcontent-test-js/#L36) |
| DicomSRContent toString hasHeader | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js:59](/source/tests/dicom/dicomsrcontent-test-js/#L59) |
| isEqualContentItem | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js:106](/source/tests/dicom/dicomsrcontent-test-js/#L106) |
| getSRContent | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js:117](/source/tests/dicom/dicomsrcontent-test-js/#L117) |
| getDicomSRContentItem | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js:162](/source/tests/dicom/dicomsrcontent-test-js/#L162) |
| getSRContent CODE | ✅ | ⚠️ No requirement reference | [dicomSRContent.test.js:179](/source/tests/dicom/dicomsrcontent-test-js/#L179) |
| DICOM segment class | ✅ | ⚠️ No requirement reference | [dicomSegment.test.js:86](/source/tests/dicom/dicomsegment-test-js/#L86) |
| DICOM segment anatomic region and type modifier | ✅ | ⚠️ No requirement reference | [dicomSegment.test.js:123](/source/tests/dicom/dicomsegment-test-js/#L123) |
| DICOM segment algorithm name | ✅ | ⚠️ No requirement reference | [dicomSegment.test.js:201](/source/tests/dicom/dicomsegment-test-js/#L201) |
| SopInstanceReference good input | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:28](/source/tests/dicom/dicomsopinstancereference-test-js/#L28) |
| SopInstanceReference toString | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:37](/source/tests/dicom/dicomsopinstancereference-test-js/#L37) |
| SopInstanceReference toString SOPinstance | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:52](/source/tests/dicom/dicomsopinstancereference-test-js/#L52) |
| SopInstanceReference toString SOPClass | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:63](/source/tests/dicom/dicomsopinstancereference-test-js/#L63) |
| SopInstanceReference undefined toString | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:74](/source/tests/dicom/dicomsopinstancereference-test-js/#L74) |
| SopInstanceReference round trip | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:83](/source/tests/dicom/dicomsopinstancereference-test-js/#L83) |
| getSopInstanceReference good input | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:120](/source/tests/dicom/dicomsopinstancereference-test-js/#L120) |
| getSopInstanceReference SOPClass | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:140](/source/tests/dicom/dicomsopinstancereference-test-js/#L140) |
| getSopInstanceReference SOPInstance | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:157](/source/tests/dicom/dicomsopinstancereference-test-js/#L157) |
| getSopInstanceReference empty | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:174](/source/tests/dicom/dicomsopinstancereference-test-js/#L174) |
| getSopInstanceReference other tag | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:185](/source/tests/dicom/dicomsopinstancereference-test-js/#L185) |
| getSopInstanceReference multiple | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:208](/source/tests/dicom/dicomsopinstancereference-test-js/#L208) |
| getDicomSopInstanceReferenceItem good input | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:232](/source/tests/dicom/dicomsopinstancereference-test-js/#L232) |
| getDicomSopInstanceReferenceItem SOPClass | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:246](/source/tests/dicom/dicomsopinstancereference-test-js/#L246) |
| getDicomSopInstanceReferenceItem SOPInstance | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:259](/source/tests/dicom/dicomsopinstancereference-test-js/#L259) |
| getDicomSopInstanceReferenceItem undefined | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:272](/source/tests/dicom/dicomsopinstancereference-test-js/#L272) |
| getDicomSopInstanceReferenceItem mapping | ✅ | ⚠️ No requirement reference | [dicomSopInstanceReference.test.js:282](/source/tests/dicom/dicomsopinstancereference-test-js/#L282) |
| SpatialCoordinate undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:43](/source/tests/dicom/dicomspatialcoordinate-test-js/#L43) |
| SpatialCoordinate toString POINT | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:54](/source/tests/dicom/dicomspatialcoordinate-test-js/#L54) |
| SpatialCoordinate toString POLYLINE | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:66](/source/tests/dicom/dicomspatialcoordinate-test-js/#L66) |
| SpatialCoordinate round trip | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:78](/source/tests/dicom/dicomspatialcoordinate-test-js/#L78) |
| getSpatialCoordinate good input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:133](/source/tests/dicom/dicomspatialcoordinate-test-js/#L133) |
| getSpatialCoordinate minimum input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:164](/source/tests/dicom/dicomspatialcoordinate-test-js/#L164) |
| getSpatialCoordinate empty input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:187](/source/tests/dicom/dicomspatialcoordinate-test-js/#L187) |
| getSpatialCoordinate multiple input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:199](/source/tests/dicom/dicomspatialcoordinate-test-js/#L199) |
| getDicomSpatialCoordinateItem good input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:219](/source/tests/dicom/dicomspatialcoordinate-test-js/#L219) |
| getDicomSpatialCoordinateItem incomplete | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:237](/source/tests/dicom/dicomspatialcoordinate-test-js/#L237) |
| getDicomSpatialCoordinateItem undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:254](/source/tests/dicom/dicomspatialcoordinate-test-js/#L254) |
| getScoordFromShape Point2D | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:268](/source/tests/dicom/dicomspatialcoordinate-test-js/#L268) |
| getScoordFromShape Line | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:281](/source/tests/dicom/dicomspatialcoordinate-test-js/#L281) |
| getScoordFromShape Circle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:296](/source/tests/dicom/dicomspatialcoordinate-test-js/#L296) |
| getScoordFromShape Protractor | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:313](/source/tests/dicom/dicomspatialcoordinate-test-js/#L313) |
| getScoordFromShape ROI | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:335](/source/tests/dicom/dicomspatialcoordinate-test-js/#L335) |
| getScoordFromShape Ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:358](/source/tests/dicom/dicomspatialcoordinate-test-js/#L358) |
| getScoordFromShape Vertical ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:383](/source/tests/dicom/dicomspatialcoordinate-test-js/#L383) |
| getScoordFromShape BidimensionalLine axes | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:403](/source/tests/dicom/dicomspatialcoordinate-test-js/#L403) |
| getScoordFromShape BidimensionalLine bad axes | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:437](/source/tests/dicom/dicomspatialcoordinate-test-js/#L437) |
| getScoordFromShape Rectangle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:449](/source/tests/dicom/dicomspatialcoordinate-test-js/#L449) |
| getScoordFromShape BidimensionalLine | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:479](/source/tests/dicom/dicomspatialcoordinate-test-js/#L479) |
| getShapeFromScoord BidimensionalLine polyline | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:511](/source/tests/dicom/dicomspatialcoordinate-test-js/#L511) |
| getShapeFromScoord no data | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:543](/source/tests/dicom/dicomspatialcoordinate-test-js/#L543) |
| getShapeFromScoord no coord | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:555](/source/tests/dicom/dicomspatialcoordinate-test-js/#L555) |
| getShapeFromScoord odd coord | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:568](/source/tests/dicom/dicomspatialcoordinate-test-js/#L568) |
| getShapeFromScoord point | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:581](/source/tests/dicom/dicomspatialcoordinate-test-js/#L581) |
| getShapeFromScoord polyline 2 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:596](/source/tests/dicom/dicomspatialcoordinate-test-js/#L596) |
| getShapeFromScoord circle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:613](/source/tests/dicom/dicomspatialcoordinate-test-js/#L613) |
| getShapeFromScoord bad circle | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:629](/source/tests/dicom/dicomspatialcoordinate-test-js/#L629) |
| getShapeFromScoord ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:642](/source/tests/dicom/dicomspatialcoordinate-test-js/#L642) |
| getShapeFromScoord vertical ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:661](/source/tests/dicom/dicomspatialcoordinate-test-js/#L661) |
| getShapeFromScoord rotated ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:679](/source/tests/dicom/dicomspatialcoordinate-test-js/#L679) |
| getShapeFromScoord bad ellipse | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:702](/source/tests/dicom/dicomspatialcoordinate-test-js/#L702) |
| getShapeFromScoord polyline 3 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:715](/source/tests/dicom/dicomspatialcoordinate-test-js/#L715) |
| getShapeFromScoord polyline 4 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:735](/source/tests/dicom/dicomspatialcoordinate-test-js/#L735) |
| getShapeFromScoord polyline 6 points | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:772](/source/tests/dicom/dicomspatialcoordinate-test-js/#L772) |
| getShapeFromScoord multipoint | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate.test.js:808](/source/tests/dicom/dicomspatialcoordinate-test-js/#L808) |
| SpatialCoordinate3D undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:30](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L30) |
| SpatialCoordinate3D toString | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:41](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L41) |
| SpatialCoordinate3D toString multiple | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:53](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L53) |
| SpatialCoordinate3D toString empty | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:65](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L65) |
| SpatialCoordinate3D round trip | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:77](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L77) |
| getSpatialCoordinate3D good input | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:132](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L132) |
| getSpatialCoordinate3D only graphic | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:163](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L163) |
| getSpatialCoordinate3D multiple | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:186](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L186) |
| getSpatialCoordinate3D only frame | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:227](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L227) |
| getSpatialCoordinate3D only fiducial | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:246](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L246) |
| getSpatialCoordinate3D empty | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:265](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L265) |
| getSpatialCoordinate3D first graphic | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:277](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L277) |
| getDicomSpatialCoordinate3DItem good | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:297](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L297) |
| getDicomSpatialCoordinate3DItem only graphic | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:315](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L315) |
| getDicomSpatialCoordinate3DItem undefined | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:331](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L331) |
| getDicomSpatialCoordinate3DItem empty | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:347](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L347) |
| getDicomSpatialCoordinate3DItem graphic arr | ✅ | ⚠️ No requirement reference | [dicomSpatialCoordinate3D.test.js:358](/source/tests/dicom/dicomspatialcoordinate3d-test-js/#L358) |
| DICOM tag class | ✅ | ⚠️ No requirement reference | [dicomTag.test.js:16](/source/tests/dicom/dicomtag-test-js/#L16) |
| getTagFromDictionary | ✅ | ⚠️ No requirement reference | [dicomTagInfo.test.js:17](/source/tests/dicom/dicomtaginfo-test-js/#L17) |
| defaultVolumeIdCandidates has AcquisitionTime last | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:176](/source/tests/dicom/dicomvolume-test-js/#L176) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:181](/source/tests/dicom/dicomvolume-test-js/#L181) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter is an index | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:189](/source/tests/dicom/dicomvolume-test-js/#L189) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter with no tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:200](/source/tests/dicom/dicomvolume-test-js/#L200) |
| defaultVolumeIdCandidates EchoTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:205](/source/tests/dicom/dicomvolume-test-js/#L205) |
| defaultVolumeIdCandidates EchoTime getter with no tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:215](/source/tests/dicom/dicomvolume-test-js/#L215) |
| defaultVolumeIdCandidates EchoTime getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:220](/source/tests/dicom/dicomvolume-test-js/#L220) |
| defaultVolumeIdCandidates TemporalPositionIdentifier getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:228](/source/tests/dicom/dicomvolume-test-js/#L228) |
| defaultVolumeIdCandidates TriggerTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:236](/source/tests/dicom/dicomvolume-test-js/#L236) |
| defaultVolumeIdCandidates InversionTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:244](/source/tests/dicom/dicomvolume-test-js/#L244) |
| defaultVolumeIdCandidates AcquisitionTime getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:252](/source/tests/dicom/dicomvolume-test-js/#L252) |
| defaultVolumeIdCandidates AcquisitionTime getter orders across midnight | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:261](/source/tests/dicom/dicomvolume-test-js/#L261) |
| defaultVolumeIdCandidates DiffusionBValue getter uses root level tag for MR | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:275](/source/tests/dicom/dicomvolume-test-js/#L275) |
| defaultVolumeIdCandidates DiffusionBValue getter returns undefined for non MR | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:285](/source/tests/dicom/dicomvolume-test-js/#L285) |
| defaultVolumeIdCandidates TemporalPositionIndex getter | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:295](/source/tests/dicom/dicomvolume-test-js/#L295) |
| defaultVolumeIdCandidates TemporalPositionIndex getter with no tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:301](/source/tests/dicom/dicomvolume-test-js/#L301) |
| defaultVolumeIdCandidates TemporalPositionIndex getter with varying value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:306](/source/tests/dicom/dicomvolume-test-js/#L306) |
| defaultVolumeIdCandidates TemporalPositionIndex getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:319](/source/tests/dicom/dicomvolume-test-js/#L319) |
| defaultVolumeIdCandidates TemporalPositionIndex getter ignores non numeric frame | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:325](/source/tests/dicom/dicomvolume-test-js/#L325) |
| defaultVolumeIdCandidates DiffusionBValue getter with per-frame enhanced MR value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:336](/source/tests/dicom/dicomvolume-test-js/#L336) |
| defaultVolumeIdCandidates DiffusionBValue getter with varying per-frame value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:342](/source/tests/dicom/dicomvolume-test-js/#L342) |
| defaultVolumeIdCandidates DiffusionBValue getter keeps fractional value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:349](/source/tests/dicom/dicomvolume-test-js/#L349) |
| defaultVolumeIdCandidates DiffusionBValue getter with small exponent value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:359](/source/tests/dicom/dicomvolume-test-js/#L359) |
| defaultVolumeIdCandidates DiffusionBValue getter with non numeric value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:370](/source/tests/dicom/dicomvolume-test-js/#L370) |
| getVolumeIdTagValue uses TemporalPositionIdentifier if present | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:384](/source/tests/dicom/dicomvolume-test-js/#L384) |
| getVolumeIdTagValue prefers TemporalPositionIdentifier over TemporalPositionIndex | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:391](/source/tests/dicom/dicomvolume-test-js/#L391) |
| getVolumeIdTagValue uses TemporalPositionIndex for multi-frame files | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:399](/source/tests/dicom/dicomvolume-test-js/#L399) |
| getVolumeIdTagValue falls back to MR diffusion b-value with no frame tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:404](/source/tests/dicom/dicomvolume-test-js/#L404) |
| getVolumeIdTagValue uses explicit VR private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:413](/source/tests/dicom/dicomvolume-test-js/#L413) |
| getVolumeIdTagValue decodes implicit VR (UN) private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:423](/source/tests/dicom/dicomvolume-test-js/#L423) |
| getVolumeIdTagValue decodes multi-valued padded UN private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:435](/source/tests/dicom/dicomvolume-test-js/#L435) |
| getVolumeIdTagValue uses Hitachi private b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:447](/source/tests/dicom/dicomvolume-test-js/#L447) |
| getVolumeIdTagValue falls back to standard b-value on invalid private one | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:458](/source/tests/dicom/dicomvolume-test-js/#L458) |
| getVolumeIdTagValue reads padded UN private b-value from generated data | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:470](/source/tests/dicom/dicomvolume-test-js/#L470) |
| getVolumeIdTagValue returns undefined with no usable tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:499](/source/tests/dicom/dicomvolume-test-js/#L499) |
| getVolumeIdTagValue pre load candidates flags the explicit candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:507](/source/tests/dicom/dicomvolume-test-js/#L507) |
| getVolumeIdTagValue pre load candidates ignores non pre load candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:518](/source/tests/dicom/dicomvolume-test-js/#L518) |
| getVolumeIdTagValue pre load candidates uses custom pre load candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:525](/source/tests/dicom/dicomvolume-test-js/#L525) |
| getVolumeIndices volume-major items | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:552](/source/tests/dicom/dicomvolume-test-js/#L552) |
| getVolumeIndices slice-major items | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:558](/source/tests/dicom/dicomvolume-test-js/#L558) |
| getVolumeIndices scrambled items | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:564](/source/tests/dicom/dicomvolume-test-js/#L564) |
| getVolumeIndices sorts values as numbers | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:570](/source/tests/dicom/dicomvolume-test-js/#L570) |
| getVolumeIndices accepts fractional values | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:576](/source/tests/dicom/dicomvolume-test-js/#L576) |
| getVolumeIndices undefined for invalid groupings | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:582](/source/tests/dicom/dicomvolume-test-js/#L582) |
| getVolumeId returns the volume id of the pre load candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:610](/source/tests/dicom/dicomvolume-test-js/#L610) |
| getVolumeId returns undefined with no usable tag | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:723](/source/tests/dicom/dicomvolume-test-js/#L723) |
| getVolumeId uses custom candidates volume id | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:731](/source/tests/dicom/dicomvolume-test-js/#L731) |
| getVolumeId ignores custom candidates without number id | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:746](/source/tests/dicom/dicomvolume-test-js/#L746) |
| getVolumeValues relative candidate: id relative to the first one | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:817](/source/tests/dicom/dicomvolume-test-js/#L817) |
| getVolumeValues guesses the associated value of indices | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:844](/source/tests/dicom/dicomvolume-test-js/#L844) |
| getVolumeValues rejects overlapping or unordered values | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:856](/source/tests/dicom/dicomvolume-test-js/#L856) |
| getVolumeValues falls back to the next candidate | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:871](/source/tests/dicom/dicomvolume-test-js/#L871) |
| getVolumeValues uses the temporal position time offset of frames | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:879](/source/tests/dicom/dicomvolume-test-js/#L879) |
| getVolumeValues undefined for values and unknown sources | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:905](/source/tests/dicom/dicomvolume-test-js/#L905) |
| guessVolumeIndices on frames uses varying TemporalPositionIndex first | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:942](/source/tests/dicom/dicomvolume-test-js/#L942) |
| guessVolumeIndices on frames falls back to b-value with constant TemporalPositionIndex | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:960](/source/tests/dicom/dicomvolume-test-js/#L960) |
| guessVolumeIndices on frames uses Philips dimension index b-value | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:979](/source/tests/dicom/dicomvolume-test-js/#L979) |
| guessVolumeIndices on frames undefined without a valid candidate | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:1024](/source/tests/dicom/dicomvolume-test-js/#L1024) |
| guessVolumeIndices on frames uses custom candidates | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:1032](/source/tests/dicom/dicomvolume-test-js/#L1032) |
| guessVolumeIndices on frames uses custom candidates only | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:1051](/source/tests/dicom/dicomvolume-test-js/#L1051) |
| deprecated custom getters getVolumeIdTagValue warns once | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:1070](/source/tests/dicom/dicomvolume-test-js/#L1070) |
| deprecated custom getters getPostLoadVolumeIdTagValue warns once | ✅ | ⚠️ No requirement reference | [dicomVolume.test.js:1087](/source/tests/dicom/dicomvolume-test-js/#L1087) |
| getUID | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:58](/source/tests/dicom/dicomwriter-test-js/#L58) |
| Write multiframe | ✅ | URS [#DWV-REQ-IO-05-001 (Write DICOM file)](/tutorials/user-stories#dwv-req-io-05-001-write-dicom-file) | [dicomWriter.test.js:80](/source/tests/dicom/dicomwriter-test-js/#L80) |
| Write anonymised | ✅ | URS [#DWV-REQ-IO-05-002 (Write anonymised DICOM file)](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file) | [dicomWriter.test.js:127](/source/tests/dicom/dicomwriter-test-js/#L127) |
| Write remove private tags | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:208](/source/tests/dicom/dicomwriter-test-js/#L208) |
| setRules name based rules warning | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:290](/source/tests/dicom/dicomwriter-test-js/#L290) |
| setRules unknown action warning | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:314](/source/tests/dicom/dicomwriter-test-js/#L314) |
| Write unknown action rules fallback | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:339](/source/tests/dicom/dicomwriter-test-js/#L339) |
| Write range rules | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:384](/source/tests/dicom/dicomwriter-test-js/#L384) |
| translateWriterRules | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:437](/source/tests/dicom/dicomwriter-test-js/#L437) |
| Write rules with sequence value reuse | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:499](/source/tests/dicom/dicomwriter-test-js/#L499) |
| Write replace rules with multiple values | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:554](/source/tests/dicom/dicomwriter-test-js/#L554) |
| Write rules in sequence | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:603](/source/tests/dicom/dicomwriter-test-js/#L603) |
| Write anonymised and add tags | ✅ | URS [#DWV-REQ-IO-05-002 (Write anonymised DICOM file)](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file) | [dicomWriter.test.js:659](/source/tests/dicom/dicomwriter-test-js/#L659) |
| Read-write synthetic explicit | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js:921](/source/tests/dicom/dicomwriter-test-js/#L921) |
| Read-write synthetic explicit with rules | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js:936](/source/tests/dicom/dicomwriter-test-js/#L936) |
| Read-write synthetic implicit | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js:955](/source/tests/dicom/dicomwriter-test-js/#L955) |
| Read-write synthetic implicit with rules | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js:970](/source/tests/dicom/dicomwriter-test-js/#L970) |
| Read-write synthetic explicit big endian | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js:989](/source/tests/dicom/dicomwriter-test-js/#L989) |
| Read-write synthetic explicit BE with rules | ✅ | URS [#DWV-REQ-IO-01-001 (Load DICOM file(s))](/tutorials/user-stories#dwv-req-io-01-001-load-dicom-files) | [dicomWriter.test.js:1005](/source/tests/dicom/dicomwriter-test-js/#L1005) |
| Write DS length | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:1024](/source/tests/dicom/dicomwriter-test-js/#L1024) |
| Write-read OF and OD | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:1056](/source/tests/dicom/dicomwriter-test-js/#L1056) |
| Write-read ambiguous VRs | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:1096](/source/tests/dicom/dicomwriter-test-js/#L1096) |
| Write-read ambiguous VRs from an implicit file | ✅ | ⚠️ No requirement reference | [dicomWriter.test.js:1156](/source/tests/dicom/dicomwriter-test-js/#L1156) |
| getElementsFromSimpleTagValues typed array | ✅ | ⚠️ No requirement reference | [simpleTagValues.test.js:22](/source/tests/dicom/simpletagvalues-test-js/#L22) |

### getFramesGeometry

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| gap-fills correctly when frames are in ascending order (sanity check) | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:73](/source/tests/dicom/dicomgeometry-test-js/#L73) |
| gap-fills correctly when frames are in descending order (e.g. MaskFactory#toDicom's frame write order) | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:92](/source/tests/dicom/dicomgeometry-test-js/#L92) |
| handles more than two out-of-order frames with multiple gaps | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:122](/source/tests/dicom/dicomgeometry-test-js/#L122) |
| geometric spacing computed on sorted frame origins | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:140](/source/tests/dicom/dicomgeometry-test-js/#L140) |

### getSortedFramesGeometry

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| undefined without per-frame functional groups | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:171](/source/tests/dicom/dicomgeometry-test-js/#L171) |
| undefined with duplicate origins without volume ids | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:177](/source/tests/dicom/dicomgeometry-test-js/#L177) |
| undefined with duplicate origins and inconsistent volume ids | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:187](/source/tests/dicom/dicomgeometry-test-js/#L187) |
| multi-volume frame geometries | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:197](/source/tests/dicom/dicomgeometry-test-js/#L197) |
| frame geometries | ✅ | ⚠️ No requirement reference | [dicomGeometry.test.js:229](/source/tests/dicom/dicomgeometry-test-js/#L229) |

### gui

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawLayer highlightAnnotation unknown id | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:66](/source/tests/gui/drawlayer-test-js/#L66) |
| DrawLayer highlightAnnotation dim and reset | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:71](/source/tests/gui/drawlayer-test-js/#L71) |
| DrawLayer highlightAnnotation one at a time | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:89](/source/tests/gui/drawlayer-test-js/#L89) |
| DrawLayer highlightAnnotation custom | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:112](/source/tests/gui/drawlayer-test-js/#L112) |
| canCreateCanvas | ✅ | ⚠️ No requirement reference | [generic.test.js:39](/source/tests/gui/generic-test-js/#L39) |
| CanvasSizeChecker | ✅ | ⚠️ No requirement reference | [generic.test.js:71](/source/tests/gui/generic-test-js/#L71) |
| InfoLayer creates and updates items without ids | ✅ | ⚠️ No requirement reference | [infoLayer.test.js:39](/source/tests/gui/infolayer-test-js/#L39) |
| InfoLayer only updates from its own layer group | ✅ | ⚠️ No requirement reference | [infoLayer.test.js:56](/source/tests/gui/infolayer-test-js/#L56) |
| LayerGroup string id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:174](/source/tests/gui/layergroup-test-js/#L174) |
| LayerGroup creation | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:203](/source/tests/gui/layergroup-test-js/#L203) |
| LayerGroup add remove view layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:216](/source/tests/gui/layergroup-test-js/#L216) |
| LayerGroup add remove draw layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:241](/source/tests/gui/layergroup-test-js/#L241) |
| getLayerDetailsFromEvent returns null when no .layer ancestor | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:263](/source/tests/gui/layergroup-test-js/#L263) |
| getLayerDetailsFromEvent extracts details from .layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:269](/source/tests/gui/layergroup-test-js/#L269) |
| getScaledOffset keeps the center fixed under a new scale | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:282](/source/tests/gui/layergroup-test-js/#L282) |
| LayerGroup constructor with info layer creates info layer div | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:294](/source/tests/gui/layergroup-test-js/#L294) |
| LayerGroup getDivId returns the container div id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:304](/source/tests/gui/layergroup-test-js/#L304) |
| LayerGroup initial scale is {x:1,y:1,z:1} | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:311](/source/tests/gui/layergroup-test-js/#L311) |
| LayerGroup initial offset is {x:0,y:0,z:0} | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:320](/source/tests/gui/layergroup-test-js/#L320) |
| setScale updates the scale and fires zoomchange | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:327](/source/tests/gui/layergroup-test-js/#L327) |
| setOffset updates the offset and fires offsetchange | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:342](/source/tests/gui/layergroup-test-js/#L342) |
| addTranslation shifts the offset in the opposite direction | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:357](/source/tests/gui/layergroup-test-js/#L357) |
| flipScaleZ negates the base scale z and updates scale | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:365](/source/tests/gui/layergroup-test-js/#L365) |
| addScale multiplies scale by (1 + step) | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:374](/source/tests/gui/layergroup-test-js/#L374) |
| resetZoomPan restores base scale and zero offset | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:383](/source/tests/gui/layergroup-test-js/#L383) |
| getAddedScale reflects scale relative to baseScale | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:394](/source/tests/gui/layergroup-test-js/#L394) |
| shouldBind returns false with no view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:404](/source/tests/gui/layergroup-test-js/#L404) |
| getMaxWorldSize returns undefined with no layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:411](/source/tests/gui/layergroup-test-js/#L411) |
| includes returns false for undefined id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:418](/source/tests/gui/layergroup-test-js/#L418) |
| includes returns true after addViewLayer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:425](/source/tests/gui/layergroup-test-js/#L425) |
| getNumberOfViewLayers counts only view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:434](/source/tests/gui/layergroup-test-js/#L434) |
| getViewLayers returns only view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:446](/source/tests/gui/layergroup-test-js/#L446) |
| getViewLayers filters with callback | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:458](/source/tests/gui/layergroup-test-js/#L458) |
| getDrawLayers returns only draw layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:467](/source/tests/gui/layergroup-test-js/#L467) |
| getDrawLayers filters with callback | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:479](/source/tests/gui/layergroup-test-js/#L479) |
| getActiveViewLayer returns view layer after addViewLayer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:488](/source/tests/gui/layergroup-test-js/#L488) |
| getActiveViewLayer returns undefined for active draw layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:497](/source/tests/gui/layergroup-test-js/#L497) |
| getActiveDrawLayer returns draw layer after addDrawLayer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:507](/source/tests/gui/layergroup-test-js/#L507) |
| getBaseViewLayer returns the first view layer | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:516](/source/tests/gui/layergroup-test-js/#L516) |
| getBaseViewLayer returns undefined with no view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:526](/source/tests/gui/layergroup-test-js/#L526) |
| setActiveLayer fires activelayerchange event | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:533](/source/tests/gui/layergroup-test-js/#L533) |
| setActiveLayerById sets the active layer by id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:550](/source/tests/gui/layergroup-test-js/#L550) |
| setActiveLayerByDataId sets the active layer by data id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:563](/source/tests/gui/layergroup-test-js/#L563) |
| getViewLayersByDataId returns matching view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:576](/source/tests/gui/layergroup-test-js/#L576) |
| getDrawLayersByDataId returns matching draw layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:587](/source/tests/gui/layergroup-test-js/#L587) |
| getViewDataIndices returns data ids of all view layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:598](/source/tests/gui/layergroup-test-js/#L598) |
| setImageSmoothing propagates to view layers only | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:610](/source/tests/gui/layergroup-test-js/#L610) |
| draw delegates to all layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:623](/source/tests/gui/layergroup-test-js/#L623) |
| display delegates flag to all layers | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:637](/source/tests/gui/layergroup-test-js/#L637) |
| removeLayer fires layerremove event | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:651](/source/tests/gui/layergroup-test-js/#L651) |
| removeLayer throws when the layer is not in the group | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:665](/source/tests/gui/layergroup-test-js/#L665) |
| empty clears all layers and fires layerremove for each | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:674](/source/tests/gui/layergroup-test-js/#L674) |
| removeLayersByDataId removes layers matching the data id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:690](/source/tests/gui/layergroup-test-js/#L690) |
| setShowCrosshair get/set round-trips correctly | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:704](/source/tests/gui/layergroup-test-js/#L704) |
| PositionBinder binds the full position of the same data | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:723](/source/tests/gui/layergroup-test-js/#L723) |
| PositionBinder follows the volume id of the same origin | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:734](/source/tests/gui/layergroup-test-js/#L734) |
| PositionBinder keeps the volume without a matching id | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:748](/source/tests/gui/layergroup-test-js/#L748) |
| PositionBinder keeps the target slice on a volume only move | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:782](/source/tests/gui/layergroup-test-js/#L782) |
| PositionBinder follows the in-plane position of a single slice target | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:794](/source/tests/gui/layergroup-test-js/#L794) |
| PositionBinder keeps the in-plane position of a single slice target on a volume only move | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:807](/source/tests/gui/layergroup-test-js/#L807) |
| PositionBinder ignores an unchanged position | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:820](/source/tests/gui/layergroup-test-js/#L820) |
| PositionBinder follows an unchanged index of other data | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:835](/source/tests/gui/layergroup-test-js/#L835) |
| PositionBinder ignores a target still loading | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:847](/source/tests/gui/layergroup-test-js/#L847) |
| PositionBinder does not modify the event value | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:859](/source/tests/gui/layergroup-test-js/#L859) |
| ViewController canSyncVolume | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:871](/source/tests/gui/layergroup-test-js/#L871) |
| PositionBinder syncs the volume id of stage layer groups | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:904](/source/tests/gui/layergroup-test-js/#L904) |
| WindowLevelBinder ignores an event from different data | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:939](/source/tests/gui/layergroup-test-js/#L939) |
| WindowLevelBinder sets the window level values when no preset name is given | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:951](/source/tests/gui/layergroup-test-js/#L951) |
| WindowLevelBinder sets the window level values for a 'manual' preset name | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:967](/source/tests/gui/layergroup-test-js/#L967) |
| WindowLevelBinder sets the preset when the name is known | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:984](/source/tests/gui/layergroup-test-js/#L984) |
| WindowLevelBinder sets the window level values for an unknown preset name | ✅ | ⚠️ No requirement reference | [layerGroup.test.js:997](/source/tests/gui/layergroup-test-js/#L997) |
| ViewLayer highlightSegment not a mask | ✅ | ⚠️ No requirement reference | [viewLayer.test.js:76](/source/tests/gui/viewlayer-test-js/#L76) |
| ViewLayer highlightSegment dim and reset | ✅ | ⚠️ No requirement reference | [viewLayer.test.js:81](/source/tests/gui/viewlayer-test-js/#L81) |
| ViewLayer highlightSegment one at a time | ✅ | ⚠️ No requirement reference | [viewLayer.test.js:100](/source/tests/gui/viewlayer-test-js/#L100) |
| ViewLayer highlightSegment custom | ✅ | ⚠️ No requirement reference | [viewLayer.test.js:118](/source/tests/gui/viewlayer-test-js/#L118) |
| ViewLayer shares canvas size checks | ✅ | ⚠️ No requirement reference | [viewLayer.test.js:161](/source/tests/gui/viewlayer-test-js/#L161) |
| ViewLayer onimagegeometrychange fires basesizechange | ✅ | ⚠️ No requirement reference | [viewLayer.test.js:185](/source/tests/gui/viewlayer-test-js/#L185) |

### gui DrawLayer getAnnotationAt

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| returns the top most annotation containing the point | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:182](/source/tests/gui/drawlayer-test-js/#L182) |
| skips hidden annotations | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:200](/source/tests/gui/drawlayer-test-js/#L200) |
| undefined without current position | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:211](/source/tests/gui/drawlayer-test-js/#L211) |

### gui DrawLayer setCurrentPosition

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| keeps the time index of a position without one | ✅ | ⚠️ No requirement reference | [drawLayer.test.js:228](/source/tests/gui/drawlayer-test-js/#L228) |

### gui/Stage

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| initial state: no layer groups, undefined active | ✅ | ⚠️ No requirement reference | [stage.test.js:28](/source/tests/gui/stage-test-js/#L28) |
| addLayerGroup creates a layer group and marks it active | ✅ | ⚠️ No requirement reference | [stage.test.js:35](/source/tests/gui/stage-test-js/#L35) |
| addLayerGroup: each new group becomes the active one | ✅ | ⚠️ No requirement reference | [stage.test.js:43](/source/tests/gui/stage-test-js/#L43) |
| setActiveLayerGroup changes the active layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:52](/source/tests/gui/stage-test-js/#L52) |
| setActiveLayerGroup ignores an invalid index | ✅ | ⚠️ No requirement reference | [stage.test.js:61](/source/tests/gui/stage-test-js/#L61) |
| getLayerGroupByDivId returns the correct group or undefined | ✅ | ⚠️ No requirement reference | [stage.test.js:75](/source/tests/gui/stage-test-js/#L75) |
| getViewLayersByDataId aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js:84](/source/tests/gui/stage-test-js/#L84) |
| getViewLayers aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js:96](/source/tests/gui/stage-test-js/#L96) |
| getViewLayers forwards the callback to each layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:108](/source/tests/gui/stage-test-js/#L108) |
| getDrawLayersByDataId aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js:117](/source/tests/gui/stage-test-js/#L117) |
| getDrawLayers aggregates results from all layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js:129](/source/tests/gui/stage-test-js/#L129) |
| getDrawLayers forwards the callback to each layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:141](/source/tests/gui/stage-test-js/#L141) |
| setBinders throws on null input | ✅ | ⚠️ No requirement reference | [stage.test.js:150](/source/tests/gui/stage-test-js/#L150) |
| setBinders throws on undefined input | ✅ | ⚠️ No requirement reference | [stage.test.js:155](/source/tests/gui/stage-test-js/#L155) |
| setBinders accepts an empty list without throwing | ✅ | ⚠️ No requirement reference | [stage.test.js:160](/source/tests/gui/stage-test-js/#L160) |
| empty clears all layer groups and resets the active index | ✅ | ⚠️ No requirement reference | [stage.test.js:165](/source/tests/gui/stage-test-js/#L165) |
| removeLayersByDataId delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:174](/source/tests/gui/stage-test-js/#L174) |
| removeLayerGroup removes the group and updates the count | ✅ | ⚠️ No requirement reference | [stage.test.js:185](/source/tests/gui/stage-test-js/#L185) |
| removeLayerGroup clears active index when active group removed | ✅ | ⚠️ No requirement reference | [stage.test.js:194](/source/tests/gui/stage-test-js/#L194) |
| removeLayerGroup throws when the group is not found | ✅ | ⚠️ No requirement reference | [stage.test.js:202](/source/tests/gui/stage-test-js/#L202) |
| resetZoomPan delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:208](/source/tests/gui/stage-test-js/#L208) |
| resetViews delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:219](/source/tests/gui/stage-test-js/#L219) |
| draw delegates to every layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:230](/source/tests/gui/stage-test-js/#L230) |
| setImageSmoothing propagates to existing layer groups | ✅ | ⚠️ No requirement reference | [stage.test.js:241](/source/tests/gui/stage-test-js/#L241) |
| fitToContainer calls fitToContainer on each layer group | ✅ | ⚠️ No requirement reference | [stage.test.js:252](/source/tests/gui/stage-test-js/#L252) |
| fitToContainer uses minimum ratio across bound groups | ✅ | ⚠️ No requirement reference | [stage.test.js:267](/source/tests/gui/stage-test-js/#L267) |

### image

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Annotation constructor sets unique non-empty ids and default values | ✅ | ⚠️ No requirement reference | [annotation.test.js:171](/source/tests/image/annotation-test-js/#L171) |
| Annotation instances have unique tracking ids | ✅ | ⚠️ No requirement reference | [annotation.test.js:191](/source/tests/image/annotation-test-js/#L191) |
| Annotation addMetaItem / getMetaItem / getMetaConceptIds | ✅ | ⚠️ No requirement reference | [annotation.test.js:205](/source/tests/image/annotation-test-js/#L205) |
| Annotation addMetaItem warns on duplicate concept id | ✅ | ⚠️ No requirement reference | [annotation.test.js:235](/source/tests/image/annotation-test-js/#L235) |
| Annotation removeMetaItem deletes an existing entry silently | ✅ | ⚠️ No requirement reference | [annotation.test.js:254](/source/tests/image/annotation-test-js/#L254) |
| Annotation canView returns false before init | ✅ | ⚠️ No requirement reference | [annotation.test.js:275](/source/tests/image/annotation-test-js/#L275) |
| Annotation getText returns plain textExpr when no quantification | ✅ | ⚠️ No requirement reference | [annotation.test.js:287](/source/tests/image/annotation-test-js/#L287) |
| Annotation getText replaces {flags} from quantification | ✅ | ⚠️ No requirement reference | [annotation.test.js:297](/source/tests/image/annotation-test-js/#L297) |
| Annotation getText returns empty string for default textExpr | ✅ | ⚠️ No requirement reference | [annotation.test.js:309](/source/tests/image/annotation-test-js/#L309) |
| Annotation isCompatibleView delegates to planeHelper when no planePoints | ✅ | ⚠️ No requirement reference | [annotation.test.js:321](/source/tests/image/annotation-test-js/#L321) |
| Annotation isCompatibleView compares cosines when planePoints set | ✅ | ⚠️ No requirement reference | [annotation.test.js:341](/source/tests/image/annotation-test-js/#L341) |
| Annotation getOrientationName returns undefined without planePoints | ✅ | ⚠️ No requirement reference | [annotation.test.js:380](/source/tests/image/annotation-test-js/#L380) |
| Annotation getOrientationName returns a string when planePoints set | ✅ | ⚠️ No requirement reference | [annotation.test.js:390](/source/tests/image/annotation-test-js/#L390) |
| Annotation init sets referencedSopInstanceUID and enables canView | ✅ | ⚠️ No requirement reference | [annotation.test.js:412](/source/tests/image/annotation-test-js/#L412) |
| Annotation init sets the referencedFrameNumber | ✅ | ⚠️ No requirement reference | [annotation.test.js:430](/source/tests/image/annotation-test-js/#L430) |
| Annotation getCentroid with volume ids | ✅ | ⚠️ No requirement reference | [annotation.test.js:448](/source/tests/image/annotation-test-js/#L448) |
| Annotation on a multi-frame instance keeps its slice | ✅ | ⚠️ No requirement reference | [annotation.test.js:487](/source/tests/image/annotation-test-js/#L487) |
| Annotation read on a 4D image | ✅ | ⚠️ No requirement reference | [annotation.test.js:556](/source/tests/image/annotation-test-js/#L556) |
| Annotation on an image with a repeated UID | ✅ | ⚠️ No requirement reference | [annotation.test.js:669](/source/tests/image/annotation-test-js/#L669) |
| Annotation init is a no-op when called a second time | ✅ | ⚠️ No requirement reference | [annotation.test.js:742](/source/tests/image/annotation-test-js/#L742) |
| Annotation init stores planePoints for oblique orientation | ✅ | ⚠️ No requirement reference | [annotation.test.js:760](/source/tests/image/annotation-test-js/#L760) |
| Annotation setViewController warns when UID does not match | ✅ | ⚠️ No requirement reference | [annotation.test.js:777](/source/tests/image/annotation-test-js/#L777) |
| Annotation setViewController is ignored for incompatible view | ✅ | ⚠️ No requirement reference | [annotation.test.js:794](/source/tests/image/annotation-test-js/#L794) |
| Annotation setViewController enables canView for compatible view | ✅ | ⚠️ No requirement reference | [annotation.test.js:821](/source/tests/image/annotation-test-js/#L821) |
| Annotation setViewController replaces legacy plane cosines | ✅ | ⚠️ No requirement reference | [annotation.test.js:839](/source/tests/image/annotation-test-js/#L839) |
| Annotation setTextExpr warns when no view controller is set | ✅ | ⚠️ No requirement reference | [annotation.test.js:873](/source/tests/image/annotation-test-js/#L873) |
| Annotation setTextExpr uses modality-specific text when available | ✅ | ⚠️ No requirement reference | [annotation.test.js:886](/source/tests/image/annotation-test-js/#L886) |
| Annotation setTextExpr falls back to "*" key for unknown modality | ✅ | ⚠️ No requirement reference | [annotation.test.js:900](/source/tests/image/annotation-test-js/#L900) |
| Annotation getFactory returns undefined when mathShape is not set | ✅ | ⚠️ No requirement reference | [annotation.test.js:918](/source/tests/image/annotation-test-js/#L918) |
| Annotation getFactory warns and returns undefined for unsupported shape | ✅ | ⚠️ No requirement reference | [annotation.test.js:929](/source/tests/image/annotation-test-js/#L929) |
| annotationGroupEventNames contains expected event strings | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:55](/source/tests/image/annotationgroup-test-js/#L55) |
| AnnotationGroup constructor creates an empty editable group | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:71](/source/tests/image/annotationgroup-test-js/#L71) |
| AnnotationGroup constructor accepts a pre-built list | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:82](/source/tests/image/annotationgroup-test-js/#L82) |
| AnnotationGroup setEditable updates flag and fires event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:97](/source/tests/image/annotationgroup-test-js/#L97) |
| AnnotationGroup setColour / getColour round-trip | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:123](/source/tests/image/annotationgroup-test-js/#L123) |
| AnnotationGroup add appends annotation and fires annotationadd | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:137](/source/tests/image/annotationgroup-test-js/#L137) |
| AnnotationGroup add forwards propagate flag in event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:155](/source/tests/image/annotationgroup-test-js/#L155) |
| AnnotationGroup find returns annotation by UID or undefined | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:174](/source/tests/image/annotationgroup-test-js/#L174) |
| AnnotationGroup update replaces annotation and fires event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:191](/source/tests/image/annotationgroup-test-js/#L191) |
| AnnotationGroup update triggers quantification for mathShape key | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:212](/source/tests/image/annotationgroup-test-js/#L212) |
| AnnotationGroup update triggers quantification for textExpr key | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:227](/source/tests/image/annotationgroup-test-js/#L227) |
| AnnotationGroup update skips quantification for unrelated keys | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:242](/source/tests/image/annotationgroup-test-js/#L242) |
| AnnotationGroup update warns when annotation UID is not found | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:257](/source/tests/image/annotationgroup-test-js/#L257) |
| AnnotationGroup remove deletes annotation and fires event | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:272](/source/tests/image/annotationgroup-test-js/#L272) |
| AnnotationGroup remove warns when annotation UID is not found | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:291](/source/tests/image/annotationgroup-test-js/#L291) |
| AnnotationGroup remove only removes the targeted annotation | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:302](/source/tests/image/annotationgroup-test-js/#L302) |
| AnnotationGroup setViewController delegates to all annotations | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:326](/source/tests/image/annotationgroup-test-js/#L326) |
| AnnotationGroup meta data set / get / has round-trip | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:352](/source/tests/image/annotationgroup-test-js/#L352) |
| AnnotationGroup removeEventListener stops callback from firing | ✅ | ⚠️ No requirement reference | [annotationGroup.test.js:377](/source/tests/image/annotationgroup-test-js/#L377) |
| PixelBufferDecoder constructor creates a ThreadPool with the default size | ✅ | ⚠️ No requirement reference | [decoder.test.js:82](/source/tests/image/decoder-test-js/#L82) |
| PixelBufferDecoder default event handlers exist and do not throw | ✅ | ⚠️ No requirement reference | [decoder.test.js:99](/source/tests/image/decoder-test-js/#L99) |
| PixelBufferDecoder decode wires event handlers to pool on first call | ✅ | ⚠️ No requirement reference | [decoder.test.js:119](/source/tests/image/decoder-test-js/#L119) |
| PixelBufferDecoder decode wires callbacks only on the first call | ✅ | ⚠️ No requirement reference | [decoder.test.js:139](/source/tests/image/decoder-test-js/#L139) |
| PixelBufferDecoder decode routes jpeg-baseline to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js:162](/source/tests/image/decoder-test-js/#L162) |
| PixelBufferDecoder decode routes jpeg-lossless to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js:175](/source/tests/image/decoder-test-js/#L175) |
| PixelBufferDecoder decode routes jpeg2000 to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js:189](/source/tests/image/decoder-test-js/#L189) |
| PixelBufferDecoder decode routes rle to correct task | ✅ | ⚠️ No requirement reference | [decoder.test.js:201](/source/tests/image/decoder-test-js/#L201) |
| PixelBufferDecoder decode passes buffer, meta and info to task | ✅ | ⚠️ No requirement reference | [decoder.test.js:217](/source/tests/image/decoder-test-js/#L217) |
| PixelBufferDecoder task posts a compact transferred copy | ✅ | ⚠️ No requirement reference | [decoder.test.js:236](/source/tests/image/decoder-test-js/#L236) |
| PixelBufferDecoder decode ignores unknown algorithm names | ✅ | ⚠️ No requirement reference | [decoder.test.js:266](/source/tests/image/decoder-test-js/#L266) |
| PixelBufferDecoder abort delegates to pool.abort | ✅ | ⚠️ No requirement reference | [decoder.test.js:282](/source/tests/image/decoder-test-js/#L282) |
| DicomBufferToData uncompressed event sequence | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:298](/source/tests/image/dicombuffertodata-test-js/#L298) |
| DicomBufferToData uncompressed data meta and buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:314](/source/tests/image/dicombuffertodata-test-js/#L314) |
| DicomBufferToData non image data: no buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:335](/source/tests/image/dicombuffertodata-test-js/#L335) |
| DicomBufferToData parse error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:351](/source/tests/image/dicombuffertodata-test-js/#L351) |
| DicomBufferToData abort without decoder | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:372](/source/tests/image/dicombuffertodata-test-js/#L372) |
| DicomBufferToData multi frame: abort at first loaded item, uncompressed no more item nor load | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:388](/source/tests/image/dicombuffertodata-test-js/#L388) |
| DicomBufferToData multi frame: abort at first loaded item, RLE no more item nor load | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:388](/source/tests/image/dicombuffertodata-test-js/#L388) |
| DicomBufferToData RLE test-img-00 single frame: decoded buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:417](/source/tests/image/dicombuffertodata-test-js/#L417) |
| DicomBufferToData RLE test-img-00 multi frame: one data per frame | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:440](/source/tests/image/dicombuffertodata-test-js/#L440) |
| DicomBufferToData RLE test-img-02 single frame: decoded buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:417](/source/tests/image/dicombuffertodata-test-js/#L417) |
| DicomBufferToData RLE test-img-02 multi frame: one data per frame | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:440](/source/tests/image/dicombuffertodata-test-js/#L440) |
| DicomBufferToData uncompressed structure: multiframe one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData uncompressed structure: multiframe each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData uncompressed structure: multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData uncompressed structure: multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData uncompressed structure: multiframe multi-volume one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData uncompressed structure: multiframe multi-volume each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData uncompressed structure: multiple single-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData uncompressed structure: multiple single-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData uncompressed structure: multiple single-frame one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData uncompressed structure: multiple single-frame each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData uncompressed structure: multiple multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData uncompressed structure: multiple multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData uncompressed assembled structure: multiframe no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: multiframe same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: multiframe same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-volume no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-volume same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: multiframe multi-volume same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData uncompressed assembled structure: multiple single-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: multiple single-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: multiple single-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData uncompressed assembled structure: multiple single-frame no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: multiple single-frame same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: multiple single-frame same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData uncompressed assembled structure: multiple multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: multiple multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: multiple multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData uncompressed assembled structure: unsorted multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData uncompressed assembled structure: unsorted multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData uncompressed assembled structure: unsorted multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE structure: multiframe one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData RLE structure: multiframe each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData RLE structure: multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData RLE structure: multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData RLE structure: multiframe multi-volume one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData RLE structure: multiframe multi-volume each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData RLE structure: multiple single-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData RLE structure: multiple single-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData RLE structure: multiple single-frame one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData RLE structure: multiple single-frame each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData RLE structure: multiple multiframe multi-slice one load per file, one data per frame, no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:508](/source/tests/image/dicombuffertodata-test-js/#L508) |
| DicomBufferToData RLE structure: multiple multiframe multi-slice each data has its file meta and frame buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:527](/source/tests/image/dicombuffertodata-test-js/#L527) |
| DicomBufferToData RLE assembled structure: multiframe no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: multiframe same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: multiframe same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE assembled structure: multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE assembled structure: multiframe multi-volume no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: multiframe multi-volume same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: multiframe multi-volume same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE assembled structure: multiple single-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: multiple single-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: multiple single-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE assembled structure: multiple single-frame no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: multiple single-frame same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: multiple single-frame same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE assembled structure: multiple multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: multiple multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: multiple multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE assembled structure: unsorted multiframe multi-slice no error | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:584](/source/tests/image/dicombuffertodata-test-js/#L584) |
| DicomBufferToData RLE assembled structure: unsorted multiframe multi-slice same size and origins | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:589](/source/tests/image/dicombuffertodata-test-js/#L589) |
| DicomBufferToData RLE assembled structure: unsorted multiframe multi-slice same buffer | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:601](/source/tests/image/dicombuffertodata-test-js/#L601) |
| DicomBufferToData RLE: several data indices on one converter | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:612](/source/tests/image/dicombuffertodata-test-js/#L612) |
| DicomBufferToData RLE: items decoded in any order reverse order: data per frame, load after the last item | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:649](/source/tests/image/dicombuffertodata-test-js/#L649) |
| DicomBufferToData RLE: items decoded in any order interleaved data indices | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:692](/source/tests/image/dicombuffertodata-test-js/#L692) |
| DicomBufferToData RLE: missing BitsAllocated for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:754](/source/tests/image/dicombuffertodata-test-js/#L754) |
| DicomBufferToData RLE: missing Rows for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:754](/source/tests/image/dicombuffertodata-test-js/#L754) |
| DicomBufferToData RLE: missing Columns for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:754](/source/tests/image/dicombuffertodata-test-js/#L754) |
| DicomBufferToData RLE: missing Rows and Columns for decompression error event naming the missing tags | ✅ | ⚠️ No requirement reference | [dicomBufferToData.test.js:754](/source/tests/image/dicombuffertodata-test-js/#L754) |
| getViewFromDOMImage returns data and source | ✅ | ⚠️ No requirement reference | [domReader.test.js:170](/source/tests/image/domreader-test-js/#L170) |
| getViewFromDOMImage uses willReadFrequently | ✅ | ⚠️ No requirement reference | [domReader.test.js:184](/source/tests/image/domreader-test-js/#L184) |
| getViewFromDOMImage with URL origin sets info fields | ✅ | ⚠️ No requirement reference | [domReader.test.js:197](/source/tests/image/domreader-test-js/#L197) |
| getViewFromDOMImage with File origin sets info fields | ✅ | ⚠️ No requirement reference | [domReader.test.js:214](/source/tests/image/domreader-test-js/#L214) |
| getViewFromDOMImage defaults imageUid to 0 when index is falsy | ✅ | ⚠️ No requirement reference | [domReader.test.js:233](/source/tests/image/domreader-test-js/#L233) |
| getViewFromDOMImage creates RGB image | ✅ | ⚠️ No requirement reference | [domReader.test.js:243](/source/tests/image/domreader-test-js/#L243) |
| getViewFromDOMImage strips alpha channel from pixel data | ✅ | ⚠️ No requirement reference | [domReader.test.js:255](/source/tests/image/domreader-test-js/#L255) |
| getViewFromDOMImage sets SeriesInstanceUID in image meta | ✅ | ⚠️ No requirement reference | [domReader.test.js:272](/source/tests/image/domreader-test-js/#L272) |
| getViewFromDOMVideo calls onloaditem on first seek (URL origin) | ✅ | ⚠️ No requirement reference | [domReader.test.js:290](/source/tests/image/domreader-test-js/#L290) |
| getViewFromDOMVideo calls onloaditem on first seek (File origin) | ✅ | ⚠️ No requirement reference | [domReader.test.js:317](/source/tests/image/domreader-test-js/#L317) |
| getViewFromDOMVideo uses willReadFrequently | ✅ | ⚠️ No requirement reference | [domReader.test.js:339](/source/tests/image/domreader-test-js/#L339) |
| getViewFromDOMVideo calls onprogress for each frame | ✅ | ⚠️ No requirement reference | [domReader.test.js:357](/source/tests/image/domreader-test-js/#L357) |
| getViewFromDOMVideo fires onload and onloadend after last frame | ✅ | ⚠️ No requirement reference | [domReader.test.js:381](/source/tests/image/domreader-test-js/#L381) |
| getViewFromDOMVideo appends frames and removes listener when done | ✅ | ⚠️ No requirement reference | [domReader.test.js:403](/source/tests/image/domreader-test-js/#L403) |
| ThresholdFilter getName returns Threshold | ✅ | ⚠️ No requirement reference | [filter.test.js:48](/source/tests/image/filter-test-js/#L48) |
| ThresholdFilter min/max accessors round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js:55](/source/tests/image/filter-test-js/#L55) |
| ThresholdFilter setOriginalImage/getOriginalImage round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js:66](/source/tests/image/filter-test-js/#L66) |
| ThresholdFilter update returns a new image | ✅ | ⚠️ No requirement reference | [filter.test.js:76](/source/tests/image/filter-test-js/#L76) |
| ThresholdFilter keeps values inside [min, max] | ✅ | ⚠️ No requirement reference | [filter.test.js:90](/source/tests/image/filter-test-js/#L90) |
| ThresholdFilter replaces out-of-range values with imageMin | ✅ | URS [#DWV-REQ-UI-06-001 (Image thresholding)](/tutorials/user-stories#dwv-req-ui-06-001-image-thresholding) | [filter.test.js:105](/source/tests/image/filter-test-js/#L105) |
| SharpenFilter getName returns Sharpen | ✅ | ⚠️ No requirement reference | [filter.test.js:132](/source/tests/image/filter-test-js/#L132) |
| SharpenFilter setOriginalImage/getOriginalImage round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js:139](/source/tests/image/filter-test-js/#L139) |
| SharpenFilter update returns a new image | ✅ | ⚠️ No requirement reference | [filter.test.js:149](/source/tests/image/filter-test-js/#L149) |
| SharpenFilter preserves a uniform image | ✅ | ⚠️ No requirement reference | [filter.test.js:160](/source/tests/image/filter-test-js/#L160) |
| SharpenFilter amplifies isolated centre pixel by factor 5 | ✅ | URS [#DWV-REQ-UI-06-002 (Image contrast enhancement)](/tutorials/user-stories#dwv-req-ui-06-002-image-contrast-enhancement) | [filter.test.js:174](/source/tests/image/filter-test-js/#L174) |
| SobelFilter getName returns Sobel | ✅ | ⚠️ No requirement reference | [filter.test.js:194](/source/tests/image/filter-test-js/#L194) |
| SobelFilter setOriginalImage/getOriginalImage round-trip | ✅ | ⚠️ No requirement reference | [filter.test.js:201](/source/tests/image/filter-test-js/#L201) |
| SobelFilter update returns a new image | ✅ | ⚠️ No requirement reference | [filter.test.js:211](/source/tests/image/filter-test-js/#L211) |
| SobelFilter produces zero gradient for a uniform image | ✅ | ⚠️ No requirement reference | [filter.test.js:222](/source/tests/image/filter-test-js/#L222) |
| SobelFilter detects a vertical step edge | ✅ | URS [#DWV-REQ-UI-06-003 (Image contour extraction)](/tutorials/user-stories#dwv-req-ui-06-003-image-contour-extraction) | [filter.test.js:236](/source/tests/image/filter-test-js/#L236) |
| Geometry class | ✅ | ⚠️ No requirement reference | [geometry.test.js:24](/source/tests/image/geometry-test-js/#L24) |
| Geometry isSimilar | ✅ | ⚠️ No requirement reference | [geometry.test.js:109](/source/tests/image/geometry-test-js/#L109) |
| Geometry intersects | ✅ | ⚠️ No requirement reference | [geometry.test.js:167](/source/tests/image/geometry-test-js/#L167) |
| Geometry worldToIndex resolves the correct slice for irregular spacing | ✅ | ⚠️ No requirement reference | [geometry.test.js:225](/source/tests/image/geometry-test-js/#L225) |
| Geometry worldToIndex falls back to arithmetic for out-of-range positions | ✅ | ⚠️ No requirement reference | [geometry.test.js:252](/source/tests/image/geometry-test-js/#L252) |
| Geometry worldToIndex and getSliceIndex resolve the correct slice for a real gantry-tilted geometry | ✅ | ⚠️ No requirement reference | [geometry.test.js:288](/source/tests/image/geometry-test-js/#L288) |
| Geometry worldToIndex does not duplicate the mask's last slice at the reference slice just past it | ✅ | ⚠️ No requirement reference | [geometry.test.js:375](/source/tests/image/geometry-test-js/#L375) |
| Geometry getSliceIndex | ✅ | ⚠️ No requirement reference | [geometry.test.js:444](/source/tests/image/geometry-test-js/#L444) |
| Geometry getSliceIndex with time | ✅ | ⚠️ No requirement reference | [geometry.test.js:495](/source/tests/image/geometry-test-js/#L495) |
| Geometry checkTimeOrigins | ✅ | ⚠️ No requirement reference | [geometry.test.js:521](/source/tests/image/geometry-test-js/#L521) |
| Geometry non integer times | ✅ | ⚠️ No requirement reference | [geometry.test.js:588](/source/tests/image/geometry-test-js/#L588) |
| Geometry volume id position | ✅ | ⚠️ No requirement reference | [geometry.test.js:632](/source/tests/image/geometry-test-js/#L632) |
| Geometry large volume ids | ✅ | ⚠️ No requirement reference | [geometry.test.js:700](/source/tests/image/geometry-test-js/#L700) |
| Geometry canSyncVolume | ✅ | ⚠️ No requirement reference | [geometry.test.js:729](/source/tests/image/geometry-test-js/#L729) |
| Geometry time checks and updates | ✅ | ⚠️ No requirement reference | [geometry.test.js:755](/source/tests/image/geometry-test-js/#L755) |
| Geometry setVolumeValues | ✅ | ⚠️ No requirement reference | [geometry.test.js:792](/source/tests/image/geometry-test-js/#L792) |
| Geometry sortOrigins | ✅ | ⚠️ No requirement reference | [geometry.test.js:825](/source/tests/image/geometry-test-js/#L825) |
| Geometry sortOrigins orders origins along a tilted normal | ✅ | ⚠️ No requirement reference | [geometry.test.js:845](/source/tests/image/geometry-test-js/#L845) |
| Geometry canAppendSlice orientation tolerance | ✅ | ⚠️ No requirement reference | [geometry.test.js:888](/source/tests/image/geometry-test-js/#L888) |
| Image getValue | ✅ | ⚠️ No requirement reference | [image.test.js:95](/source/tests/image/image-test-js/#L95) |
| Image histogram | ✅ | ⚠️ No requirement reference | [image.test.js:170](/source/tests/image/image-test-js/#L170) |
| Image append slice | ✅ | ⚠️ No requirement reference | [image.test.js:223](/source/tests/image/image-test-js/#L223) |
| Image append slice window presets | ✅ | ⚠️ No requirement reference | [image.test.js:363](/source/tests/image/image-test-js/#L363) |
| Image convolute2D | ✅ | ⚠️ No requirement reference | [image.test.js:425](/source/tests/image/image-test-js/#L425) |
| Image transform | ✅ | ⚠️ No requirement reference | [image.test.js:465](/source/tests/image/image-test-js/#L465) |
| Image compose | ✅ | ⚠️ No requirement reference | [image.test.js:518](/source/tests/image/image-test-js/#L518) |
| ImageFactory | ✅ | ⚠️ No requirement reference | [image.test.js:555](/source/tests/image/image-test-js/#L555) |
| hasValues | ✅ | ⚠️ No requirement reference | [image.test.js:609](/source/tests/image/image-test-js/#L609) |
| clone | ✅ | ⚠️ No requirement reference | [image.test.js:665](/source/tests/image/image-test-js/#L665) |
| Image resample keeps volume ids | ✅ | ⚠️ No requirement reference | [image.test.js:723](/source/tests/image/image-test-js/#L723) |
| Image getRescaledValuesAtPosition | ✅ | ⚠️ No requirement reference | [image.test.js:789](/source/tests/image/image-test-js/#L789) |
| Image getVolumeIndexForImageUid | ✅ | ⚠️ No requirement reference | [image.test.js:878](/source/tests/image/image-test-js/#L878) |
| Image frame numbers of a multi-frame instance | ✅ | ⚠️ No requirement reference | [image.test.js:940](/source/tests/image/image-test-js/#L940) |
| ImageHistogram identity RSI | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:30](/source/tests/image/imagehistogram-test-js/#L30) |
| ImageHistogram rescales non integer values | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:43](/source/tests/image/imagehistogram-test-js/#L43) |
| ImageHistogram merges equal values from different RSI | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:57](/source/tests/image/imagehistogram-test-js/#L57) |
| ImageHistogram sorts entries with negative slope | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:74](/source/tests/image/imagehistogram-test-js/#L74) |
| ImageHistogram unit | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:85](/source/tests/image/imagehistogram-test-js/#L85) |
| ImageHistogram empty | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:90](/source/tests/image/imagehistogram-test-js/#L90) |
| ImageHistogram getIntervalPercentages uses rescaled values | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:100](/source/tests/image/imagehistogram-test-js/#L100) |
| ImageHistogram getStats matches getStats on values | ✅ | ⚠️ No requirement reference | [imageHistogram.test.js:108](/source/tests/image/imagehistogram-test-js/#L108) |
| simpleRange iterator | ✅ | ⚠️ No requirement reference | [iterator.test.js:199](/source/tests/image/iterator-test-js/#L199) |
| Range iterator axial | ✅ | ⚠️ No requirement reference | [iterator.test.js:235](/source/tests/image/iterator-test-js/#L235) |
| Range iterator coronal | ✅ | ⚠️ No requirement reference | [iterator.test.js:284](/source/tests/image/iterator-test-js/#L284) |
| Range iterator sagittal | ✅ | ⚠️ No requirement reference | [iterator.test.js:338](/source/tests/image/iterator-test-js/#L338) |
| RGB iterator | ✅ | ⚠️ No requirement reference | [iterator.test.js:391](/source/tests/image/iterator-test-js/#L391) |
| getSliceIterator | ✅ | ⚠️ No requirement reference | [iterator.test.js:471](/source/tests/image/iterator-test-js/#L471) |
| Region iterator | ✅ | ⚠️ No requirement reference | [iterator.test.js:564](/source/tests/image/iterator-test-js/#L564) |
| LabelingFilter class | ✅ | ⚠️ No requirement reference | [labeling.test.js:30](/source/tests/image/labeling-test-js/#L30) |
| bufferToPolygons: pixel edges | ✅ | ⚠️ No requirement reference | [maskPolygons.test.js:39](/source/tests/image/maskpolygons-test-js/#L39) |
| bufferToPolygons: connectivity, value and offset | ✅ | ⚠️ No requirement reference | [maskPolygons.test.js:59](/source/tests/image/maskpolygons-test-js/#L59) |
| findHolePolygons | ✅ | ⚠️ No requirement reference | [maskPolygons.test.js:85](/source/tests/image/maskpolygons-test-js/#L85) |
| fillPolygons | ✅ | ⚠️ No requirement reference | [maskPolygons.test.js:132](/source/tests/image/maskpolygons-test-js/#L132) |
| polygons round-trip | ✅ | ⚠️ No requirement reference | [maskPolygons.test.js:167](/source/tests/image/maskpolygons-test-js/#L167) |
| MaskSegmentHelper constructor reads pre-existing segments | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:88](/source/tests/image/masksegmenthelper-test-js/#L88) |
| MaskSegmentHelper constructor initialises meta.custom when absent | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:99](/source/tests/image/masksegmenthelper-test-js/#L99) |
| MaskSegmentHelper constructor adds segments array when missing | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:117](/source/tests/image/masksegmenthelper-test-js/#L117) |
| MaskSegmentHelper getMask returns the mask image | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:135](/source/tests/image/masksegmenthelper-test-js/#L135) |
| MaskSegmentHelper hasSegment and getSegment | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:158](/source/tests/image/masksegmenthelper-test-js/#L158) |
| MaskSegmentHelper getNumberOfSegments tracks add/remove | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:173](/source/tests/image/masksegmenthelper-test-js/#L173) |
| MaskSegmentHelper addSegment calls updatePaletteColourMap | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:190](/source/tests/image/masksegmenthelper-test-js/#L190) |
| MaskSegmentHelper addSegment ignores duplicate segment number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:214](/source/tests/image/masksegmenthelper-test-js/#L214) |
| MaskSegmentHelper removeSegment removes the correct segment | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:236](/source/tests/image/masksegmenthelper-test-js/#L236) |
| MaskSegmentHelper removeSegment is a no-op for unknown number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:247](/source/tests/image/masksegmenthelper-test-js/#L247) |
| MaskSegmentHelper updateSegment replaces an existing segment | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:267](/source/tests/image/masksegmenthelper-test-js/#L267) |
| MaskSegmentHelper updateSegment is a no-op for unknown number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:278](/source/tests/image/masksegmenthelper-test-js/#L278) |
| MaskSegmentHelper maskHasSegments uses displayValue when available | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:298](/source/tests/image/masksegmenthelper-test-js/#L298) |
| MaskSegmentHelper maskHasSegments falls back to segment.number | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:325](/source/tests/image/masksegmenthelper-test-js/#L325) |
| MaskSegmentHelper maskHasSegments returns false for unknown segments | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:344](/source/tests/image/masksegmenthelper-test-js/#L344) |
| MaskSegmentHelper findOverlap returns empty for blank masks | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:374](/source/tests/image/masksegmenthelper-test-js/#L374) |
| MaskSegmentHelper findOverlap: identical masks give 100% overlap | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:386](/source/tests/image/masksegmenthelper-test-js/#L386) |
| MaskSegmentHelper findOverlap: non-overlapping masks | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:420](/source/tests/image/masksegmenthelper-test-js/#L420) |
| MaskSegmentHelper findOverlap: partial overlap gives correct % | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:438](/source/tests/image/masksegmenthelper-test-js/#L438) |
| MaskSegmentHelper findOverlap | ✅ | ⚠️ No requirement reference | [maskSegmentHelper.test.js:465](/source/tests/image/masksegmenthelper-test-js/#L465) |
| MaskSegmentViewHelper isHidden returns false initially | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js:26](/source/tests/image/masksegmentviewhelper-test-js/#L26) |
| MaskSegmentViewHelper addToHidden makes segment hidden | ✅ | URS [#DWV-REQ-UI-02-004 (Display segmentation)](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation) | [maskSegmentViewHelper.test.js:34](/source/tests/image/masksegmentviewhelper-test-js/#L34) |
| MaskSegmentViewHelper addToHidden ignores duplicate | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js:46](/source/tests/image/masksegmentviewhelper-test-js/#L46) |
| MaskSegmentViewHelper removeFromHidden unhides a segment | ✅ | URS [#DWV-REQ-UI-02-004 (Display segmentation)](/tutorials/user-stories#dwv-req-ui-02-004-display-segmentation) | [maskSegmentViewHelper.test.js:63](/source/tests/image/masksegmentviewhelper-test-js/#L63) |
| MaskSegmentViewHelper removeFromHidden is a no-op for unknown | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js:77](/source/tests/image/masksegmentviewhelper-test-js/#L77) |
| MaskSegmentViewHelper manages multiple segments independently | ✅ | ⚠️ No requirement reference | [maskSegmentViewHelper.test.js:93](/source/tests/image/masksegmentviewhelper-test-js/#L93) |
| maskSurface getSegmentSurfaceMeshes: single voxel | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:80](/source/tests/image/masksurface-test-js/#L80) |
| maskSurface getSegmentSurfaceMeshes: voxel at the volume border | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:115](/source/tests/image/masksurface-test-js/#L115) |
| maskSurface getSegmentSurfaceMeshes: 2x2x2 cube | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:125](/source/tests/image/masksurface-test-js/#L125) |
| maskSurface getSegmentSurfaceMeshes: spacing and orientation | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:144](/source/tests/image/masksurface-test-js/#L144) |
| maskSurface getSegmentSurfaceMeshes: uneven slice spacing | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:169](/source/tests/image/masksurface-test-js/#L169) |
| maskSurface getSegmentSurfaceMeshes: tilted slices | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:193](/source/tests/image/masksurface-test-js/#L193) |
| maskSurface getSegmentSurfaceMeshes: connected components | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:213](/source/tests/image/masksurface-test-js/#L213) |
| maskSurface getSegmentSurfaceMeshes: random masks | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:232](/source/tests/image/masksurface-test-js/#L232) |
| maskSurface labelComponents | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:260](/source/tests/image/masksurface-test-js/#L260) |
| maskSurface isManifoldMesh | ✅ | ⚠️ No requirement reference | [maskSurface.test.js:274](/source/tests/image/masksurface-test-js/#L274) |
| isLutBitsStored | ✅ | ⚠️ No requirement reference | [modalityLut.test.js:17](/source/tests/image/modalitylut-test-js/#L17) |
| ModalityLut class | ✅ | ⚠️ No requirement reference | [modalityLut.test.js:29](/source/tests/image/modalitylut-test-js/#L29) |
| PositionHelper getGeometry returns the image geometry | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:106](/source/tests/image/positionhelper-test-js/#L106) |
| PositionHelper getScrollDimIndex returns scroll dim from view | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:113](/source/tests/image/positionhelper-test-js/#L113) |
| PositionHelper getMaximumDimValue returns size - 1 | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:120](/source/tests/image/positionhelper-test-js/#L120) |
| PositionHelper getMaximumScrollValue returns max scroll index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:129](/source/tests/image/positionhelper-test-js/#L129) |
| PositionHelper getCurrentPosition reflects initial index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:140](/source/tests/image/positionhelper-test-js/#L140) |
| PositionHelper getCurrentIndex matches initial index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:151](/source/tests/image/positionhelper-test-js/#L151) |
| PositionHelper getCurrentPositionDimValue returns index per axis | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:161](/source/tests/image/positionhelper-test-js/#L161) |
| PositionHelper getCurrentPositionScrollValue returns z index | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:173](/source/tests/image/positionhelper-test-js/#L173) |
| PositionHelper getCurrentPositionAtDimValue replaces one axis | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:180](/source/tests/image/positionhelper-test-js/#L180) |
| PositionHelper getCurrentPositionAtScrollValue replaces scroll axis | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:193](/source/tests/image/positionhelper-test-js/#L193) |
| PositionHelper setCurrentPosition updates position | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:208](/source/tests/image/positionhelper-test-js/#L208) |
| PositionHelper setCurrentPosition with undefined returns false | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:218](/source/tests/image/positionhelper-test-js/#L218) |
| PositionHelper isPositionInBounds returns true/false correctly | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:233](/source/tests/image/positionhelper-test-js/#L233) |
| PositionHelper setCurrentPositionSafe rejects out-of-bounds | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:244](/source/tests/image/positionhelper-test-js/#L244) |
| PositionHelper getIncrementPosition and getDecrementPosition | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:261](/source/tests/image/positionhelper-test-js/#L261) |
| PositionHelper incrementPosition: moves in bounds, fails at max | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:278](/source/tests/image/positionhelper-test-js/#L278) |
| PositionHelper decrementPosition: moves in bounds, fails at 0 | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:293](/source/tests/image/positionhelper-test-js/#L293) |
| PositionHelper increment/decrementPositionAlongScroll | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:306](/source/tests/image/positionhelper-test-js/#L306) |
| PositionHelper merge throws on incompatible scroll dims | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:320](/source/tests/image/positionhelper-test-js/#L320) |
| PositionHelper merge extends the scroll size | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:329](/source/tests/image/positionhelper-test-js/#L329) |
| PositionHelper merge scrolls a 4D underlay with a 3D overlay at volume > 0 | ✅ | ⚠️ No requirement reference | [positionHelper.test.js:344](/source/tests/image/positionhelper-test-js/#L344) |
| ResamplingFilter class | ✅ | ⚠️ No requirement reference | [resampling.test.js:24](/source/tests/image/resampling-test-js/#L24) |
| generateWorkerMessages passes frame views for 4D data | ✅ | ⚠️ No requirement reference | [resampling.test.js:404](/source/tests/image/resampling-test-js/#L404) |
| ResamplingThread task posts a compact transferred copy | ✅ | ⚠️ No requirement reference | [resampling.test.js:428](/source/tests/image/resampling-test-js/#L428) |
| Size class | ✅ | ⚠️ No requirement reference | [size.test.js:15](/source/tests/image/size-test-js/#L15) |
| Index to and from offset | ✅ | ⚠️ No requirement reference | [size.test.js:124](/source/tests/image/size-test-js/#L124) |
| Index normalise Point | ✅ | ⚠️ No requirement reference | [size.test.js:224](/source/tests/image/size-test-js/#L224) |
| Size normalise Index | ✅ | ⚠️ No requirement reference | [size.test.js:281](/source/tests/image/size-test-js/#L281) |
| Spacing class | ✅ | ⚠️ No requirement reference | [spacing.test.js:13](/source/tests/image/spacing-test-js/#L13) |
| SurfaceSegmentationFactory toDicom: round-trip | ✅ | URS [#DWV-REQ-IO-05-006 (Write DICOM Surface Segmentation)](/tutorials/user-stories#dwv-req-io-05-006-write-dicom-surface-segmentation) | [surfaceSegmentationFactory.test.js:188](/source/tests/image/surfacesegmentationfactory-test-js/#L188) |
| SurfaceSegmentationFactory toDicom: short triangle index list option | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:320](/source/tests/image/surfacesegmentationfactory-test-js/#L320) |
| SurfaceSegmentationFactory toDicom: extra tags are merged first | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:355](/source/tests/image/surfacesegmentationfactory-test-js/#L355) |
| SurfaceSegmentationFactory toDicom: surface item callback | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:380](/source/tests/image/surfacesegmentationfactory-test-js/#L380) |
| SurfaceSegmentationFactory toDicom: errors | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:406](/source/tests/image/surfacesegmentationfactory-test-js/#L406) |
| SurfaceSegmentationFactory toDicom: segment without algorithm name | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:417](/source/tests/image/surfacesegmentationfactory-test-js/#L417) |
| SurfaceSegmentationFactory toDicom: grayscale segment | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:430](/source/tests/image/surfacesegmentationfactory-test-js/#L430) |
| SurfaceSegmentationFactory toDicom: character set | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:452](/source/tests/image/surfacesegmentationfactory-test-js/#L452) |
| SurfaceSegmentationFactory toDicom: multi-frame source | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:470](/source/tests/image/surfacesegmentationfactory-test-js/#L470) |
| SurfaceSegmentationFactory toDicom: does not modify the image meta | ✅ | ⚠️ No requirement reference | [surfaceSegmentationFactory.test.js:499](/source/tests/image/surfacesegmentationfactory-test-js/#L499) |
| View wlchange event | ✅ | URS [#DWV-REQ-UI-03-001 (Window/level change event)](/tutorials/user-stories#dwv-req-ui-03-001-windowlevel-change-event) | [view.test.js:21](/source/tests/image/view-test-js/#L21) |
| Playback milliseconds | ✅ | ⚠️ No requirement reference | [view.test.js:61](/source/tests/image/view-test-js/#L61) |
| Generate data MONO | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:101](/source/tests/image/view-test-js/#L101) |
| Generate data MONO with RSI | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:151](/source/tests/image/view-test-js/#L151) |
| Generate data MONO float | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:203](/source/tests/image/view-test-js/#L203) |
| Generate data MONO int32 | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:259](/source/tests/image/view-test-js/#L259) |
| Generate data MONO no bits stored | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:316](/source/tests/image/view-test-js/#L316) |
| Generate data RGB | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:382](/source/tests/image/view-test-js/#L382) |
| Generate data timing | ✅ | URS [#DWV-REQ-UI-02-001 (Display image)](/tutorials/user-stories#dwv-req-ui-02-001-display-image) | [view.test.js:472](/source/tests/image/view-test-js/#L472) |
| View initial index | ✅ | ⚠️ No requirement reference | [view.test.js:524](/source/tests/image/view-test-js/#L524) |
| View segment highlight | ✅ | ⚠️ No requirement reference | [view.test.js:553](/source/tests/image/view-test-js/#L553) |
| generateImageDataMonochrome writes correct RGBA values | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js:30](/source/tests/image/viewmonochrome-test-js/#L30) |
| generateImageDataMonochrome applies windowLut before colour-map lookup | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js:58](/source/tests/image/viewmonochrome-test-js/#L58) |
| generateImageDataMonochrome alpha check | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js:86](/source/tests/image/viewmonochrome-test-js/#L86) |
| generateImageDataMonochrome does nothing for an empty iterator | ✅ | ⚠️ No requirement reference | [viewMonochrome.test.js:117](/source/tests/image/viewmonochrome-test-js/#L117) |
| generateImageDataPaletteColor writes correct RGBA for 8-bit data | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js:26](/source/tests/image/viewpalettecolor-test-js/#L26) |
| generateImageDataPaletteColor right-shifts lut values for 16-bit data | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js:54](/source/tests/image/viewpalettecolor-test-js/#L54) |
| generateImageDataPaletteColor passes pixel value and index to alpha | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js:82](/source/tests/image/viewpalettecolor-test-js/#L82) |
| generateImageDataPaletteColor does nothing for empty iterator | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js:110](/source/tests/image/viewpalettecolor-test-js/#L110) |
| generateImageDataPaletteColor logs info for 16-bit data | ✅ | ⚠️ No requirement reference | [viewPaletteColor.test.js:126](/source/tests/image/viewpalettecolor-test-js/#L126) |
| generateImageDataRgb writes RGB triplets verbatim into the buffer | ✅ | ⚠️ No requirement reference | [viewRgb.test.js:18](/source/tests/image/viewrgb-test-js/#L18) |
| generateImageDataRgb passes RGB triplet and index to alpha | ✅ | ⚠️ No requirement reference | [viewRgb.test.js:45](/source/tests/image/viewrgb-test-js/#L45) |
| generateImageDataRgb does nothing for an empty iterator | ✅ | ⚠️ No requirement reference | [viewRgb.test.js:70](/source/tests/image/viewrgb-test-js/#L70) |
| generateImageDataRgb does not alter channel values | ✅ | ⚠️ No requirement reference | [viewRgb.test.js:84](/source/tests/image/viewrgb-test-js/#L84) |
| generateImageDataYbrFull converts YBR to RGB correctly | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js:21](/source/tests/image/viewybrfull-test-js/#L21) |
| generateImageDataYbrFull with neutral chroma yields R=G=B=Y | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js:51](/source/tests/image/viewybrfull-test-js/#L51) |
| generateImageDataYbrFull passes YBR triplet and index to alpha | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js:68](/source/tests/image/viewybrfull-test-js/#L68) |
| generateImageDataYbrFull does nothing for an empty iterator | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js:93](/source/tests/image/viewybrfull-test-js/#L93) |
| generateImageDataYbrFull clamps out-of-range RGB values | ✅ | ⚠️ No requirement reference | [viewYbrFull.test.js:106](/source/tests/image/viewybrfull-test-js/#L106) |
| VoiLutLinearFunction class | ✅ | ⚠️ No requirement reference | [voiLut.test.js:16](/source/tests/image/voilut-test-js/#L16) |
| VoiLutSigmoidFunction class | ✅ | ⚠️ No requirement reference | [voiLut.test.js:52](/source/tests/image/voilut-test-js/#L52) |
| WindowLevel class | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:17](/source/tests/image/windowlevel-test-js/#L17) |
| validateWindowLevel | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:31](/source/tests/image/windowlevel-test-js/#L31) |
| getMinWindowWidth | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:71](/source/tests/image/windowlevel-test-js/#L71) |
| WindowLut class | ✅ | ⚠️ No requirement reference | [windowLut.test.js:15](/source/tests/image/windowlut-test-js/#L15) |

### Annotation contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| delegates to the math shape | ✅ | ⚠️ No requirement reference | [annotation.test.js:948](/source/tests/image/annotation-test-js/#L948) |
| arrow uses the tip to tail segment | ✅ | ⚠️ No requirement reference | [annotation.test.js:956](/source/tests/image/annotation-test-js/#L956) |
| false without a math shape contains | ✅ | ⚠️ No requirement reference | [annotation.test.js:964](/source/tests/image/annotation-test-js/#L964) |

### getSliceGeometrySpacing

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| undefined for less than two origins | ✅ | ⚠️ No requirement reference | [geometry.test.js:932](/source/tests/image/geometry-test-js/#L932) |
| throws for zero slice spacing | ✅ | ⚠️ No requirement reference | [geometry.test.js:937](/source/tests/image/geometry-test-js/#L937) |
| constant spacing, no warning | ✅ | ⚠️ No requirement reference | [geometry.test.js:943](/source/tests/image/geometry-test-js/#L943) |
| varying spacing: rounded mean and warning | ✅ | ⚠️ No requirement reference | [geometry.test.js:949](/source/tests/image/geometry-test-js/#L949) |

### mergeGeometries

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| rounded orientation | ✅ | ⚠️ No requirement reference | [geometry.test.js:964](/source/tests/image/geometry-test-js/#L964) |
| different orientation | ✅ | ⚠️ No requirement reference | [geometry.test.js:978](/source/tests/image/geometry-test-js/#L978) |
| 4D volume ids survive a merge with a 3D geometry | ✅ | ⚠️ No requirement reference | [geometry.test.js:990](/source/tests/image/geometry-test-js/#L990) |

### ImageContour

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ImageContour getDistance | ✅ | ⚠️ No requirement reference | [imageContour.test.js:15](/source/tests/image/imagecontour-test-js/#L15) |

### ImageFactory

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| test-img-00 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-00 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-00 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-00 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-00 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-00 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-00 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-00 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-01 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-01 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-01 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-01 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-01 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-01 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-01 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-01 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-02 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-02 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-02 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-02 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-02 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-02 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-02 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-02 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-03 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-03 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-03 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-03 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-03 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-03 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-03 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-03 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-04 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-04 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-04 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-04 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-04 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-04 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-04 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-04 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-05 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-05 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-05 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-05 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-05 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-05 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-05 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-05 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-06 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-06 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-06 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-06 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-06 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-06 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-06 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-06 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-07 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-07 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-07 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-07 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-07 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-07 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-07 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-07 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-08 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-08 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-08 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-08 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-08 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-08 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-08 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-08 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-09 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-09 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-09 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-09 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-09 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-09 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-09 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-09 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-10 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-10 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-10 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-10 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-10 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-10 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-10 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-10 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| test-img-11 checkElements: returns no warning | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:163](/source/tests/image/imagefactory-test-js/#L163) |
| test-img-11 create: geometry matches tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:167](/source/tests/image/imagefactory-test-js/#L167) |
| test-img-11 create: meta tags match tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:192](/source/tests/image/imagefactory-test-js/#L192) |
| test-img-11 create: length unit is mm when PixelSpacing is present | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:216](/source/tests/image/imagefactory-test-js/#L216) |
| test-img-11 create: default RSI (slope=1, intercept=0) when no rescale tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:220](/source/tests/image/imagefactory-test-js/#L220) |
| test-img-11 create: no window presets when no window tags | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:228](/source/tests/image/imagefactory-test-js/#L228) |
| test-img-11 create: pixel buffer values are preserved | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:234](/source/tests/image/imagefactory-test-js/#L234) |
| test-img-11 create: SOPInstanceUID used as frame UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:244](/source/tests/image/imagefactory-test-js/#L244) |
| multiframe - test-img-00 1.2.840.10008.… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:310](/source/tests/image/imagefactory-test-js/#L310) |
| multiframe - test-img-00 1.2.840.10008.… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:316](/source/tests/image/imagefactory-test-js/#L316) |
| multiframe - test-img-00 1.2.840.10008.… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:329](/source/tests/image/imagefactory-test-js/#L329) |
| multiframe - test-img-00 1.2.840.10008.… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:338](/source/tests/image/imagefactory-test-js/#L338) |
| multiframe - test-img-00 1.2.840.10008.… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:347](/source/tests/image/imagefactory-test-js/#L347) |
| multiframe - test-img-00 1.2.840.10008.… image UID and frame number reference each slice | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:368](/source/tests/image/imagefactory-test-js/#L368) |
| multiframe - test-img-00 1.2.840.10008.… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:375](/source/tests/image/imagefactory-test-js/#L375) |
| multiframe multi-slice - test-img-00 1.… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:310](/source/tests/image/imagefactory-test-js/#L310) |
| multiframe multi-slice - test-img-00 1.… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:316](/source/tests/image/imagefactory-test-js/#L316) |
| multiframe multi-slice - test-img-00 1.… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:329](/source/tests/image/imagefactory-test-js/#L329) |
| multiframe multi-slice - test-img-00 1.… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:338](/source/tests/image/imagefactory-test-js/#L338) |
| multiframe multi-slice - test-img-00 1.… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:347](/source/tests/image/imagefactory-test-js/#L347) |
| multiframe multi-slice - test-img-00 1.… image UID and frame number reference each slice | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:368](/source/tests/image/imagefactory-test-js/#L368) |
| multiframe multi-slice - test-img-00 1.… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:375](/source/tests/image/imagefactory-test-js/#L375) |
| multiframe multi-volume - test-img-00 1… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:310](/source/tests/image/imagefactory-test-js/#L310) |
| multiframe multi-volume - test-img-00 1… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:316](/source/tests/image/imagefactory-test-js/#L316) |
| multiframe multi-volume - test-img-00 1… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:329](/source/tests/image/imagefactory-test-js/#L329) |
| multiframe multi-volume - test-img-00 1… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:338](/source/tests/image/imagefactory-test-js/#L338) |
| multiframe multi-volume - test-img-00 1… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:347](/source/tests/image/imagefactory-test-js/#L347) |
| multiframe multi-volume - test-img-00 1… image UID and frame number reference each slice | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:368](/source/tests/image/imagefactory-test-js/#L368) |
| multiframe multi-volume - test-img-00 1… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:375](/source/tests/image/imagefactory-test-js/#L375) |
| multiple single-slice - test-img-00 1.2… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:310](/source/tests/image/imagefactory-test-js/#L310) |
| multiple single-slice - test-img-00 1.2… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:316](/source/tests/image/imagefactory-test-js/#L316) |
| multiple single-slice - test-img-00 1.2… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:329](/source/tests/image/imagefactory-test-js/#L329) |
| multiple single-slice - test-img-00 1.2… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:338](/source/tests/image/imagefactory-test-js/#L338) |
| multiple single-slice - test-img-00 1.2… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:347](/source/tests/image/imagefactory-test-js/#L347) |
| multiple single-slice - test-img-00 1.2… image UID and frame number reference each slice | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:368](/source/tests/image/imagefactory-test-js/#L368) |
| multiple single-slice - test-img-00 1.2… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:375](/source/tests/image/imagefactory-test-js/#L375) |
| multiple single-frame - test-img-00 1.2… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:310](/source/tests/image/imagefactory-test-js/#L310) |
| multiple single-frame - test-img-00 1.2… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:316](/source/tests/image/imagefactory-test-js/#L316) |
| multiple single-frame - test-img-00 1.2… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:329](/source/tests/image/imagefactory-test-js/#L329) |
| multiple single-frame - test-img-00 1.2… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:338](/source/tests/image/imagefactory-test-js/#L338) |
| multiple single-frame - test-img-00 1.2… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:347](/source/tests/image/imagefactory-test-js/#L347) |
| multiple single-frame - test-img-00 1.2… image UID and frame number reference each slice | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:368](/source/tests/image/imagefactory-test-js/#L368) |
| multiple single-frame - test-img-00 1.2… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:375](/source/tests/image/imagefactory-test-js/#L375) |
| multiple multiframe multi-slice - test-… generates the structure number of files | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:310](/source/tests/image/imagefactory-test-js/#L310) |
| multiple multiframe multi-slice - test-… geometry size | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:316](/source/tests/image/imagefactory-test-js/#L316) |
| multiple multiframe multi-slice - test-… origins are ordered along z with expected spacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:329](/source/tests/image/imagefactory-test-js/#L329) |
| multiple multiframe multi-slice - test-… meta sliceCapacity is the total number of frames | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:338](/source/tests/image/imagefactory-test-js/#L338) |
| multiple multiframe multi-slice - test-… pixel buffer holds every file with distinct content | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:347](/source/tests/image/imagefactory-test-js/#L347) |
| multiple multiframe multi-slice - test-… image UID and frame number reference each slice | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:368](/source/tests/image/imagefactory-test-js/#L368) |
| multiple multiframe multi-slice - test-… each file SOPInstanceUID is included as an image UID | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:375](/source/tests/image/imagefactory-test-js/#L375) |
| time frames frame image: one slice with the frame number as time | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:390](/source/tests/image/imagefactory-test-js/#L390) |
| unsorted frames frames image: origins are sorted | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:438](/source/tests/image/imagefactory-test-js/#L438) |
| unsorted frames frames image: buffer in spatial order | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:449](/source/tests/image/imagefactory-test-js/#L449) |
| unsorted frames frames image: frame numbers of the sorted slices | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:457](/source/tests/image/imagefactory-test-js/#L457) |
| unsorted frames frame image: one slice at the frame position | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:469](/source/tests/image/imagefactory-test-js/#L469) |
| multi-volume frames: unsorted multiframe multi-volume frame image: frame position and volume id as time | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:530](/source/tests/image/imagefactory-test-js/#L530) |
| multi-volume frames: unsorted multiframe multi-volume frames image: slices and volumes | ✅ | URS #DWV-REQ-IO-07-001 Load multi-volume data (⚠️ Unknown) | [imageFactory.test.js:550](/source/tests/image/imagefactory-test-js/#L550) |
| multi-volume frames: unsorted multiframe multi-volume frames image: append order does not matter | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:577](/source/tests/image/imagefactory-test-js/#L577) |
| multi-volume frames: unsorted multiframe multi-volume b-value frame image: frame position and volume id as time | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:530](/source/tests/image/imagefactory-test-js/#L530) |
| multi-volume frames: unsorted multiframe multi-volume b-value frames image: slices and volumes | ✅ | URS #DWV-REQ-IO-07-001 Load multi-volume data (⚠️ Unknown) | [imageFactory.test.js:550](/source/tests/image/imagefactory-test-js/#L550) |
| multi-volume frames: unsorted multiframe multi-volume b-value frames image: append order does not matter | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:577](/source/tests/image/imagefactory-test-js/#L577) |
| duplicate frame positions without volume ids | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:598](/source/tests/image/imagefactory-test-js/#L598) |
| padded colour pixel data | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:620](/source/tests/image/imagefactory-test-js/#L620) |
| create: length unit with ImagerPixelSpacing | ✅ | ⚠️ No requirement reference | [imageFactory.test.js:639](/source/tests/image/imagefactory-test-js/#L639) |

### MaskFactory

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| create: non-overlapping squares, no overlap flag | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:163](/source/tests/image/maskfactory-test-js/#L163) |
| create: throws for incomplete per-frame functional groups | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:180](/source/tests/image/maskfactory-test-js/#L180) |
| create: non-overlapping squares pixel values in label map | ✅ | URS [#DWV-REQ-IO-06-001 (Load DICOM SEG)](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg) | [maskFactory.test.js:195](/source/tests/image/maskfactory-test-js/#L195) |
| create: non-overlapping squares segment collection | ✅ | URS [#DWV-REQ-IO-06-001 (Load DICOM SEG)](/tutorials/user-stories#dwv-req-io-06-001-load-dicom-seg) | [maskFactory.test.js:212](/source/tests/image/maskfactory-test-js/#L212) |
| toDicom: non-overlapping squares round-trip | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js:239](/source/tests/image/maskfactory-test-js/#L239) |
| create: overlapping squares, overlap flag detected | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:287](/source/tests/image/maskfactory-test-js/#L287) |
| create: overlapping squares pixel values in label map | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:314](/source/tests/image/maskfactory-test-js/#L314) |
| create: overlapping squares segment collection | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:330](/source/tests/image/maskfactory-test-js/#L330) |
| toDicom: overlapping squares round-trip | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js:363](/source/tests/image/maskfactory-test-js/#L363) |
| toDicom: defaults to the image meta segments | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:409](/source/tests/image/maskfactory-test-js/#L409) |
| toDicom: throws without segments | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:421](/source/tests/image/maskfactory-test-js/#L421) |
| toDicom: throws without source image | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:430](/source/tests/image/maskfactory-test-js/#L430) |
| toDicom: does not modify the image meta | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:438](/source/tests/image/maskfactory-test-js/#L438) |
| toDicom: slice thickness and lossy image compression | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:451](/source/tests/image/maskfactory-test-js/#L451) |
| getDicomSegDimensionOrganization: valid uid | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:531](/source/tests/image/maskfactory-test-js/#L531) |
| toDicom: dwv dimensions without input indices | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:540](/source/tests/image/maskfactory-test-js/#L540) |
| toDicom: keeps the input segment and position indices | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:557](/source/tests/image/maskfactory-test-js/#L557) |
| toDicom: dwv dimensions for other input indices | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:599](/source/tests/image/maskfactory-test-js/#L599) |
| toDicom: default content label and description | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:625](/source/tests/image/maskfactory-test-js/#L625) |
| toDicom: instance number and position reference indicator | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:643](/source/tests/image/maskfactory-test-js/#L643) |
| toDicom: instance and series identification | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:679](/source/tests/image/maskfactory-test-js/#L679) |
| toDicom: dwv equipment, not the input one | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:722](/source/tests/image/maskfactory-test-js/#L722) |
| toDicom: keeps the input content label and description | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:753](/source/tests/image/maskfactory-test-js/#L753) |
| create: test-seg-00 mf | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| create: test-seg-01 mf | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| toDicom: one position dimension index per position mf | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js:879](/source/tests/image/maskfactory-test-js/#L879) |
| create: test-seg-00 mss | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| create: test-seg-01 mss | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| toDicom: one position dimension index per position mss | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js:879](/source/tests/image/maskfactory-test-js/#L879) |
| create: test-seg-00 mfms | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| create: test-seg-01 mfms | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| toDicom: one position dimension index per position mfms | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js:879](/source/tests/image/maskfactory-test-js/#L879) |
| create: test-seg-00 mfmv | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| create: test-seg-01 mfmv | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:858](/source/tests/image/maskfactory-test-js/#L858) |
| toDicom: one position dimension index per position mfmv | ✅ | URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | [maskFactory.test.js:879](/source/tests/image/maskfactory-test-js/#L879) |

### mergeMaskImages

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| merge: segments from both masks appear in merged metadata | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:989](/source/tests/image/maskfactory-test-js/#L989) |
| merge: pixel data from both masks present in label map | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1001](/source/tests/image/maskfactory-test-js/#L1001) |
| merge: conflicting segment number in mask2 is remapped | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1011](/source/tests/image/maskfactory-test-js/#L1011) |
| merge: segment collection contains both segments | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1031](/source/tests/image/maskfactory-test-js/#L1031) |
| merge round-trip via toDicom: NumberOfFrames matches combined input | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1040](/source/tests/image/maskfactory-test-js/#L1040) |
| merge: brush mask (no #segments) as mask2 pixel data is preserved | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1081](/source/tests/image/maskfactory-test-js/#L1081) |
| merge: brush mask (no #segments) as mask1 pixel data is preserved | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1106](/source/tests/image/maskfactory-test-js/#L1106) |
| merge: mask2 local slice index is remapped to mask1 slice position | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1130](/source/tests/image/maskfactory-test-js/#L1130) |
| merge: wider mask2 geometry is used as merged geometry, mask1 not clipped | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1186](/source/tests/image/maskfactory-test-js/#L1186) |
| merge: result geometry is the same regardless of input order | ✅ | ⚠️ No requirement reference | [maskFactory.test.js:1249](/source/tests/image/maskfactory-test-js/#L1249) |

### MaskImage

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isMask/getHasOverlap defaults differ from a plain Image | ✅ | ⚠️ No requirement reference | [maskImage.test.js:53](/source/tests/image/maskimage-test-js/#L53) |
| constructing without a SegmentCollection creates one aliased to the buffer (brush path) | ✅ | ⚠️ No requirement reference | [maskImage.test.js:67](/source/tests/image/maskimage-test-js/#L67) |
| constructing with a SegmentCollection uses it as-is (loaded-mask path) | ✅ | ⚠️ No requirement reference | [maskImage.test.js:83](/source/tests/image/maskimage-test-js/#L83) |
| segment collection label map follows the buffer after a realloc | ✅ | ⚠️ No requirement reference | [maskImage.test.js:100](/source/tests/image/maskimage-test-js/#L100) |
| setAtOffsets keeps the segment collection in sync (e.g. DeleteSegmentCommand / ChangeSegmentColourCommand) | ✅ | ⚠️ No requirement reference | [maskImage.test.js:135](/source/tests/image/maskimage-test-js/#L135) |
| getOffsets returns offsets matching a value | ✅ | ⚠️ No requirement reference | [maskImage.test.js:165](/source/tests/image/maskimage-test-js/#L165) |
| clone copies the segment collection, not just the buffer | ✅ | ⚠️ No requirement reference | [maskImage.test.js:187](/source/tests/image/maskimage-test-js/#L187) |
| initializeContour/getContour | ✅ | ⚠️ No requirement reference | [maskImage.test.js:224](/source/tests/image/maskimage-test-js/#L224) |
| appendSlice shifts the contour buffer in step with the image buffer | ✅ | ⚠️ No requirement reference | [maskImage.test.js:257](/source/tests/image/maskimage-test-js/#L257) |
| appendSlice + brush-add on the new slice keeps segments on distinct, correctly-indexed slices (export round-trip) | ✅ | ⚠️ No requirement reference | [maskImage.test.js:294](/source/tests/image/maskimage-test-js/#L294) |
| getHistogramBySegment returns one volume histogram for 3D data | ✅ | ⚠️ No requirement reference | [maskImage.test.js:338](/source/tests/image/maskimage-test-js/#L338) |
| getHistogramBySegment resolves segment by trackingUid | ✅ | ⚠️ No requirement reference | [maskImage.test.js:363](/source/tests/image/maskimage-test-js/#L363) |
| getHistogramBySegment returns empty array for unknown segment | ✅ | ⚠️ No requirement reference | [maskImage.test.js:386](/source/tests/image/maskimage-test-js/#L386) |
| getHistogramBySegment returns a histogram per 4D volume using a 3D mask | ✅ | ⚠️ No requirement reference | [maskImage.test.js:412](/source/tests/image/maskimage-test-js/#L412) |
| getHistogramBySegment maps mask slices to image slices by origin | ✅ | ⚠️ No requirement reference | [maskImage.test.js:445](/source/tests/image/maskimage-test-js/#L445) |
| getHistogramBySegment rescales with a constant RSI | ✅ | ⚠️ No requirement reference | [maskImage.test.js:474](/source/tests/image/maskimage-test-js/#L474) |
| getHistogramBySegment rescales each slice with its own RSI | ✅ | ⚠️ No requirement reference | [maskImage.test.js:500](/source/tests/image/maskimage-test-js/#L500) |
| getHistogramBySegment throws when spatial sizes differ | ✅ | ⚠️ No requirement reference | [maskImage.test.js:530](/source/tests/image/maskimage-test-js/#L530) |
| getHistogramBySegment throws when orientations differ | ✅ | ⚠️ No requirement reference | [maskImage.test.js:552](/source/tests/image/maskimage-test-js/#L552) |
| getHistogramBySegment throws when origins differ | ✅ | ⚠️ No requirement reference | [maskImage.test.js:577](/source/tests/image/maskimage-test-js/#L577) |
| getLabels is undefined before labeling | ✅ | ⚠️ No requirement reference | [maskImage.test.js:601](/source/tests/image/maskimage-test-js/#L601) |
| getHistogramBySegment adds a histogram per label after labeling | ✅ | ⚠️ No requirement reference | [maskImage.test.js:609](/source/tests/image/maskimage-test-js/#L609) |
| getHistogramBySegment has no label histograms if labels share slices | ✅ | ⚠️ No requirement reference | [maskImage.test.js:653](/source/tests/image/maskimage-test-js/#L653) |

### MaskImage getSegmentNumbersAtIndex

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| without overlap | ✅ | ⚠️ No requirement reference | [maskImage.test.js:681](/source/tests/image/maskimage-test-js/#L681) |
| with overlap | ✅ | ⚠️ No requirement reference | [maskImage.test.js:693](/source/tests/image/maskimage-test-js/#L693) |

### PlaneHelper identity geo, identity view

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isAquisitionOrientation | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:153](/source/tests/image/planehelper-test-js/#L153) |
| getScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:157](/source/tests/image/planehelper-test-js/#L157) |
| getNativeScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:161](/source/tests/image/planehelper-test-js/#L161) |
| getTargetOrientedVector3D applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:167](/source/tests/image/planehelper-test-js/#L167) |
| getTargetDeOrientedVector3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:174](/source/tests/image/planehelper-test-js/#L174) |
| getTargetDeOrientedPoint3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:181](/source/tests/image/planehelper-test-js/#L181) |
| getImageOrientedVector3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:190](/source/tests/image/planehelper-test-js/#L190) |
| getImageDeOrientedVector3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:197](/source/tests/image/planehelper-test-js/#L197) |
| getImageOrientedPoint3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:204](/source/tests/image/planehelper-test-js/#L204) |
| getImageDeOrientedPoint3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:211](/source/tests/image/planehelper-test-js/#L211) |
| getOffset3DFromPlaneOffset maps {x:2,y:3} via T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:220](/source/tests/image/planehelper-test-js/#L220) |
| getPlaneOffsetFromOffset3D inverts getOffset3DFromPlaneOffset | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:227](/source/tests/image/planehelper-test-js/#L227) |
| offset round-trip: 2D → 3D → 2D | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:237](/source/tests/image/planehelper-test-js/#L237) |
| getPositionFromPlanePoint: plane (0,1) k=0 → world | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:251](/source/tests/image/planehelper-test-js/#L251) |
| getPlanePointFromPosition: world (0,0,1) → plane | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:258](/source/tests/image/planehelper-test-js/#L258) |
| position round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:265](/source/tests/image/planehelper-test-js/#L265) |
| getCosines returns first two columns of T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:279](/source/tests/image/planehelper-test-js/#L279) |
| getLegacyCosines returns first two columns of L | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:286](/source/tests/image/planehelper-test-js/#L286) |
| getTargetOrientedPositiveXYZ applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:293](/source/tests/image/planehelper-test-js/#L293) |

### PlaneHelper identity geo, coronal view

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isAquisitionOrientation | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:153](/source/tests/image/planehelper-test-js/#L153) |
| getScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:157](/source/tests/image/planehelper-test-js/#L157) |
| getNativeScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:161](/source/tests/image/planehelper-test-js/#L161) |
| getTargetOrientedVector3D applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:167](/source/tests/image/planehelper-test-js/#L167) |
| getTargetDeOrientedVector3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:174](/source/tests/image/planehelper-test-js/#L174) |
| getTargetDeOrientedPoint3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:181](/source/tests/image/planehelper-test-js/#L181) |
| getImageOrientedVector3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:190](/source/tests/image/planehelper-test-js/#L190) |
| getImageDeOrientedVector3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:197](/source/tests/image/planehelper-test-js/#L197) |
| getImageOrientedPoint3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:204](/source/tests/image/planehelper-test-js/#L204) |
| getImageDeOrientedPoint3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:211](/source/tests/image/planehelper-test-js/#L211) |
| getOffset3DFromPlaneOffset maps {x:2,y:3} via T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:220](/source/tests/image/planehelper-test-js/#L220) |
| getPlaneOffsetFromOffset3D inverts getOffset3DFromPlaneOffset | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:227](/source/tests/image/planehelper-test-js/#L227) |
| offset round-trip: 2D → 3D → 2D | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:237](/source/tests/image/planehelper-test-js/#L237) |
| getPositionFromPlanePoint: plane (0,1) k=0 → world | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:251](/source/tests/image/planehelper-test-js/#L251) |
| getPlanePointFromPosition: world (0,0,1) → plane | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:258](/source/tests/image/planehelper-test-js/#L258) |
| position round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:265](/source/tests/image/planehelper-test-js/#L265) |
| getCosines returns first two columns of T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:279](/source/tests/image/planehelper-test-js/#L279) |
| getLegacyCosines returns first two columns of L | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:286](/source/tests/image/planehelper-test-js/#L286) |
| getTargetOrientedPositiveXYZ applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:293](/source/tests/image/planehelper-test-js/#L293) |

### PlaneHelper coronal geo, identity view

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| isAquisitionOrientation | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:153](/source/tests/image/planehelper-test-js/#L153) |
| getScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:157](/source/tests/image/planehelper-test-js/#L157) |
| getNativeScrollDimIndex | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:161](/source/tests/image/planehelper-test-js/#L161) |
| getTargetOrientedVector3D applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:167](/source/tests/image/planehelper-test-js/#L167) |
| getTargetDeOrientedVector3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:174](/source/tests/image/planehelper-test-js/#L174) |
| getTargetDeOrientedPoint3D applies T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:181](/source/tests/image/planehelper-test-js/#L181) |
| getImageOrientedVector3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:190](/source/tests/image/planehelper-test-js/#L190) |
| getImageDeOrientedVector3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:197](/source/tests/image/planehelper-test-js/#L197) |
| getImageOrientedPoint3D applies V | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:204](/source/tests/image/planehelper-test-js/#L204) |
| getImageDeOrientedPoint3D applies V⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:211](/source/tests/image/planehelper-test-js/#L211) |
| getOffset3DFromPlaneOffset maps {x:2,y:3} via T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:220](/source/tests/image/planehelper-test-js/#L220) |
| getPlaneOffsetFromOffset3D inverts getOffset3DFromPlaneOffset | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:227](/source/tests/image/planehelper-test-js/#L227) |
| offset round-trip: 2D → 3D → 2D | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:237](/source/tests/image/planehelper-test-js/#L237) |
| getPositionFromPlanePoint: plane (0,1) k=0 → world | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:251](/source/tests/image/planehelper-test-js/#L251) |
| getPlanePointFromPosition: world (0,0,1) → plane | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:258](/source/tests/image/planehelper-test-js/#L258) |
| position round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:265](/source/tests/image/planehelper-test-js/#L265) |
| getCosines returns first two columns of T | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:279](/source/tests/image/planehelper-test-js/#L279) |
| getLegacyCosines returns first two columns of L | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:286](/source/tests/image/planehelper-test-js/#L286) |
| getTargetOrientedPositiveXYZ applies T⁻¹ | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:293](/source/tests/image/planehelper-test-js/#L293) |

### PlaneHelper orientation-independent

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getViewOrientation returns the constructor argument | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:314](/source/tests/image/planehelper-test-js/#L314) |
| getTargetOrientation returns a Matrix33 | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:318](/source/tests/image/planehelper-test-js/#L318) |
| worldToIndex/indexToWorld round-trip | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:322](/source/tests/image/planehelper-test-js/#L322) |
| getOffset3DFromPlaneOffset scales by spacing | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:331](/source/tests/image/planehelper-test-js/#L331) |

### PlaneHelper non-zero origin

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getPositionFromPlanePoint adds origin | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:358](/source/tests/image/planehelper-test-js/#L358) |
| getPlanePointFromPosition subtracts origin | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:366](/source/tests/image/planehelper-test-js/#L366) |
| position round-trip with non-zero origin | ✅ | ⚠️ No requirement reference | [planeHelper.test.js:374](/source/tests/image/planehelper-test-js/#L374) |

### RtStructFactory

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| create: non-overlapping squares, no overlap flag | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:138](/source/tests/image/rtstructfactory-test-js/#L138) |
| create: frame of reference UID | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:157](/source/tests/image/rtstructfactory-test-js/#L157) |
| create: non-overlapping squares pixel values in label map | ✅ | URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | [rtStructFactory.test.js:194](/source/tests/image/rtstructfactory-test-js/#L194) |
| create: non-overlapping squares segment collection | ✅ | URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | [rtStructFactory.test.js:213](/source/tests/image/rtstructfactory-test-js/#L213) |
| toDicom: non-overlapping squares round-trip | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js:242](/source/tests/image/rtstructfactory-test-js/#L242) |
| create: overlapping squares, overlap flag detected | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:289](/source/tests/image/rtstructfactory-test-js/#L289) |
| create: overlapping squares pixel values in label map | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:318](/source/tests/image/rtstructfactory-test-js/#L318) |
| create: overlapping squares segment collection | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:336](/source/tests/image/rtstructfactory-test-js/#L336) |
| toDicom: overlapping squares round-trip | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:371](/source/tests/image/rtstructfactory-test-js/#L371) |
| create: square with hole punches out the hole | ✅ | URS [#DWV-REQ-IO-06-002 (Load DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-06-002-load-dicom-rtstruct) | [rtStructFactory.test.js:418](/source/tests/image/rtstructfactory-test-js/#L418) |
| toDicom: square with hole round-trip preserves the hole | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js:436](/source/tests/image/rtstructfactory-test-js/#L436) |
| toDicom: same contour type for all the contours of an ROI | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:468](/source/tests/image/rtstructfactory-test-js/#L468) |
| toDicom: contours go around the pixels | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:554](/source/tests/image/rtstructfactory-test-js/#L554) |
| toDicom: lossless round-trip | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:577](/source/tests/image/rtstructfactory-test-js/#L577) |
| create: accepts CLOSEDPLANAR_XOR contours and punches out the hole | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:637](/source/tests/image/rtstructfactory-test-js/#L637) |
| create: keyhole-style single contour with bridge produces correct hole | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:650](/source/tests/image/rtstructfactory-test-js/#L650) |
| toDicom: throws without source image | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:686](/source/tests/image/rtstructfactory-test-js/#L686) |
| toDicom: type 2 tags are present | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:695](/source/tests/image/rtstructfactory-test-js/#L695) |
| toDicom: input and source tags are kept | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:734](/source/tests/image/rtstructfactory-test-js/#L734) |
| toDicom: instance and series identification | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:765](/source/tests/image/rtstructfactory-test-js/#L765) |
| toDicom: equipment | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:807](/source/tests/image/rtstructfactory-test-js/#L807) |
| toDicom: source image references | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:826](/source/tests/image/rtstructfactory-test-js/#L826) |
| create: test-rtss-00 mf | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-01 mf | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-00 mf 3D mask | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:948](/source/tests/image/rtstructfactory-test-js/#L948) |
| create: test-rtss-02 mf hole on all slices | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:971](/source/tests/image/rtstructfactory-test-js/#L971) |
| toDicom: contours and source images (and frames) mf | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js:985](/source/tests/image/rtstructfactory-test-js/#L985) |
| create: test-rtss-00 mss | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-01 mss | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-00 mss 3D mask | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:948](/source/tests/image/rtstructfactory-test-js/#L948) |
| create: test-rtss-02 mss hole on all slices | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:971](/source/tests/image/rtstructfactory-test-js/#L971) |
| toDicom: contours and source images (and frames) mss | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js:985](/source/tests/image/rtstructfactory-test-js/#L985) |
| create: test-rtss-00 mfms | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-01 mfms | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-00 mfms 3D mask | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:948](/source/tests/image/rtstructfactory-test-js/#L948) |
| create: test-rtss-02 mfms hole on all slices | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:971](/source/tests/image/rtstructfactory-test-js/#L971) |
| toDicom: contours and source images (and frames) mfms | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js:985](/source/tests/image/rtstructfactory-test-js/#L985) |
| create: test-rtss-00 mfmv | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-01 mfmv | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:926](/source/tests/image/rtstructfactory-test-js/#L926) |
| create: test-rtss-00 mfmv 3D mask | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:948](/source/tests/image/rtstructfactory-test-js/#L948) |
| create: test-rtss-02 mfmv hole on all slices | ✅ | ⚠️ No requirement reference | [rtStructFactory.test.js:971](/source/tests/image/rtstructfactory-test-js/#L971) |
| toDicom: contours and source images (and frames) mfmv | ✅ | URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | [rtStructFactory.test.js:985](/source/tests/image/rtstructfactory-test-js/#L985) |

### SegmentCollection

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getLabelMap returns a zero-filled buffer when no frames are added | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:79](/source/tests/image/segmentcollection-test-js/#L79) |
| getLabelMap writes correct pixels for a single segment | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:95](/source/tests/image/segmentcollection-test-js/#L95) |
| getLabelMap handles multiple segments on different slices | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:108](/source/tests/image/segmentcollection-test-js/#L108) |
| getLabelMap is lazily cached: returns the same object on re-call | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:125](/source/tests/image/segmentcollection-test-js/#L125) |
| getHasOverlap is false when segments share no voxels | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:141](/source/tests/image/segmentcollection-test-js/#L141) |
| getHasOverlap is true when two segments share a voxel | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:151](/source/tests/image/segmentcollection-test-js/#L151) |
| getLabelMap first-wins: lower segment number keeps overlap voxel | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:172](/source/tests/image/segmentcollection-test-js/#L172) |
| getHasOverlap works correctly before getLabelMap is called explicitly | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:188](/source/tests/image/segmentcollection-test-js/#L188) |
| setLabelMap stores the buffer and getHasOverlap stays false | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:206](/source/tests/image/segmentcollection-test-js/#L206) |
| addFrame merges a second frame into the same (segment, slice) | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:224](/source/tests/image/segmentcollection-test-js/#L224) |
| getSegmentBuffers (MaskFactory path) preserves overlap pixels per segment | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:245](/source/tests/image/segmentcollection-test-js/#L245) |
| getSegmentBuffers (brush path) reconstructs from label map | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:276](/source/tests/image/segmentcollection-test-js/#L276) |
| updateAtOffset is a no-op when there is no per-segment data | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:294](/source/tests/image/segmentcollection-test-js/#L294) |
| updateAtOffset reflects a brush edit into an existing segment (loaded-mask path) | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:314](/source/tests/image/segmentcollection-test-js/#L314) |
| updateAtOffset removes a pixel from a segment when erased | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:333](/source/tests/image/segmentcollection-test-js/#L333) |
| updateAtOffset moves a pixel from one existing segment to another | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:350](/source/tests/image/segmentcollection-test-js/#L350) |
| getSegmentBuffers (MaskFactory path) skips slices emptied by edits | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:369](/source/tests/image/segmentcollection-test-js/#L369) |
| getOtherValueAtOffset returns the overlapping segment's value | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:393](/source/tests/image/segmentcollection-test-js/#L393) |
| getOtherValueAtOffset returns 0 for a brush-created mask | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:413](/source/tests/image/segmentcollection-test-js/#L413) |
| shiftSlices moves entries at or after the threshold, leaves earlier ones alone | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:431](/source/tests/image/segmentcollection-test-js/#L431) |
| shiftSlices keeps the content of adjacent slices added in ascending order | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:454](/source/tests/image/segmentcollection-test-js/#L454) |
| shiftSlices is a no-op for a brush-created mask (no #segments) | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:482](/source/tests/image/segmentcollection-test-js/#L482) |
| shiftSlices invalidates the cached union contour | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:494](/source/tests/image/segmentcollection-test-js/#L494) |
| getOrBuildUnionContour returns same object when visibility is unchanged | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:516](/source/tests/image/segmentcollection-test-js/#L516) |
| getOrBuildUnionContour rebuilds when hidden-segment set changes | ✅ | ⚠️ No requirement reference | [segmentCollection.test.js:530](/source/tests/image/segmentcollection-test-js/#L530) |

### io

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DICOM data loader canloadurl | ✅ | URS [#DWV-REQ-IO-02-001 (Load DICOM discrete URL(s))](/tutorials/user-stories#dwv-req-io-02-001-load-dicom-discrete-urls) | [dicomDataLoader.test.js:14](/source/tests/io/dicomdataloader-test-js/#L14) |
| load returns early for empty input | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:138](/source/tests/io/filesloader-test-js/#L138) |
| load throws when no matching loader is found | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:150](/source/tests/io/filesloader-test-js/#L150) |
| load reads files and fires aggregate events | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:160](/source/tests/io/filesloader-test-js/#L160) |
| load picks file reader mode from loader type | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:202](/source/tests/io/filesloader-test-js/#L202) |
| reader error triggers error callback with file source | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:217](/source/tests/io/filesloader-test-js/#L217) |
| load throws for mixed file types | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:243](/source/tests/io/filesloader-test-js/#L243) |
| abort aborts active readers and running loader | ✅ | ⚠️ No requirement reference | [filesLoader.test.js:256](/source/tests/io/filesloader-test-js/#L256) |
| MemoryLoader events single frame | ✅ | URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | [memoryLoader.test.js:154](/source/tests/io/memoryloader-test-js/#L154) |
| MemoryLoader events multi frame | ✅ | URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | [memoryLoader.test.js:223](/source/tests/io/memoryloader-test-js/#L223) |
| MemoryLoader events zip | ✅ | URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | [memoryLoader.test.js:255](/source/tests/io/memoryloader-test-js/#L255) |
| MultipartLoader load - two DICOM parts end-to-end | ✅ | ⚠️ No requirement reference | [multipartLoader.load.test.js:21](/source/tests/io/multipartloader-load-test-js/#L21) |
| MultipartLoader canLoadMediaType | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:40](/source/tests/io/multipartloader-test-js/#L40) |
| MultipartLoader isLoaderName | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:53](/source/tests/io/multipartloader-test-js/#L53) |
| MultipartLoader loadFileAs | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:62](/source/tests/io/multipartloader-test-js/#L62) |
| MultipartLoader loadUrlAs | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:70](/source/tests/io/multipartloader-test-js/#L70) |
| MultipartLoader canLoadFile | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:78](/source/tests/io/multipartloader-test-js/#L78) |
| MultipartLoader canLoadUrl | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:94](/source/tests/io/multipartloader-test-js/#L94) |
| MultipartLoader canLoadMemory | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:152](/source/tests/io/multipartloader-test-js/#L152) |
| MultipartLoader load fires onloadstart and calls parseMultipart | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:168](/source/tests/io/multipartloader-test-js/#L168) |
| MultipartLoader load transforms progress: loaded = 50 + inner / 2, index forwarded | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:191](/source/tests/io/multipartloader-test-js/#L191) |
| MultipartLoader load: onloaditem by reference; onload fires once per URL | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:211](/source/tests/io/multipartloader-test-js/#L211) |
| MultipartLoader load: onloadend resets isLoading then fires | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:226](/source/tests/io/multipartloader-test-js/#L226) |
| MultipartLoader load assigns onerror and onabort by reference | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:238](/source/tests/io/multipartloader-test-js/#L238) |
| MultipartLoader load with 2 URLs: accumulates parts, fires MemoryLoader once | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:250](/source/tests/io/multipartloader-test-js/#L250) |
| MultipartLoader abort resets isLoading and fires onabort and onloadend | ✅ | ⚠️ No requirement reference | [multipartLoader.test.js:286](/source/tests/io/multipartloader-test-js/#L286) |
| RAW image loader canloadurl | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:48](/source/tests/io/rawimageloader-test-js/#L48) |
| RAW image loader canloadfile | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:144](/source/tests/io/rawimageloader-test-js/#L144) |
| RAW image loader canloadmemory | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:157](/source/tests/io/rawimageloader-test-js/#L157) |
| RAW image loader content and state helpers | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:166](/source/tests/io/rawimageloader-test-js/#L166) |
| RAW image loader load file data and fires callbacks | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:177](/source/tests/io/rawimageloader-test-js/#L177) |
| RAW image loader load url data creates object url | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:220](/source/tests/io/rawimageloader-test-js/#L220) |
| RAW image loader forwards view conversion errors | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:237](/source/tests/io/rawimageloader-test-js/#L237) |
| RAW image loader abort fires abort and loadend | ✅ | ⚠️ No requirement reference | [rawImageLoader.test.js:266](/source/tests/io/rawimageloader-test-js/#L266) |
| RAW video loader canloadurl | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:40](/source/tests/io/rawvideoloader-test-js/#L40) |
| RAW video loader canloadfile | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:131](/source/tests/io/rawvideoloader-test-js/#L131) |
| RAW video loader canloadmemory | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:144](/source/tests/io/rawvideoloader-test-js/#L144) |
| RAW video loader content and state helpers | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:153](/source/tests/io/rawvideoloader-test-js/#L153) |
| RAW video loader load url converts ArrayBuffer to data uri | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:164](/source/tests/io/rawvideoloader-test-js/#L164) |
| RAW video loader load file uses source buffer directly | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:177](/source/tests/io/rawvideoloader-test-js/#L177) |
| RAW video loader delegates metadata event to DOM reader | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:190](/source/tests/io/rawvideoloader-test-js/#L190) |
| RAW video loader forwards metadata processing errors | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:213](/source/tests/io/rawvideoloader-test-js/#L213) |
| RAW video loader abort fires abort and loadend | ✅ | ⚠️ No requirement reference | [rawVideoLoader.test.js:243](/source/tests/io/rawvideoloader-test-js/#L243) |
| load throws when no matching loader is found | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:177](/source/tests/io/urlsloader-test-js/#L177) |
| load requests urls and fires aggregate events | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:187](/source/tests/io/urlsloader-test-js/#L187) |
| load applies request options and arraybuffer response type | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:224](/source/tests/io/urlsloader-test-js/#L224) |
| http status error triggers onerror with formatted message | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:249](/source/tests/io/urlsloader-test-js/#L249) |
| load throws for mixed url types | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:276](/source/tests/io/urlsloader-test-js/#L276) |
| abort aborts pending requests and running loader | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:286](/source/tests/io/urlsloader-test-js/#L286) |
| timeout option sets the request timeout | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:309](/source/tests/io/urlsloader-test-js/#L309) |
| timeout retry with a new request loads normally | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:320](/source/tests/io/urlsloader-test-js/#L320) |
| timeout fires once retries are exhausted | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:370](/source/tests/io/urlsloader-test-js/#L370) |
| timeout without retries fires ontimeout | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:398](/source/tests/io/urlsloader-test-js/#L398) |
| abort stops a timeout retry | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:414](/source/tests/io/urlsloader-test-js/#L414) |
| no timeout retry while aborting | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:447](/source/tests/io/urlsloader-test-js/#L447) |
| DICOMDIR request error forwards source and ends load | ✅ | ⚠️ No requirement reference | [urlsLoader.test.js:467](/source/tests/io/urlsloader-test-js/#L467) |
| ZIP loader canloadurl | ✅ | URS [#DWV-REQ-IO-02-003 (Load DICOM ZIP URL)](/tutorials/user-stories#dwv-req-io-02-003-load-dicom-zip-url) | [zipLoader.test.js:14](/source/tests/io/ziploader-test-js/#L14) |

### BidimensionalLine

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| constructor and getters | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:10](/source/tests/math/bidimensionalline-test-js/#L10) |
| getCentroid returns midpoint | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:18](/source/tests/math/bidimensionalline-test-js/#L18) |
| getLength returns correct value | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:27](/source/tests/math/bidimensionalline-test-js/#L27) |
| getSlope returns correct value | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:34](/source/tests/math/bidimensionalline-test-js/#L34) |
| getDeltaX and getDeltaY | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:46](/source/tests/math/bidimensionalline-test-js/#L46) |
| quantify returns correct axes (default spacing, no short axis) | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:54](/source/tests/math/bidimensionalline-test-js/#L54) |
| quantify returns correct axes (with short axis, spacing) | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:71](/source/tests/math/bidimensionalline-test-js/#L71) |
| quantify throws if getLengthUnit missing | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:97](/source/tests/math/bidimensionalline-test-js/#L97) |

### BidimensionalLine contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| main axis only | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:108](/source/tests/math/bidimensionalline-test-js/#L108) |
| main and short axis | ✅ | ⚠️ No requirement reference | [bidimensionalLine.test.js:114](/source/tests/math/bidimensionalline-test-js/#L114) |

### math

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| BucketQueue class | ✅ | ⚠️ No requirement reference | [bucketQueue.test.js:13](/source/tests/math/bucketqueue-test-js/#L13) |
| Circle class | ✅ | URS [#DWV-REQ-UI-07-002 (Draw circle)](/tutorials/user-stories#dwv-req-ui-07-002-draw-circle) | [circle.test.js:15](/source/tests/math/circle-test-js/#L15) |
| Circle quantification | ✅ | URS [#DWV-REQ-UI-07-002 (Draw circle)](/tutorials/user-stories#dwv-req-ui-07-002-draw-circle) | [circle.test.js:44](/source/tests/math/circle-test-js/#L44) |
| Circle detector unit quantification | ✅ | URS [#DWV-REQ-UI-07-009 (Measure units)](/tutorials/user-stories#dwv-req-ui-07-009-measure-units) | [circle.test.js:91](/source/tests/math/circle-test-js/#L91) |
| Ellipse class | ✅ | URS [#DWV-REQ-UI-07-003 (Draw ellipse)](/tutorials/user-stories#dwv-req-ui-07-003-draw-ellipse) | [ellipse.test.js:15](/source/tests/math/ellipse-test-js/#L15) |
| Ellipse quantification | ✅ | URS [#DWV-REQ-UI-07-003 (Draw ellipse)](/tutorials/user-stories#dwv-req-ui-07-003-draw-ellipse) | [ellipse.test.js:51](/source/tests/math/ellipse-test-js/#L51) |
| getEllipseIndices | ✅ | ⚠️ No requirement reference | [ellipse.test.js:98](/source/tests/math/ellipse-test-js/#L98) |
| Histogram add | ✅ | ⚠️ No requirement reference | [histogram.test.js:25](/source/tests/math/histogram-test-js/#L25) |
| Histogram keeps negative values | ✅ | ⚠️ No requirement reference | [histogram.test.js:40](/source/tests/math/histogram-test-js/#L40) |
| Histogram empty | ✅ | ⚠️ No requirement reference | [histogram.test.js:52](/source/tests/math/histogram-test-js/#L52) |
| Histogram getCountInRange | ✅ | ⚠️ No requirement reference | [histogram.test.js:61](/source/tests/math/histogram-test-js/#L61) |
| Histogram getIntervalPercentages | ✅ | ⚠️ No requirement reference | [histogram.test.js:70](/source/tests/math/histogram-test-js/#L70) |
| Histogram getIntervalPercentages returns 0 when empty | ✅ | ⚠️ No requirement reference | [histogram.test.js:79](/source/tests/math/histogram-test-js/#L79) |
| Histogram getIntervalPercentages uses semi-open bounds | ✅ | ⚠️ No requirement reference | [histogram.test.js:85](/source/tests/math/histogram-test-js/#L85) |
| Histogram getIntervalPercentages relative to intervals total | ✅ | ⚠️ No requirement reference | [histogram.test.js:93](/source/tests/math/histogram-test-js/#L93) |
| Histogram getIntervalPercentages with unbounded ends | ✅ | ⚠️ No requirement reference | [histogram.test.js:101](/source/tests/math/histogram-test-js/#L101) |
| Histogram getIntervalPercentages with less than 2 thresholds | ✅ | ⚠️ No requirement reference | [histogram.test.js:111](/source/tests/math/histogram-test-js/#L111) |
| Histogram getStats matches getStats on values | ✅ | ⚠️ No requirement reference | [histogram.test.js:118](/source/tests/math/histogram-test-js/#L118) |
| Histogram getStats interpolates median | ✅ | ⚠️ No requirement reference | [histogram.test.js:140](/source/tests/math/histogram-test-js/#L140) |
| Histogram getStats single value | ✅ | ⚠️ No requirement reference | [histogram.test.js:151](/source/tests/math/histogram-test-js/#L151) |
| Index class | ✅ | ⚠️ No requirement reference | [index.test.js:17](/source/tests/math/index-test-js/#L17) |
| Index getZeroIndex | ✅ | ⚠️ No requirement reference | [index.test.js:136](/source/tests/math/index-test-js/#L136) |
| Line class | ✅ | URS [#DWV-REQ-UI-07-007 (Draw ruler)](/tutorials/user-stories#dwv-req-ui-07-007-draw-ruler) | [line.test.js:22](/source/tests/math/line-test-js/#L22) |
| Angle between lines | ✅ | URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | [line.test.js:104](/source/tests/math/line-test-js/#L104) |
| areOrthogonal | ✅ | ⚠️ No requirement reference | [line.test.js:143](/source/tests/math/line-test-js/#L143) |
| Perpendicular line | ✅ | ⚠️ No requirement reference | [line.test.js:172](/source/tests/math/line-test-js/#L172) |
| Line getPerpendicularLineAtDistance | ✅ | ⚠️ No requirement reference | [line.test.js:216](/source/tests/math/line-test-js/#L216) |
| Line isPointInLineRange | ✅ | ⚠️ No requirement reference | [line.test.js:248](/source/tests/math/line-test-js/#L248) |
| Matrix33 class | ✅ | ⚠️ No requirement reference | [matrix.test.js:20](/source/tests/math/matrix-test-js/#L20) |
| Matrix33 tostring | ✅ | ⚠️ No requirement reference | [matrix.test.js:61](/source/tests/math/matrix-test-js/#L61) |
| Matrix33 multiply vector | ✅ | ⚠️ No requirement reference | [matrix.test.js:76](/source/tests/math/matrix-test-js/#L76) |
| Matrix33 multiply | ✅ | ⚠️ No requirement reference | [matrix.test.js:117](/source/tests/math/matrix-test-js/#L117) |
| Matrix33 inverse | ✅ | ⚠️ No requirement reference | [matrix.test.js:139](/source/tests/math/matrix-test-js/#L139) |
| Matrix33 abs | ✅ | ⚠️ No requirement reference | [matrix.test.js:173](/source/tests/math/matrix-test-js/#L173) |
| Matrix33 asOneAndZeros | ✅ | ⚠️ No requirement reference | [matrix.test.js:182](/source/tests/math/matrix-test-js/#L182) |
| Matrix33 factories | ✅ | ⚠️ No requirement reference | [matrix.test.js:197](/source/tests/math/matrix-test-js/#L197) |
| isSimilar | ✅ | ⚠️ No requirement reference | [number.test.js:24](/source/tests/math/number-test-js/#L24) |
| isAboveEpsilon | ✅ | ⚠️ No requirement reference | [number.test.js:42](/source/tests/math/number-test-js/#L42) |
| precisionRound | ✅ | ⚠️ No requirement reference | [number.test.js:72](/source/tests/math/number-test-js/#L72) |
| toMaxLengthString | ✅ | ⚠️ No requirement reference | [number.test.js:118](/source/tests/math/number-test-js/#L118) |
| orientation matrix factories | ✅ | ⚠️ No requirement reference | [orientation.test.js:29](/source/tests/math/orientation-test-js/#L29) |
| getOrientationFromCosines | ✅ | ⚠️ No requirement reference | [orientation.test.js:54](/source/tests/math/orientation-test-js/#L54) |
| getOrientationStringLPS | ✅ | ⚠️ No requirement reference | [orientation.test.js:80](/source/tests/math/orientation-test-js/#L80) |
| getOrientationName | ✅ | ⚠️ No requirement reference | [orientation.test.js:127](/source/tests/math/orientation-test-js/#L127) |
| getOrientationStringLPS all codes | ✅ | ⚠️ No requirement reference | [orientation.test.js:209](/source/tests/math/orientation-test-js/#L209) |
| getDisplayOrientation | ✅ | ⚠️ No requirement reference | [orientation.test.js:220](/source/tests/math/orientation-test-js/#L220) |
| getViewFlips previous table | ✅ | ⚠️ No requirement reference | [orientation.test.js:240](/source/tests/math/orientation-test-js/#L240) |
| getViewFlips all codes | ✅ | ⚠️ No requirement reference | [orientation.test.js:300](/source/tests/math/orientation-test-js/#L300) |
| Path class | ✅ | URS [#DWV-REQ-UI-07-004 (Draw free hand)](/tutorials/user-stories#dwv-req-ui-07-004-draw-free-hand) | [path.test.js:14](/source/tests/math/path-test-js/#L14) |
| Point2D class | ✅ | ⚠️ No requirement reference | [point.test.js:17](/source/tests/math/point-test-js/#L17) |
| Point3D class | ✅ | ⚠️ No requirement reference | [point.test.js:44](/source/tests/math/point-test-js/#L44) |
| Point class | ✅ | ⚠️ No requirement reference | [point.test.js:139](/source/tests/math/point-test-js/#L139) |
| simplifyPolygon | ✅ | ⚠️ No requirement reference | [polygon.test.js:10](/source/tests/math/polygon-test-js/#L10) |
| Protractor class | ✅ | URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | [protractor.test.js:14](/source/tests/math/protractor-test-js/#L14) |
| Protractor quantification | ✅ | URS [#DWV-REQ-UI-07-005 (Draw protractor)](/tutorials/user-stories#dwv-req-ui-07-005-draw-protractor) | [protractor.test.js:36](/source/tests/math/protractor-test-js/#L36) |
| Rectangle class | ✅ | URS [#DWV-REQ-UI-07-006 (Draw rectangle)](/tutorials/user-stories#dwv-req-ui-07-006-draw-rectangle) | [rectangle.test.js:18](/source/tests/math/rectangle-test-js/#L18) |
| Rectangle quantification | ✅ | URS [#DWV-REQ-UI-07-006 (Draw rectangle)](/tutorials/user-stories#dwv-req-ui-07-006-draw-rectangle) | [rectangle.test.js:62](/source/tests/math/rectangle-test-js/#L62) |
| Rectangle getRectangleIndices | ✅ | ⚠️ No requirement reference | [rectangle.test.js:110](/source/tests/math/rectangle-test-js/#L110) |
| ROI class | ✅ | URS [#DWV-REQ-UI-07-008 (Draw ROI)](/tutorials/user-stories#dwv-req-ui-07-008-draw-roi) | [roi.test.js:14](/source/tests/math/roi-test-js/#L14) |
| getBasicStats | ✅ | ⚠️ No requirement reference | [stats.test.js:17](/source/tests/math/stats-test-js/#L17) |
| getFullStats | ✅ | ⚠️ No requirement reference | [stats.test.js:61](/source/tests/math/stats-test-js/#L61) |
| GUID | ✅ | ⚠️ No requirement reference | [stats.test.js:99](/source/tests/math/stats-test-js/#L99) |
| getSurfaceValue | ✅ | ⚠️ No requirement reference | [units.test.js:17](/source/tests/math/units-test-js/#L17) |
| getLengthValue | ✅ | ⚠️ No requirement reference | [units.test.js:45](/source/tests/math/units-test-js/#L45) |
| Vector3D class | ✅ | ⚠️ No requirement reference | [vector.test.js:13](/source/tests/math/vector-test-js/#L13) |
| Vector3D crossProduct | ✅ | ⚠️ No requirement reference | [vector.test.js:63](/source/tests/math/vector-test-js/#L63) |
| Vector3D dotProduct | ✅ | ⚠️ No requirement reference | [vector.test.js:119](/source/tests/math/vector-test-js/#L119) |

### math circle contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Circle contains | ✅ | ⚠️ No requirement reference | [circle.test.js:124](/source/tests/math/circle-test-js/#L124) |

### math ellipse contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Ellipse contains | ✅ | ⚠️ No requirement reference | [ellipse.test.js:132](/source/tests/math/ellipse-test-js/#L132) |

### math line contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| getDistanceToSegment | ✅ | ⚠️ No requirement reference | [line.test.js:273](/source/tests/math/line-test-js/#L273) |
| Line contains | ✅ | ⚠️ No requirement reference | [line.test.js:286](/source/tests/math/line-test-js/#L286) |

### math point contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Point2D contains | ✅ | ⚠️ No requirement reference | [point.test.js:193](/source/tests/math/point-test-js/#L193) |

### math protractor contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Protractor contains | ✅ | ⚠️ No requirement reference | [protractor.test.js:54](/source/tests/math/protractor-test-js/#L54) |

### math rectangle contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Rectangle contains | ✅ | ⚠️ No requirement reference | [rectangle.test.js:129](/source/tests/math/rectangle-test-js/#L129) |

### math roi contains

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ROI contains | ✅ | ⚠️ No requirement reference | [roi.test.js:49](/source/tests/math/roi-test-js/#L49) |

### ups

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| searchWorkitems a 204 is an empty list, never JSON.parse of an empty body | ✅ | ⚠️ No requirement reference | [ups.test.js:132](/source/tests/pacs/ups-test-js/#L132) |
| searchWorkitems a 200 array maps every row to a typed workitem | ✅ | ⚠️ No requirement reference | [ups.test.js:147](/source/tests/pacs/ups-test-js/#L147) |
| searchWorkitems a single object response is wrapped, not treated as an array | ✅ | ⚠️ No requirement reference | [ups.test.js:166](/source/tests/pacs/ups-test-js/#L166) |
| getWorkitem a 404 throws UpsError | ✅ | ⚠️ No requirement reference | [ups.test.js:186](/source/tests/pacs/ups-test-js/#L186) |
| getWorkitem decodes parameters from the raw dataset | ✅ | ⚠️ No requirement reference | [ups.test.js:203](/source/tests/pacs/ups-test-js/#L203) |
| getWorkitem unwraps an array of one (dcm4chee emits the array form) | ✅ | ⚠️ No requirement reference | [ups.test.js:235](/source/tests/pacs/ups-test-js/#L235) |
| createWorkitem POSTs to /workitems?workitem= with the Type 2 empty sequences | ✅ | ⚠️ No requirement reference | [ups.test.js:256](/source/tests/pacs/ups-test-js/#L256) |
| createWorkitem packs parameters and units for NUMERIC values | ✅ | ⚠️ No requirement reference | [ups.test.js:292](/source/tests/pacs/ups-test-js/#L292) |
| createWorkitem exposes the created UID when the readback fails | ✅ | ⚠️ No requirement reference | [ups.test.js:327](/source/tests/pacs/ups-test-js/#L327) |
| updateWorkitem uses POST and omits Transaction UID while SCHEDULED | ✅ | ⚠️ No requirement reference | [ups.test.js:352](/source/tests/pacs/ups-test-js/#L352) |
| updateWorkitem carries the Transaction UID once IN PROGRESS | ✅ | ⚠️ No requirement reference | [ups.test.js:386](/source/tests/pacs/ups-test-js/#L386) |
| changeState claim installs and retains a Transaction UID | ✅ | ⚠️ No requirement reference | [ups.test.js:427](/source/tests/pacs/ups-test-js/#L427) |
| changeState sends the reason via N-SET, not in the state PUT | ✅ | ⚠️ No requirement reference | [ups.test.js:463](/source/tests/pacs/ups-test-js/#L463) |
| changeState preserves a terminal transition when the readback is gone | ✅ | ⚠️ No requirement reference | [ups.test.js:508](/source/tests/pacs/ups-test-js/#L508) |
| subscribe opens the channel at the response Content-Location | ✅ | ⚠️ No requirement reference | [ups.test.js:533](/source/tests/pacs/ups-test-js/#L533) |
| subscribe opens the standard channel when Content-Location is absent | ✅ | ⚠️ No requirement reference | [ups.test.js:563](/source/tests/pacs/ups-test-js/#L563) |
| subscribe stops polling when the origin reports the workitem gone | ✅ | ⚠️ No requirement reference | [ups.test.js:585](/source/tests/pacs/ups-test-js/#L585) |
| subscribe emits only events for the subscribed workitem and stops on terminal | ✅ | ⚠️ No requirement reference | [ups.test.js:602](/source/tests/pacs/ups-test-js/#L602) |
| subscribe falls back to polling when the channel cannot be opened | ✅ | ⚠️ No requirement reference | [ups.test.js:642](/source/tests/pacs/ups-test-js/#L642) |
| subscribe onWorkitemEvent returns an unsubscribe function | ✅ | ⚠️ No requirement reference | [ups.test.js:689](/source/tests/pacs/ups-test-js/#L689) |
| subscribe shares one channel per AE and routes by workitem UID | ✅ | ⚠️ No requirement reference | [ups.test.js:706](/source/tests/pacs/ups-test-js/#L706) |
| subscribe falls back to polling after an unexpected channel close | ✅ | ⚠️ No requirement reference | [ups.test.js:750](/source/tests/pacs/ups-test-js/#L750) |
| parseWorkitemEvent parses the standard shape | ✅ | ⚠️ No requirement reference | [ups.test.js:789](/source/tests/pacs/ups-test-js/#L789) |
| parseWorkitemEvent accepts the Clarus envelope as a compatibility path | ✅ | ⚠️ No requirement reference | [ups.test.js:798](/source/tests/pacs/ups-test-js/#L798) |
| parseWorkitemEvent returns null for a frame without uid or state | ✅ | ⚠️ No requirement reference | [ups.test.js:805](/source/tests/pacs/ups-test-js/#L805) |
| parameter codec rejects an embedded-space NUMERIC but accepts boundary spaces | ✅ | ⚠️ No requirement reference | [ups.test.js:812](/source/tests/pacs/ups-test-js/#L812) |
| parameter codec uses LongCodeValue for identifiers longer than 16 characters | ✅ | ⚠️ No requirement reference | [ups.test.js:825](/source/tests/pacs/ups-test-js/#L825) |
| parameter codec rejects a code with empty components | ✅ | ⚠️ No requirement reference | [ups.test.js:845](/source/tests/pacs/ups-test-js/#L845) |
| parameter codec encodes PNAME as a person-name object | ✅ | ⚠️ No requirement reference | [ups.test.js:858](/source/tests/pacs/ups-test-js/#L858) |
| parameter codec rejects an empty Code Meaning | ✅ | ⚠️ No requirement reference | [ups.test.js:874](/source/tests/pacs/ups-test-js/#L874) |
| parameter codec round-trips TEXT and CODE parameters through encode/decode | ✅ | ⚠️ No requirement reference | [ups.test.js:886](/source/tests/pacs/ups-test-js/#L886) |
| newWorkitemUid produces a 2.25. UID | ✅ | ⚠️ No requirement reference | [ups.test.js:913](/source/tests/pacs/ups-test-js/#L913) |

### Brush

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| exposes expected tool events, help, and init | ✅ | ⚠️ No requirement reference | [brush.test.js:33](/source/tests/tools/brush-test-js/#L33) |
| keydown forwards to app with Brush context | ✅ | ⚠️ No requirement reference | [brush.test.js:50](/source/tests/tools/brush-test-js/#L50) |
| keydown adjusts brush size and mode via BrushDragBehavior | ✅ | ⚠️ No requirement reference | [brush.test.js:64](/source/tests/tools/brush-test-js/#L64) |
| contextmenu prevents the default browser menu | ✅ | ⚠️ No requirement reference | [brush.test.js:93](/source/tests/tools/brush-test-js/#L93) |
| activate(false) cancels the current brush action | ✅ | ⚠️ No requirement reference | [brush.test.js:106](/source/tests/tools/brush-test-js/#L106) |
| setFeatures forwards to brush drag behavior | ✅ | ⚠️ No requirement reference | [brush.test.js:120](/source/tests/tools/brush-test-js/#L120) |

### tools/draw

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Draw extends LayerGroupPointer and EventTarget | ✅ | ⚠️ No requirement reference | [draw.test.js:76](/source/tests/tools/draw-test-js/#L76) |
| getEventNames, getOptionsType, init | ✅ | ⚠️ No requirement reference | [draw.test.js:82](/source/tests/tools/draw-test-js/#L82) |
| setOptions forwards to drag and tap behaviors | ✅ | ⚠️ No requirement reference | [draw.test.js:93](/source/tests/tools/draw-test-js/#L93) |
| hasShape reflects options on tap behavior | ✅ | ⚠️ No requirement reference | [draw.test.js:105](/source/tests/tools/draw-test-js/#L105) |
| setFeatures forwards mouseOverCursor to shape handler | ✅ | ⚠️ No requirement reference | [draw.test.js:112](/source/tests/tools/draw-test-js/#L112) |
| Escape calls resetPlacement on drag and tap behaviors | ✅ | ⚠️ No requirement reference | [draw.test.js:121](/source/tests/tools/draw-test-js/#L121) |
| cancel calls resetPlacement on drag and tap behaviors | ✅ | ⚠️ No requirement reference | [draw.test.js:130](/source/tests/tools/draw-test-js/#L130) |
| keydown forwards to app when tap inactive | ✅ | ⚠️ No requirement reference | [draw.test.js:139](/source/tests/tools/draw-test-js/#L139) |
| keydown does not forward to app when tap placement is active | ✅ | ⚠️ No requirement reference | [draw.test.js:148](/source/tests/tools/draw-test-js/#L148) |
| activate wires draw layers for shape handler and position listener | ✅ | ⚠️ No requirement reference | [draw.test.js:156](/source/tests/tools/draw-test-js/#L156) |
| activate(false) removes position listener and calls shape mouse out | ✅ | ⚠️ No requirement reference | [draw.test.js:176](/source/tests/tools/draw-test-js/#L176) |
| Delete removes annotation via undo stack | ✅ | URS [#DWV-REQ-UI-08-001 (Draw delete)](/tutorials/user-stories#dwv-req-ui-08-001-draw-delete) | [draw.test.js:196](/source/tests/tools/draw-test-js/#L196) |

### tools/filter

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Filter getOptionsType returns instance | ✅ | ⚠️ No requirement reference | [filter.test.js:159](/source/tests/tools/filter-test-js/#L159) |
| Filter getEventNames lists filterrun and filterundo | ✅ | ⚠️ No requirement reference | [filter.test.js:164](/source/tests/tools/filter-test-js/#L164) |
| Filter setOptions builds filter instances | ✅ | ⚠️ No requirement reference | [filter.test.js:169](/source/tests/tools/filter-test-js/#L169) |
| Filter hasFilter returns entry when defined | ✅ | ⚠️ No requirement reference | [filter.test.js:178](/source/tests/tools/filter-test-js/#L178) |
| Filter setFeatures throws for unknown filter name | ✅ | ⚠️ No requirement reference | [filter.test.js:185](/source/tests/tools/filter-test-js/#L185) |
| Filter keydown forwards to app with Filter context | ✅ | ⚠️ No requirement reference | [filter.test.js:193](/source/tests/tools/filter-test-js/#L193) |
| Filter activate wires filterrun/filterundo to Filter listeners | ✅ | ⚠️ No requirement reference | [filter.test.js:203](/source/tests/tools/filter-test-js/#L203) |
| Filter setFeatures selects filter and optional run dispatches command | ✅ | ⚠️ No requirement reference | [filter.test.js:220](/source/tests/tools/filter-test-js/#L220) |
| Threshold run throws without dataId | ✅ | ⚠️ No requirement reference | [filter.test.js:252](/source/tests/tools/filter-test-js/#L252) |
| Threshold run executes filter command and pushes undo | ✅ | ⚠️ No requirement reference | [filter.test.js:259](/source/tests/tools/filter-test-js/#L259) |
| Sharpen run throws without dataId | ✅ | ⚠️ No requirement reference | [filter.test.js:284](/source/tests/tools/filter-test-js/#L284) |
| Sharpen run executes filter command and pushes undo | ✅ | ⚠️ No requirement reference | [filter.test.js:291](/source/tests/tools/filter-test-js/#L291) |
| Sobel run throws without dataId | ✅ | ⚠️ No requirement reference | [filter.test.js:309](/source/tests/tools/filter-test-js/#L309) |
| Sobel run executes filter command and pushes undo | ✅ | ⚠️ No requirement reference | [filter.test.js:316](/source/tests/tools/filter-test-js/#L316) |

### Floodfill

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| constructs as Floodfill / LayerGroupPointer / EventTarget | ✅ | ⚠️ No requirement reference | [floodfill.test.js:66](/source/tests/tools/floodfill-test-js/#L66) |
| drag + wheel stack handles lifecycle without throwing | ✅ | ⚠️ No requirement reference | [floodfill.test.js:75](/source/tests/tools/floodfill-test-js/#L75) |
| keydown sets tool context and forwards to app | ✅ | ⚠️ No requirement reference | [floodfill.test.js:89](/source/tests/tools/floodfill-test-js/#L89) |

### tools/layerGroupPointer

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| LayerGroupPointer extends EventTarget | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:105](/source/tests/tools/layergrouppointer-test-js/#L105) |
| mousedown starts drag when canStart; mousemove updates drag | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:115](/source/tests/tools/layergrouppointer-test-js/#L115) |
| mouseout ends active drag and calls hoverBehavior.onEnd | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:158](/source/tests/tools/layergrouppointer-test-js/#L158) |
| mouseout calls hoverBehavior.onEnd when drag is inactive | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:192](/source/tests/tools/layergrouppointer-test-js/#L192) |
| mouseout clears pressed-button state so hover moves resume | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:213](/source/tests/tools/layergrouppointer-test-js/#L213) |
| mouseout calls tapBehavior.onEnd when tap is active | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:234](/source/tests/tools/layergrouppointer-test-js/#L234) |
| touchstart, touchmove, touchend drive drag lifecycle | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:259](/source/tests/tools/layergrouppointer-test-js/#L259) |
| touchstart with two touches ends active one-finger drag | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:308](/source/tests/tools/layergrouppointer-test-js/#L308) |
| two-touch events drive TwoTouchBehavior lifecycle | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:350](/source/tests/tools/layergrouppointer-test-js/#L350) |
| cancel ends active TwoTouchBehavior | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:408](/source/tests/tools/layergrouppointer-test-js/#L408) |
| mousedown does not start drag when canStart returns false | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:451](/source/tests/tools/layergrouppointer-test-js/#L451) |
| undefined dragBehavior skips drag; hover and tap still work | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:476](/source/tests/tools/layergrouppointer-test-js/#L476) |
| mousemove calls hoverBehavior.onUpdate when drag is inactive | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:527](/source/tests/tools/layergrouppointer-test-js/#L527) |
| wheel calls onWheel, preventDefault, and onWheelTick on tick | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:546](/source/tests/tools/layergrouppointer-test-js/#L546) |
| wheel without wheelBehavior does not prevent default | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:571](/source/tests/tools/layergrouppointer-test-js/#L571) |
| wheel onWheel each move; onWheelTick when tick threshold met | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:586](/source/tests/tools/layergrouppointer-test-js/#L586) |
| mouseup invokes tap when there was no move | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:609](/source/tests/tools/layergrouppointer-test-js/#L609) |
| mouseup does reset active drag if pointer did not move | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:641](/source/tests/tools/layergrouppointer-test-js/#L641) |
| mouseup does not tap after mousemove past tolerance | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:666](/source/tests/tools/layergrouppointer-test-js/#L666) |
| mouseup still taps after a small mousemove within tolerance | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:694](/source/tests/tools/layergrouppointer-test-js/#L694) |
| mouseup taps on a live tolerance check: a move far from the down point that returns within tolerance still taps | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:722](/source/tests/tools/layergrouppointer-test-js/#L722) |
| mouseup invokes tap when tap is active even after mousemove | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:751](/source/tests/tools/layergrouppointer-test-js/#L751) |
| cancel clears long-touch timer | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:784](/source/tests/tools/layergrouppointer-test-js/#L784) |
| touchstart schedules dblclick after default delay | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:815](/source/tests/tools/layergrouppointer-test-js/#L815) |
| touchmove clears long-touch dblclick timer | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:834](/source/tests/tools/layergrouppointer-test-js/#L834) |
| touchstart prevents default without long-touch delay | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:852](/source/tests/tools/layergrouppointer-test-js/#L852) |
| touchstart prevents default with two touches | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:866](/source/tests/tools/layergrouppointer-test-js/#L866) |
| preventDefault is only called on non passive interaction events | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:878](/source/tests/tools/layergrouppointer-test-js/#L878) |
| touchcancel clears long-touch timer and resets drag | ✅ | ⚠️ No requirement reference | [layerGroupPointer.test.js:910](/source/tests/tools/layergrouppointer-test-js/#L910) |

### Livewire

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| constructs as Livewire / LayerGroupPointer / EventTarget | ✅ | ⚠️ No requirement reference | [livewire.test.js:62](/source/tests/tools/livewire-test-js/#L62) |
| tap + wheel stack handles lifecycle without throwing | ✅ | ⚠️ No requirement reference | [livewire.test.js:71](/source/tests/tools/livewire-test-js/#L71) |
| keydown sets tool context and forwards to app | ✅ | ⚠️ No requirement reference | [livewire.test.js:85](/source/tests/tools/livewire-test-js/#L85) |

### Opacity

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [opacity.test.js:32](/source/tests/tools/opacity-test-js/#L32) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [opacity.test.js:42](/source/tests/tools/opacity-test-js/#L42) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [opacity.test.js:59](/source/tests/tools/opacity-test-js/#L59) |

### Scroll

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [scroll.test.js:33](/source/tests/tools/scroll-test-js/#L33) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [scroll.test.js:43](/source/tests/tools/scroll-test-js/#L43) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [scroll.test.js:60](/source/tests/tools/scroll-test-js/#L60) |
| forwards the tap behavior events | ✅ | ⚠️ No requirement reference | [scroll.test.js:77](/source/tests/tools/scroll-test-js/#L77) |

### WindowLevel

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:41](/source/tests/tools/windowlevel-test-js/#L41) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:52](/source/tests/tools/windowlevel-test-js/#L52) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:70](/source/tests/tools/windowlevel-test-js/#L70) |
| should handle activeViewLayerOnly feature | ✅ | ⚠️ No requirement reference | [windowLevel.test.js:88](/source/tests/tools/windowlevel-test-js/#L88) |

### ZoomAndPan

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| should instantiate with app and be a LayerGroupPointer | ✅ | ⚠️ No requirement reference | [zoomPan.test.js:33](/source/tests/tools/zoompan-test-js/#L33) |
| behavior combination should handle lifecycle methods | ✅ | ⚠️ No requirement reference | [zoomPan.test.js:43](/source/tests/tools/zoompan-test-js/#L43) |
| should handle keydown events with behavior context | ✅ | ⚠️ No requirement reference | [zoomPan.test.js:60](/source/tests/tools/zoompan-test-js/#L60) |
| should call cancel when deactivated | ✅ | ⚠️ No requirement reference | [zoomPan.test.js:77](/source/tests/tools/zoompan-test-js/#L77) |
| forwards the tap behavior events | ✅ | ⚠️ No requirement reference | [zoomPan.test.js:92](/source/tests/tools/zoompan-test-js/#L92) |

### decoders

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RleDecoder runs literal run | ✅ | ⚠️ No requirement reference | [rle.test.js:75](/source/tests/decoders/dwv/rle-test-js/#L75) |
| RleDecoder runs replicate run | ✅ | ⚠️ No requirement reference | [rle.test.js:82](/source/tests/decoders/dwv/rle-test-js/#L82) |
| RleDecoder runs mixed runs | ✅ | ⚠️ No requirement reference | [rle.test.js:89](/source/tests/decoders/dwv/rle-test-js/#L89) |
| RleDecoder runs -128 is a no-op | ✅ | ⚠️ No requirement reference | [rle.test.js:95](/source/tests/decoders/dwv/rle-test-js/#L95) |
| RleDecoder runs odd segment padded with zero | ✅ | ⚠️ No requirement reference | [rle.test.js:101](/source/tests/decoders/dwv/rle-test-js/#L101) |
| RleDecoder runs fragment not at the start of its buffer | ✅ | ⚠️ No requirement reference | [rle.test.js:108](/source/tests/decoders/dwv/rle-test-js/#L108) |
| RleDecoder 8 bits unsigned | ✅ | ⚠️ No requirement reference | [rle.test.js:122](/source/tests/decoders/dwv/rle-test-js/#L122) |
| RleDecoder 8 bits signed | ✅ | ⚠️ No requirement reference | [rle.test.js:129](/source/tests/decoders/dwv/rle-test-js/#L129) |
| RleDecoder 16 bits unsigned | ✅ | ⚠️ No requirement reference | [rle.test.js:148](/source/tests/decoders/dwv/rle-test-js/#L148) |
| RleDecoder 16 bits signed | ✅ | ⚠️ No requirement reference | [rle.test.js:159](/source/tests/decoders/dwv/rle-test-js/#L159) |
| RleDecoder RGB planar configuration 0: interleaved | ✅ | ⚠️ No requirement reference | [rle.test.js:187](/source/tests/decoders/dwv/rle-test-js/#L187) |
| RleDecoder RGB planar configuration 1: by plane | ✅ | ⚠️ No requirement reference | [rle.test.js:194](/source/tests/decoders/dwv/rle-test-js/#L194) |

### BrushDragBehavior

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| canStart is false when active layer is not a ViewLayer | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:124](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L124) |
| canStart is false when selected segment is undefined | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:131](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L131) |
| canStart is false when series is blacklisted | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:142](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L142) |
| canStart is true with ViewLayer, segment, not blacklisted | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:150](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L150) |
| setFeatures forwards blacklist used by canStart | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:157](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L157) |
| onStart with right button fires erasingactivated | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:168](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L168) |
| onEnd after right-button stroke fires erasingdeactivated | ✅ | ⚠️ No requirement reference | [brushDragBehavior.test.js:184](/source/tests/tools/behaviors/brushdragbehavior-test-js/#L184) |

### BrushMaskPaint

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| defaults: brush size 10, mode del, no segment | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:29](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L29) |
| setFeatures clamps brush size to range | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:35](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L35) |
| brushSizeAdd dispatches brushsizechange when size changes | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:45](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L45) |
| brushSizeAdd does not dispatch when clamped unchanged | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:54](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L54) |
| setBrushMode delegates to setFeatures | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:63](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L63) |
| setFeatures updates selected segment number | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:68](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L68) |

### getBrushMaskMeta

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| copies the patient and study tags from the source | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:108](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L108) |
| has its own series and references the source | ✅ | ⚠️ No requirement reference | [brushMaskPaint.test.js:125](/source/tests/tools/behaviors/brushmaskpaint-test-js/#L125) |

### brushPaintMessages

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| formatString replaces {0} with first value | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js:14](/source/tests/tools/behaviors/brushpaintmessages-test-js/#L14) |
| formatString replaces multiple placeholders in order | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js:21](/source/tests/tools/behaviors/brushpaintmessages-test-js/#L21) |
| formatString uses empty string for missing values | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js:28](/source/tests/tools/behaviors/brushpaintmessages-test-js/#L28) |
| ERROR_MESSAGES.brush contains expected stable keys used by brush tooling | ✅ | ⚠️ No requirement reference | [brushPaintMessages.test.js:34](/source/tests/tools/behaviors/brushpaintmessages-test-js/#L34) |

### tools/behaviors

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DoubleClickBehavior onDoubleClick is a no-op by default | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:31](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L31) |
| WindowLevelDoubleClickBehavior initializes with dataController and default activeViewLayerOnly=true | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:49](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L49) |
| WindowLevelDoubleClickBehavior setActiveViewLayerOnly changes configuration | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:54](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L54) |
| WindowLevelDoubleClickBehavior onDoubleClick sets window center from clicked pixel | ✅ | URS [#DWV-REQ-UI-05-001 (Window/Level tool)](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool) | [doubleClickBehavior.test.js:60](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L60) |
| WindowLevelDoubleClickBehavior onDoubleClick does nothing when no view layer | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:78](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L78) |
| WindowLevelDoubleClickBehavior onDoubleClick does nothing when layer is not monochrome | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:89](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L89) |
| WindowLevelDoubleClickBehavior onDoubleClick creates WindowLevel from pixel intensity | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:102](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L102) |
| PlayDoubleClickBehavior onDoubleClick calls play() on the view controller | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:133](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L133) |
| PlayDoubleClickBehavior onDoubleClick does nothing when no view layer | ✅ | ⚠️ No requirement reference | [doubleClickBehavior.test.js:144](/source/tests/tools/behaviors/doubleclickbehavior-test-js/#L144) |
| DragStep stores points and computes delta Scalar2D | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:27](/source/tests/tools/behaviors/dragbehavior-test-js/#L27) |
| DragStep computes negative deltas | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:40](/source/tests/tools/behaviors/dragbehavior-test-js/#L40) |
| DragStep passesThresholdX returns true when no threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:49](/source/tests/tools/behaviors/dragbehavior-test-js/#L49) |
| DragStep passesThresholdX returns true when abs(dx) >= threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:58](/source/tests/tools/behaviors/dragbehavior-test-js/#L58) |
| DragStep passesThresholdX returns false when abs(dx) < threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:67](/source/tests/tools/behaviors/dragbehavior-test-js/#L67) |
| DragStep passesThresholdY returns true when no threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:76](/source/tests/tools/behaviors/dragbehavior-test-js/#L76) |
| DragStep passesThresholdY returns true when abs(dy) >= threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:85](/source/tests/tools/behaviors/dragbehavior-test-js/#L85) |
| DragStep passesThreshold returns true when either X or Y passes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:94](/source/tests/tools/behaviors/dragbehavior-test-js/#L94) |
| DragStep passesThreshold returns false when neither X nor Y passes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:103](/source/tests/tools/behaviors/dragbehavior-test-js/#L103) |
| DragStep handles negative thresholds as no threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:112](/source/tests/tools/behaviors/dragbehavior-test-js/#L112) |
| DragStep omitted threshold options default both axes to zero | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:121](/source/tests/tools/behaviors/dragbehavior-test-js/#L121) |
| DragStep partial threshold treats missing axis as zero (no minimum) | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:129](/source/tests/tools/behaviors/dragbehavior-test-js/#L129) |
| DragBehavior DragBehavior extends EventTarget | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:157](/source/tests/tools/behaviors/dragbehavior-test-js/#L157) |
| DragBehavior is not active initially | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:163](/source/tests/tools/behaviors/dragbehavior-test-js/#L163) |
| DragBehavior canStart returns true by default | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:167](/source/tests/tools/behaviors/dragbehavior-test-js/#L167) |
| DragBehavior onStart makes behavior active | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:173](/source/tests/tools/behaviors/dragbehavior-test-js/#L173) |
| DragBehavior onStart accepts optional layerGroup and pointerStart context | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:180](/source/tests/tools/behaviors/dragbehavior-test-js/#L180) |
| DragBehavior onUpdate before onStart throws (no anchor point) | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:191](/source/tests/tools/behaviors/dragbehavior-test-js/#L191) |
| DragBehavior prevPoint getter matches onStart and null after onEnd | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:197](/source/tests/tools/behaviors/dragbehavior-test-js/#L197) |
| DragBehavior during onDrag prevPoint is current move endpoint | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:205](/source/tests/tools/behaviors/dragbehavior-test-js/#L205) |
| DragBehavior onEnd makes behavior inactive | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:217](/source/tests/tools/behaviors/dragbehavior-test-js/#L217) |
| DragBehavior reset clears drag state like onEnd | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:223](/source/tests/tools/behaviors/dragbehavior-test-js/#L223) |
| DragBehavior onUpdate passes layerGroup through to onDrag | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:231](/source/tests/tools/behaviors/dragbehavior-test-js/#L231) |
| DragBehavior onUpdate calls onDrag when threshold passes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:243](/source/tests/tools/behaviors/dragbehavior-test-js/#L243) |
| DragBehavior onUpdate does not call onDrag when threshold fails | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:254](/source/tests/tools/behaviors/dragbehavior-test-js/#L254) |
| DragBehavior onUpdate advances prevPoint before onDrag for next step | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:266](/source/tests/tools/behaviors/dragbehavior-test-js/#L266) |
| DragBehavior setDragThreshold changes drag sensitivity | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:286](/source/tests/tools/behaviors/dragbehavior-test-js/#L286) |
| DragBehavior constructor defaults threshold to zero on both axes | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:299](/source/tests/tools/behaviors/dragbehavior-test-js/#L299) |
| WindowLevelDragBehavior initializes with default activeViewLayerOnly=true | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:321](/source/tests/tools/behaviors/dragbehavior-test-js/#L321) |
| WindowLevelDragBehavior setActiveViewLayerOnly changes the configuration | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:327](/source/tests/tools/behaviors/dragbehavior-test-js/#L327) |
| WindowLevelDragBehavior canStart returns false when no monochrome layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:333](/source/tests/tools/behaviors/dragbehavior-test-js/#L333) |
| WindowLevelDragBehavior canStart returns true when monochrome layer available | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:343](/source/tests/tools/behaviors/dragbehavior-test-js/#L343) |
| WindowLevelDragBehavior activeViewLayerOnly false: first monochrome active layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:352](/source/tests/tools/behaviors/dragbehavior-test-js/#L352) |
| WindowLevelDragBehavior onDrag updates window level with dy delta | ✅ | URS [#DWV-REQ-UI-05-001 (Window/Level tool)](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool) | [dragBehavior.test.js:368](/source/tests/tools/behaviors/dragbehavior-test-js/#L368) |
| ScrollDragBehavior initializes with 15px threshold | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:404](/source/tests/tools/behaviors/dragbehavior-test-js/#L404) |
| ScrollDragBehavior canStart returns false when no view layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:409](/source/tests/tools/behaviors/dragbehavior-test-js/#L409) |
| ScrollDragBehavior canStart returns true when view layer exists | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:422](/source/tests/tools/behaviors/dragbehavior-test-js/#L422) |
| ScrollDragBehavior canStart true when draw layer references view layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:431](/source/tests/tools/behaviors/dragbehavior-test-js/#L431) |
| ScrollDragBehavior onDrag decrements scroll when dy > 0 and canScroll | ✅ | URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | [dragBehavior.test.js:445](/source/tests/tools/behaviors/dragbehavior-test-js/#L445) |
| ScrollDragBehavior onDrag increments scroll when dy < 0 and canScroll | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:464](/source/tests/tools/behaviors/dragbehavior-test-js/#L464) |
| ScrollDragBehavior onDrag increments dimension 3 when dx > 0 and moreThanOne(3) | ✅ | URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | [dragBehavior.test.js:480](/source/tests/tools/behaviors/dragbehavior-test-js/#L480) |
| OpacityDragBehavior canStart returns false when no active layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:508](/source/tests/tools/behaviors/dragbehavior-test-js/#L508) |
| OpacityDragBehavior canStart returns true when active layer exists | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:516](/source/tests/tools/behaviors/dragbehavior-test-js/#L516) |
| OpacityDragBehavior onDrag updates opacity when thresholdX passes | ✅ | URS [#DWV-REQ-UI-05-005 (Opacity tool)](/tutorials/user-stories#dwv-req-ui-05-005-opacity-tool) | [dragBehavior.test.js:525](/source/tests/tools/behaviors/dragbehavior-test-js/#L525) |
| OpacityDragBehavior onDrag does not update opacity when thresholdX fails | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:545](/source/tests/tools/behaviors/dragbehavior-test-js/#L545) |
| PanDragBehavior onDrag translates using display deltas in plane space | ✅ | URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | [dragBehavior.test.js:568](/source/tests/tools/behaviors/dragbehavior-test-js/#L568) |
| PanDragBehavior onDrag does nothing when no view layer and no draw reference | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:594](/source/tests/tools/behaviors/dragbehavior-test-js/#L594) |
| PanDragBehavior onDrag uses view layer resolved from active draw layer | ✅ | ⚠️ No requirement reference | [dragBehavior.test.js:614](/source/tests/tools/behaviors/dragbehavior-test-js/#L614) |
| HoverBehavior onUpdate is a no-op by default | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:24](/source/tests/tools/behaviors/hoverbehavior-test-js/#L24) |
| HoverBehavior onEnd is a no-op by default | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:32](/source/tests/tools/behaviors/hoverbehavior-test-js/#L32) |
| TooltipHoverBehavior initializes with tooltipEnabled=false by default | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:46](/source/tests/tools/behaviors/hoverbehavior-test-js/#L46) |
| TooltipHoverBehavior setTooltipEnabled changes configuration | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:50](/source/tests/tools/behaviors/hoverbehavior-test-js/#L50) |
| TooltipHoverBehavior onUpdate shows tooltip when enabled | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:56](/source/tests/tools/behaviors/hoverbehavior-test-js/#L56) |
| TooltipHoverBehavior onUpdate does not show tooltip when disabled | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:66](/source/tests/tools/behaviors/hoverbehavior-test-js/#L66) |
| TooltipHoverBehavior onEnd removes tooltip | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:76](/source/tests/tools/behaviors/hoverbehavior-test-js/#L76) |
| TooltipHoverBehavior onEnd does nothing before any hover | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:87](/source/tests/tools/behaviors/hoverbehavior-test-js/#L87) |
| TooltipHoverBehavior onUpdate with enabled=true tracks current layer group | ✅ | ⚠️ No requirement reference | [hoverBehavior.test.js:94](/source/tests/tools/behaviors/hoverbehavior-test-js/#L94) |
| TapBehavior TapBehavior extends EventTarget | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:27](/source/tests/tools/behaviors/tapbehavior-test-js/#L27) |
| TapBehavior default onTap does not set active | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:33](/source/tests/tools/behaviors/tapbehavior-test-js/#L33) |
| TapBehavior reset clears an in-progress multi-tap session | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:40](/source/tests/tools/behaviors/tapbehavior-test-js/#L40) |
| TapBehavior sticky onTap does set active | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:51](/source/tests/tools/behaviors/tapbehavior-test-js/#L51) |
| PositionSetTapBehavior onTap sets current position from tap point | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:74](/source/tests/tools/behaviors/tapbehavior-test-js/#L74) |
| PositionSetTapBehavior onTap does nothing when no view layer | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:86](/source/tests/tools/behaviors/tapbehavior-test-js/#L86) |
| PositionSetTapBehavior onTap converts display coords to plane coords | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:101](/source/tests/tools/behaviors/tapbehavior-test-js/#L101) |
| PositionSetTapBehavior onTap on an annotation fires tap with the annotation | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:158](/source/tests/tools/behaviors/tapbehavior-test-js/#L158) |
| PositionSetTapBehavior onTap on a segment fires tap with the segments | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:179](/source/tests/tools/behaviors/tapbehavior-test-js/#L179) |
| PositionSetTapBehavior onTap on empty space fires tap with empty hits | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:195](/source/tests/tools/behaviors/tapbehavior-test-js/#L195) |
| PositionSetTapBehavior onTap fires no tap when no view layer | ✅ | ⚠️ No requirement reference | [tapBehavior.test.js:215](/source/tests/tools/behaviors/tapbehavior-test-js/#L215) |
| TwoTouchBehavior isActive returns false by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:24](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L24) |
| TwoTouchBehavior onStart is a no-op by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:28](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L28) |
| TwoTouchBehavior onUpdate returns false by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:35](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L35) |
| TwoTouchBehavior onEnd is a no-op by default | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:42](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L42) |
| ZoomScrollTwoTouchBehavior isActive returns false initially | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:56](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L56) |
| ZoomScrollTwoTouchBehavior isActive returns true after onStart | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:60](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L60) |
| ZoomScrollTwoTouchBehavior onStart stores the initial touch line | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:66](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L66) |
| ZoomScrollTwoTouchBehavior onUpdate returns true when points move (zoom) | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:75](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L75) |
| ZoomScrollTwoTouchBehavior onUpdate returns false when not active | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:85](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L85) |
| ZoomScrollTwoTouchBehavior onUpdate zooms when line length ratio != 1 | ✅ | URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | [twoTouchBehavior.test.js:93](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L93) |
| ZoomScrollTwoTouchBehavior onUpdate scrolls when points move vertically with ratio=1 | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:110](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L110) |
| ZoomScrollTwoTouchBehavior onEnd clears the active state | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:128](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L128) |
| ZoomScrollTwoTouchBehavior can be restarted after onEnd | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:137](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L137) |
| ZoomScrollTwoTouchBehavior handles zoom in correctly | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:151](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L151) |
| ZoomScrollTwoTouchBehavior handles zoom out correctly | ✅ | ⚠️ No requirement reference | [twoTouchBehavior.test.js:166](/source/tests/tools/behaviors/twotouchbehavior-test-js/#L166) |
| WheelBehavior onWheel is a no-op by default | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js:26](/source/tests/tools/behaviors/wheelbehavior-test-js/#L26) |
| WheelBehavior onWheelTick is a no-op by default | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js:34](/source/tests/tools/behaviors/wheelbehavior-test-js/#L34) |
| ScrollWheelBehavior onWheelTick increments scroll when up=true and canScroll | ✅ | URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | [wheelBehavior.test.js:49](/source/tests/tools/behaviors/wheelbehavior-test-js/#L49) |
| ScrollWheelBehavior onWheelTick decrements scroll when up=false and canScroll | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js:63](/source/tests/tools/behaviors/wheelbehavior-test-js/#L63) |
| ScrollWheelBehavior onWheelTick increments dimension 3 when up=true and moreThanOne(3) | ✅ | URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | [wheelBehavior.test.js:73](/source/tests/tools/behaviors/wheelbehavior-test-js/#L73) |
| ScrollWheelBehavior onWheelTick decrements dimension 3 when up=false and moreThanOne(3) | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js:90](/source/tests/tools/behaviors/wheelbehavior-test-js/#L90) |
| ZoomWheelBehavior onWheel zooms when layerGroup is defined | ✅ | URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | [wheelBehavior.test.js:113](/source/tests/tools/behaviors/wheelbehavior-test-js/#L113) |
| ZoomWheelBehavior onWheel does nothing when layerGroup is undefined | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js:128](/source/tests/tools/behaviors/wheelbehavior-test-js/#L128) |
| ZoomWheelBehavior onWheel computes correct zoom step | ✅ | ⚠️ No requirement reference | [wheelBehavior.test.js:135](/source/tests/tools/behaviors/wheelbehavior-test-js/#L135) |
| WheelTick initializes with sum=0 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:18](/source/tests/tools/behaviors/wheeltick-test-js/#L18) |
| WheelTick isTick returns false initially | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:22](/source/tests/tools/behaviors/wheeltick-test-js/#L22) |
| WheelTick getSum returns accumulated spin | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:26](/source/tests/tools/behaviors/wheeltick-test-js/#L26) |
| WheelTick add accumulates spin from wheel events | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:32](/source/tests/tools/behaviors/wheeltick-test-js/#L32) |
| WheelTick add handles negative deltaY | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:41](/source/tests/tools/behaviors/wheeltick-test-js/#L41) |
| WheelTick isTick returns true when abs(sum) >= 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:48](/source/tests/tools/behaviors/wheeltick-test-js/#L48) |
| WheelTick isTick returns false when abs(sum) < 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:54](/source/tests/tools/behaviors/wheeltick-test-js/#L54) |
| WheelTick clear resets accumulation | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:61](/source/tests/tools/behaviors/wheeltick-test-js/#L61) |
| WheelTick isTick returns true for negative threshold | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:71](/source/tests/tools/behaviors/wheeltick-test-js/#L71) |
| WheelTick multiple events can reach tick threshold | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:77](/source/tests/tools/behaviors/wheeltick-test-js/#L77) |
| WheelTick can accumulate multiple ticks | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:93](/source/tests/tools/behaviors/wheeltick-test-js/#L93) |
| WheelTick clear works after multiple events | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:103](/source/tests/tools/behaviors/wheeltick-test-js/#L103) |
| WheelTick handles trackpad small delta values | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:114](/source/tests/tools/behaviors/wheeltick-test-js/#L114) |
| WheelTick handles mouse wheel large delta values | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:122](/source/tests/tools/behaviors/wheeltick-test-js/#L122) |
| WheelTick wheelDeltaY undefined falls back to deltaY normalization | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:129](/source/tests/tools/behaviors/wheeltick-test-js/#L129) |
| WheelTick normalizes positive wheelDeltaY to 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:140](/source/tests/tools/behaviors/wheeltick-test-js/#L140) |
| WheelTick normalizes negative wheelDeltaY to -1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:150](/source/tests/tools/behaviors/wheeltick-test-js/#L150) |
| WheelTick handles wheelDeltaY below threshold as trackpad | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:160](/source/tests/tools/behaviors/wheeltick-test-js/#L160) |
| WheelTick isTick boundary at exactly 1 | ✅ | ⚠️ No requirement reference | [wheelTick.test.js:171](/source/tests/tools/behaviors/wheeltick-test-js/#L171) |

### tools/behaviors/drawDragBehavior

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawDragBehavior extends DragBehavior / EventTarget | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:80](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L80) |
| canStart is false until a two-point shape is configured | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:85](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L85) |
| setOptions / setFeatures forward to preview | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:94](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L94) |
| onStart dispatches warn when placement cannot begin | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:100](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L100) |
| onStart calls shapeHandler and activates drag when placement begins | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:138](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L138) |
| resetPlacement clears drag active state | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:150](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L150) |
| onDrag skips preview when plane point is invalid | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:161](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L161) |
| drag session creates a valid rectangle after start, move, end | ✅ | ⚠️ No requirement reference | [drawDragBehavior.test.js:177](/source/tests/tools/behaviors/drawdragbehavior-test-js/#L177) |

### tools/behaviors/drawPreview

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| hasShape is false before setOptions | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:57](/source/tests/tools/behaviors/drawpreview-test-js/#L57) |
| setOptions and setFeatures register shape and getNPoints | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:61](/source/tests/tools/behaviors/drawpreview-test-js/#L61) |
| setFeatures throws for unknown shape name | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:68](/source/tests/tools/behaviors/drawpreview-test-js/#L68) |
| tryBeginPlacement returns false when shape is not configured | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:75](/source/tests/tools/behaviors/drawpreview-test-js/#L75) |
| tryBeginPlacement returns true when draw layer exists and shape is set | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:87](/source/tests/tools/behaviors/drawpreview-test-js/#L87) |
| getCannotCreateReason mentions base data when base image is resampled | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:98](/source/tests/tools/behaviors/drawpreview-test-js/#L98) |
| getCannotCreateReason mentions reference when ref validator fails | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:127](/source/tests/tools/behaviors/drawpreview-test-js/#L127) |
| resetPlacement does not throw when no preview exists | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:142](/source/tests/tools/behaviors/drawpreview-test-js/#L142) |
| RectangleFactory registers via setOptions | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:147](/source/tests/tools/behaviors/drawpreview-test-js/#L147) |
| onFinalPoints creates a valid rectangle annotation end-to-end | ✅ | ⚠️ No requirement reference | [drawPreview.test.js:152](/source/tests/tools/behaviors/drawpreview-test-js/#L152) |

### tools/behaviors/drawTapBehavior

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| DrawTapBehavior extends TapBehavior / EventTarget | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:90](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L90) |
| hasShape reflects DrawPreview options | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:95](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L95) |
| onTap dispatches warn when draw layer cannot be created | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:101](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L101) |
| onTap begins placement and disableAndResetEditor when allowed | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:138](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L138) |
| resetPlacement clears tap session | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:149](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L149) |
| onUpdate skips preview when plane point is invalid | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:161](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L161) |
| second tap at same coordinates does not duplicate point | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:176](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L176) |
| two taps create a valid rectangle annotation end-to-end | ✅ | ⚠️ No requirement reference | [drawTapBehavior.test.js:188](/source/tests/tools/behaviors/drawtapbehavior-test-js/#L188) |

### tools/shapes/arrow

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ArrowFactory.supports matches ArrowAnnotator.supports | ✅ | ⚠️ No requirement reference | [arrow.test.js:37](/source/tests/tools/shapes/arrow-test-js/#L37) |
| metadata | ✅ | ⚠️ No requirement reference | [arrow.test.js:49](/source/tests/tools/shapes/arrow-test-js/#L49) |
| setAnnotationMathShape sets tip and tail like annotator | ✅ | URS [#DWV-REQ-UI-07-001 (Draw arrow)](/tutorials/user-stories#dwv-req-ui-07-001-draw-arrow) | [arrow.test.js:57](/source/tests/tools/shapes/arrow-test-js/#L57) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [arrow.test.js:71](/source/tests/tools/shapes/arrow-test-js/#L71) |

### tools

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| BidimensionalFactory Tier 1 - annotation logic supports returns true only for BidimensionalLine | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:52](/source/tests/tools/shapes/bidimensional-test-js/#L52) |
| BidimensionalFactory Tier 1 - annotation logic getName, getGroupName, getNPoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:62](/source/tests/tools/shapes/bidimensional-test-js/#L62) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape stores a BidimensionalLine | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:68](/source/tests/tools/shapes/bidimensional-test-js/#L68) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape initialises short axis to half length | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:78](/source/tests/tools/shapes/bidimensional-test-js/#L78) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape sets shortAxisT = 0.5 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:91](/source/tests/tools/shapes/bidimensional-test-js/#L91) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape sets shortAxisCenter to midpoint | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:99](/source/tests/tools/shapes/bidimensional-test-js/#L99) |
| BidimensionalFactory Tier 1 - annotation logic setAnnotationMathShape calls setTextExpr and updateQuantification | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:110](/source/tests/tools/shapes/bidimensional-test-js/#L110) |
| BidimensionalFactory Tier 1 - annotation logic getPointAlongLine: t=0 returns begin, t=1 returns end | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:120](/source/tests/tools/shapes/bidimensional-test-js/#L120) |
| BidimensionalFactory Tier 1 - annotation logic getPointAlongLine: t=0.5 returns midpoint | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:132](/source/tests/tools/shapes/bidimensional-test-js/#L132) |
| BidimensionalFactory Tier 1 - annotation logic getShortAxisEndpoints: symmetric perpendicular endpoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:141](/source/tests/tools/shapes/bidimensional-test-js/#L141) |
| BidimensionalFactory Tier 1 - annotation logic getShortAxisEndpoints: asymmetric L1/L2 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:152](/source/tests/tools/shapes/bidimensional-test-js/#L152) |
| BidimensionalFactory Tier 1 - annotation logic getShortAxisEndpoints: zero-length line returns mid,mid | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:163](/source/tests/tools/shapes/bidimensional-test-js/#L163) |
| BidimensionalFactory Tier 1 - annotation logic updateAnnotationOnTranslation shifts begin, end and center | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:175](/source/tests/tools/shapes/bidimensional-test-js/#L175) |
| BidimensionalFactory Tier 1 - annotation logic updateAnnotationOnTranslation preserves short axis scalars | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:188](/source/tests/tools/shapes/bidimensional-test-js/#L188) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup has correct name, id and visibility | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:204](/source/tests/tools/shapes/bidimensional-test-js/#L204) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup has 8 children | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:212](/source/tests/tools/shapes/bidimensional-test-js/#L212) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup contains all named child shapes | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:219](/source/tests/tools/shapes/bidimensional-test-js/#L219) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup main axis has correct points | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:232](/source/tests/tools/shapes/bidimensional-test-js/#L232) |
| BidimensionalFactory Tier 2 - Konva rendering createShapeGroup short axis has correct initial points | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:242](/source/tests/tools/shapes/bidimensional-test-js/#L242) |
| BidimensionalFactory Tier 2 - Konva rendering short axis is dashed before any interaction | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:254](/source/tests/tools/shapes/bidimensional-test-js/#L254) |
| BidimensionalFactory Tier 2 - Konva rendering short axis is solid after hasShortAxisInteraction is true | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:261](/source/tests/tools/shapes/bidimensional-test-js/#L261) |
| BidimensionalFactory Tier 2 - Konva rendering getAnchors returns 4 anchors | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:269](/source/tests/tools/shapes/bidimensional-test-js/#L269) |
| BidimensionalFactory Tier 2 - Konva rendering getAnchors anchor0/anchor1 are at long axis endpoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:275](/source/tests/tools/shapes/bidimensional-test-js/#L275) |
| BidimensionalFactory Tier 2 - Konva rendering getAnchors anchor2/anchor3 are at short axis endpoints | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:286](/source/tests/tools/shapes/bidimensional-test-js/#L286) |
| BidimensionalFactory Tier 2 - Konva rendering constrainAnchorMove is no-op for long axis anchors | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:298](/source/tests/tools/shapes/bidimensional-test-js/#L298) |
| BidimensionalFactory Tier 2 - Konva rendering constrainAnchorMove updates shortAxisT and L1 for anchor2 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:310](/source/tests/tools/shapes/bidimensional-test-js/#L310) |
| BidimensionalFactory Tier 2 - Konva rendering constrainAnchorMove updates L2 for anchor3 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:323](/source/tests/tools/shapes/bidimensional-test-js/#L323) |
| BidimensionalFactory Tier 2 - Konva rendering updateAnnotationOnAnchorMove updates long axis from anchors | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:336](/source/tests/tools/shapes/bidimensional-test-js/#L336) |
| BidimensionalFactory Tier 2 - Konva rendering updateAnnotationOnAnchorMove preserves short axis L1/L2 | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:349](/source/tests/tools/shapes/bidimensional-test-js/#L349) |
| BidimensionalFactory Tier 2 - Konva rendering updateAnnotationOnAnchorMove ignores orphaned anchor | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:361](/source/tests/tools/shapes/bidimensional-test-js/#L361) |
| BidimensionalFactory Tier 2 - Konva rendering updateShapeGroupOnAnchorMove updates main axis after anchor0 move | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:370](/source/tests/tools/shapes/bidimensional-test-js/#L370) |
| BidimensionalFactory Tier 2 - Konva rendering updateShortAxisToSolid removes the dash from short axis | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:387](/source/tests/tools/shapes/bidimensional-test-js/#L387) |
| BidimensionalFactory Tier 2 - Konva rendering updateLabelContent delegates to labelFactory | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:397](/source/tests/tools/shapes/bidimensional-test-js/#L397) |
| BidimensionalFactory Tier 2 - Konva rendering updateConnector updates the connector line | ✅ | ⚠️ No requirement reference | [bidimensional.test.js:405](/source/tests/tools/shapes/bidimensional-test-js/#L405) |
| RectangleAnnotator supports: true for Rectangle, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:75](/source/tests/tools/shapes/shapeannotators-test-js/#L75) |
| RectangleAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:82](/source/tests/tools/shapes/shapeannotators-test-js/#L82) |
| RectangleAnnotator isComplete always true | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:89](/source/tests/tools/shapes/shapeannotators-test-js/#L89) |
| RectangleAnnotator setAnnotationMathShape creates Rectangle from 2 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:94](/source/tests/tools/shapes/shapeannotators-test-js/#L94) |
| RectangleAnnotator setAnnotationMathShape normalises flipped coords | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:105](/source/tests/tools/shapes/shapeannotators-test-js/#L105) |
| RectangleAnnotator setAnnotationMathShape calls hooks | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:113](/source/tests/tools/shapes/shapeannotators-test-js/#L113) |
| RectangleAnnotator setAnnotationMathShape sets default label {surface} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:121](/source/tests/tools/shapes/shapeannotators-test-js/#L121) |
| RectangleAnnotator updateAnnotationOnTranslation shifts both corners | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:128](/source/tests/tools/shapes/shapeannotators-test-js/#L128) |
| RectangleAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:139](/source/tests/tools/shapes/shapeannotators-test-js/#L139) |
| RectangleAnnotator updateAnnotationOnAnchorMove rebuilds Rectangle from corners | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:145](/source/tests/tools/shapes/shapeannotators-test-js/#L145) |
| RectangleAnnotator getAnchors returns 4 corners | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:161](/source/tests/tools/shapes/shapeannotators-test-js/#L161) |
| CircleAnnotator supports: true for Circle, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:184](/source/tests/tools/shapes/shapeannotators-test-js/#L184) |
| CircleAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:191](/source/tests/tools/shapes/shapeannotators-test-js/#L191) |
| CircleAnnotator setAnnotationMathShape from center + edge point | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:198](/source/tests/tools/shapes/shapeannotators-test-js/#L198) |
| CircleAnnotator setAnnotationMathShape radius is Euclidean distance (3-4-5) | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:208](/source/tests/tools/shapes/shapeannotators-test-js/#L208) |
| CircleAnnotator setAnnotationMathShape calls hooks | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:215](/source/tests/tools/shapes/shapeannotators-test-js/#L215) |
| CircleAnnotator setAnnotationMathShape sets default label {surface} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:223](/source/tests/tools/shapes/shapeannotators-test-js/#L223) |
| CircleAnnotator updateAnnotationOnTranslation shifts center, keeps radius | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:230](/source/tests/tools/shapes/shapeannotators-test-js/#L230) |
| CircleAnnotator constrainAnchorMove locks horizontal anchors to same y | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:240](/source/tests/tools/shapes/shapeannotators-test-js/#L240) |
| CircleAnnotator constrainAnchorMove locks vertical anchors to same x | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:250](/source/tests/tools/shapes/shapeannotators-test-js/#L250) |
| CircleAnnotator updateAnnotationOnAnchorMove updates radius | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:260](/source/tests/tools/shapes/shapeannotators-test-js/#L260) |
| CircleAnnotator getAnchors returns 4 cardinal points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:270](/source/tests/tools/shapes/shapeannotators-test-js/#L270) |
| EllipseAnnotator supports: true for Ellipse, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:292](/source/tests/tools/shapes/shapeannotators-test-js/#L292) |
| EllipseAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:298](/source/tests/tools/shapes/shapeannotators-test-js/#L298) |
| EllipseAnnotator setAnnotationMathShape computes a and b from two points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:305](/source/tests/tools/shapes/shapeannotators-test-js/#L305) |
| EllipseAnnotator setAnnotationMathShape calls hooks | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:316](/source/tests/tools/shapes/shapeannotators-test-js/#L316) |
| EllipseAnnotator setAnnotationMathShape sets default label {surface} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:324](/source/tests/tools/shapes/shapeannotators-test-js/#L324) |
| EllipseAnnotator updateAnnotationOnTranslation shifts center, keeps radii | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:331](/source/tests/tools/shapes/shapeannotators-test-js/#L331) |
| EllipseAnnotator constrainAnchorMove locks horizontal anchors | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:341](/source/tests/tools/shapes/shapeannotators-test-js/#L341) |
| EllipseAnnotator constrainAnchorMove locks vertical anchors | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:351](/source/tests/tools/shapes/shapeannotators-test-js/#L351) |
| EllipseAnnotator updateAnnotationOnAnchorMove anchor0 updates radiusX | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:361](/source/tests/tools/shapes/shapeannotators-test-js/#L361) |
| EllipseAnnotator updateAnnotationOnAnchorMove anchor2 updates radiusY | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:370](/source/tests/tools/shapes/shapeannotators-test-js/#L370) |
| EllipseAnnotator getAnchors returns 4 cardinal points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:379](/source/tests/tools/shapes/shapeannotators-test-js/#L379) |
| RulerAnnotator supports: true for Line, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:402](/source/tests/tools/shapes/shapeannotators-test-js/#L402) |
| RulerAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:408](/source/tests/tools/shapes/shapeannotators-test-js/#L408) |
| RulerAnnotator setAnnotationMathShape stores a Line from 2 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:415](/source/tests/tools/shapes/shapeannotators-test-js/#L415) |
| RulerAnnotator setAnnotationMathShape sets default label {length} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:423](/source/tests/tools/shapes/shapeannotators-test-js/#L423) |
| RulerAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:430](/source/tests/tools/shapes/shapeannotators-test-js/#L430) |
| RulerAnnotator updateAnnotationOnTranslation shifts both endpoints | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:435](/source/tests/tools/shapes/shapeannotators-test-js/#L435) |
| RulerAnnotator updateAnnotationOnAnchorMove: anchor1 updates end | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:444](/source/tests/tools/shapes/shapeannotators-test-js/#L444) |
| RulerAnnotator updateAnnotationOnAnchorMove: anchor0 updates begin | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:456](/source/tests/tools/shapes/shapeannotators-test-js/#L456) |
| RulerAnnotator getAnchors returns [begin, end] | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:466](/source/tests/tools/shapes/shapeannotators-test-js/#L466) |
| ArrowAnnotator supports: true for Point2D, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:486](/source/tests/tools/shapes/shapeannotators-test-js/#L486) |
| ArrowAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:492](/source/tests/tools/shapes/shapeannotators-test-js/#L492) |
| ArrowAnnotator setAnnotationMathShape sets mathShape and referencePoints | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:499](/source/tests/tools/shapes/shapeannotators-test-js/#L499) |
| ArrowAnnotator setAnnotationMathShape sets default label empty string | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:509](/source/tests/tools/shapes/shapeannotators-test-js/#L509) |
| ArrowAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:516](/source/tests/tools/shapes/shapeannotators-test-js/#L516) |
| ArrowAnnotator updateAnnotationOnTranslation shifts both endpoints | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:521](/source/tests/tools/shapes/shapeannotators-test-js/#L521) |
| ArrowAnnotator updateAnnotationOnAnchorMove: anchor0 updates tip | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:531](/source/tests/tools/shapes/shapeannotators-test-js/#L531) |
| ArrowAnnotator updateAnnotationOnAnchorMove: anchor1 updates tail | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:541](/source/tests/tools/shapes/shapeannotators-test-js/#L541) |
| ArrowAnnotator getAnchors returns [tip, tail] | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:551](/source/tests/tools/shapes/shapeannotators-test-js/#L551) |
| ArrowAnnotator point without reference point: default tail | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:562](/source/tests/tools/shapes/shapeannotators-test-js/#L562) |
| RoiAnnotator supports: true for ROI, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:598](/source/tests/tools/shapes/shapeannotators-test-js/#L598) |
| RoiAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:604](/source/tests/tools/shapes/shapeannotators-test-js/#L604) |
| RoiAnnotator setAnnotationMathShape stores all points as ROI | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:611](/source/tests/tools/shapes/shapeannotators-test-js/#L611) |
| RoiAnnotator setAnnotationMathShape sets default label empty string | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:619](/source/tests/tools/shapes/shapeannotators-test-js/#L619) |
| RoiAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:627](/source/tests/tools/shapes/shapeannotators-test-js/#L627) |
| RoiAnnotator updateAnnotationOnTranslation shifts all points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:632](/source/tests/tools/shapes/shapeannotators-test-js/#L632) |
| RoiAnnotator updateAnnotationOnAnchorMove updates only the moved vertex | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:641](/source/tests/tools/shapes/shapeannotators-test-js/#L641) |
| RoiAnnotator getAnchors returns one position per vertex | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:654](/source/tests/tools/shapes/shapeannotators-test-js/#L654) |
| ProtractorAnnotator supports: true for Protractor, false for others | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:676](/source/tests/tools/shapes/shapeannotators-test-js/#L676) |
| ProtractorAnnotator metadata | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:682](/source/tests/tools/shapes/shapeannotators-test-js/#L682) |
| ProtractorAnnotator isComplete: true for 3 points, false for 2 | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:689](/source/tests/tools/shapes/shapeannotators-test-js/#L689) |
| ProtractorAnnotator setAnnotationMathShape stores all 3 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:698](/source/tests/tools/shapes/shapeannotators-test-js/#L698) |
| ProtractorAnnotator setAnnotationMathShape sets default label {angle} | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:708](/source/tests/tools/shapes/shapeannotators-test-js/#L708) |
| ProtractorAnnotator constrainAnchorMove is a no-op | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:717](/source/tests/tools/shapes/shapeannotators-test-js/#L717) |
| ProtractorAnnotator updateAnnotationOnTranslation shifts all 3 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:722](/source/tests/tools/shapes/shapeannotators-test-js/#L722) |
| ProtractorAnnotator updateAnnotationOnAnchorMove: anchor0 updates point 0 | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:732](/source/tests/tools/shapes/shapeannotators-test-js/#L732) |
| ProtractorAnnotator getAnchors returns 3 points | ✅ | ⚠️ No requirement reference | [shapeAnnotators.test.js:745](/source/tests/tools/shapes/shapeannotators-test-js/#L745) |
| shapePainters RectanglePainter createShape returns Konva.Rect with geometry | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:77](/source/tests/tools/shapes/shapepainters-test-js/#L77) |
| shapePainters RectanglePainter updateShape updates position and size | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:90](/source/tests/tools/shapes/shapepainters-test-js/#L90) |
| shapePainters RectanglePainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:104](/source/tests/tools/shapes/shapepainters-test-js/#L104) |
| shapePainters CirclePainter createShape returns Konva.Circle with center/radius | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:117](/source/tests/tools/shapes/shapepainters-test-js/#L117) |
| shapePainters CirclePainter updateShape updates radius (center is immutable) | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:128](/source/tests/tools/shapes/shapepainters-test-js/#L128) |
| shapePainters CirclePainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:141](/source/tests/tools/shapes/shapepainters-test-js/#L141) |
| shapePainters EllipsePainter createShape returns Konva.Ellipse with radii | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:154](/source/tests/tools/shapes/shapepainters-test-js/#L154) |
| shapePainters EllipsePainter updateShape updates radii | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:166](/source/tests/tools/shapes/shapepainters-test-js/#L166) |
| shapePainters EllipsePainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:178](/source/tests/tools/shapes/shapepainters-test-js/#L178) |
| shapePainters RulerPainter createShape returns Konva.Line with 4 flat point values | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:191](/source/tests/tools/shapes/shapepainters-test-js/#L191) |
| shapePainters RulerPainter updateShape updates line points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:200](/source/tests/tools/shapes/shapepainters-test-js/#L200) |
| shapePainters RulerPainter createExtras returns 2 tick Konva.Lines | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:211](/source/tests/tools/shapes/shapepainters-test-js/#L211) |
| shapePainters RulerPainter updateExtras repositions ticks in group | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:225](/source/tests/tools/shapes/shapepainters-test-js/#L225) |
| shapePainters ArrowPainter createShape returns Konva.Line with tip and tail | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:251](/source/tests/tools/shapes/shapepainters-test-js/#L251) |
| shapePainters ArrowPainter updateShape updates line points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:260](/source/tests/tools/shapes/shapepainters-test-js/#L260) |
| shapePainters ArrowPainter createExtras returns 1 triangle Konva.Line | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:271](/source/tests/tools/shapes/shapepainters-test-js/#L271) |
| shapePainters ArrowPainter point without reference point uses a default tail | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:281](/source/tests/tools/shapes/shapepainters-test-js/#L281) |
| shapePainters RoiPainter createShape returns closed Konva.Line with vertex coords | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:299](/source/tests/tools/shapes/shapepainters-test-js/#L299) |
| shapePainters RoiPainter updateShape updates points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:310](/source/tests/tools/shapes/shapepainters-test-js/#L310) |
| shapePainters RoiPainter createExtras returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:322](/source/tests/tools/shapes/shapepainters-test-js/#L322) |
| shapePainters ProtractorPainter createShape with 2 points returns Konva.Line (partial) | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:335](/source/tests/tools/shapes/shapepainters-test-js/#L335) |
| shapePainters ProtractorPainter createShape with 3 points returns 6-coord Konva.Line | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:345](/source/tests/tools/shapes/shapepainters-test-js/#L345) |
| shapePainters ProtractorPainter updateShape updates line points | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:355](/source/tests/tools/shapes/shapepainters-test-js/#L355) |
| shapePainters ProtractorPainter createExtras with 2-point protractor returns empty array | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:368](/source/tests/tools/shapes/shapepainters-test-js/#L368) |
| shapePainters ProtractorPainter createExtras with 3-point protractor returns arc | ✅ | ⚠️ No requirement reference | [shapePainters.test.js:375](/source/tests/tools/shapes/shapepainters-test-js/#L375) |
| ShapeRenderer (via factory) Rectangle createShapeGroup returns Konva.Group with name and id | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:88](/source/tests/tools/shapes/shaperenderer-test-js/#L88) |
| ShapeRenderer (via factory) Rectangle createShapeGroup has shape, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:96](/source/tests/tools/shapes/shaperenderer-test-js/#L96) |
| ShapeRenderer (via factory) Rectangle createShapeGroup shape is Konva.Rect with correct geometry | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:105](/source/tests/tools/shapes/shaperenderer-test-js/#L105) |
| ShapeRenderer (via factory) Rectangle getAnchors returns 4 corner Ellipses in order | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:116](/source/tests/tools/shapes/shaperenderer-test-js/#L116) |
| ShapeRenderer (via factory) Rectangle updateShapeGroupOnAnchorMove: anchor0 updates rect | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:130](/source/tests/tools/shapes/shaperenderer-test-js/#L130) |
| ShapeRenderer (via factory) Rectangle updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:145](/source/tests/tools/shapes/shaperenderer-test-js/#L145) |
| ShapeRenderer (via factory) Rectangle updateConnector does not throw | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:155](/source/tests/tools/shapes/shaperenderer-test-js/#L155) |
| ShapeRenderer (via factory) Circle createShapeGroup shape is Konva.Circle with center/radius | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:172](/source/tests/tools/shapes/shaperenderer-test-js/#L172) |
| ShapeRenderer (via factory) Circle getAnchors returns 4 cardinal Ellipses | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:182](/source/tests/tools/shapes/shaperenderer-test-js/#L182) |
| ShapeRenderer (via factory) Circle updateShapeGroupOnAnchorMove: anchor1 updates radius | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:192](/source/tests/tools/shapes/shaperenderer-test-js/#L192) |
| ShapeRenderer (via factory) Circle updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:203](/source/tests/tools/shapes/shaperenderer-test-js/#L203) |
| ShapeRenderer (via factory) Ellipse createShapeGroup shape is Konva.Ellipse with radii | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:224](/source/tests/tools/shapes/shaperenderer-test-js/#L224) |
| ShapeRenderer (via factory) Ellipse getAnchors returns 4 cardinal Ellipses | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:233](/source/tests/tools/shapes/shaperenderer-test-js/#L233) |
| ShapeRenderer (via factory) Ellipse updateShapeGroupOnAnchorMove: anchor2 (bottom) updates b | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:241](/source/tests/tools/shapes/shaperenderer-test-js/#L241) |
| ShapeRenderer (via factory) Ruler createShapeGroup has shape, tick0, tick1, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:263](/source/tests/tools/shapes/shaperenderer-test-js/#L263) |
| ShapeRenderer (via factory) Ruler createShapeGroup shape is Konva.Line with 4 flat coords | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:274](/source/tests/tools/shapes/shaperenderer-test-js/#L274) |
| ShapeRenderer (via factory) Ruler getAnchors returns 2 Ellipses at begin and end | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:282](/source/tests/tools/shapes/shaperenderer-test-js/#L282) |
| ShapeRenderer (via factory) Ruler updateShapeGroupOnAnchorMove updates shape points | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:291](/source/tests/tools/shapes/shaperenderer-test-js/#L291) |
| ShapeRenderer (via factory) Ruler updateShapeGroupOnAnchorMove updates tick positions | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:303](/source/tests/tools/shapes/shaperenderer-test-js/#L303) |
| ShapeRenderer (via factory) Ruler updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:318](/source/tests/tools/shapes/shaperenderer-test-js/#L318) |
| ShapeRenderer (via factory) Arrow createShapeGroup has shape, triangle, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:339](/source/tests/tools/shapes/shaperenderer-test-js/#L339) |
| ShapeRenderer (via factory) Arrow createShapeGroup shape is Konva.Line with 4 flat coords | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:349](/source/tests/tools/shapes/shaperenderer-test-js/#L349) |
| ShapeRenderer (via factory) Arrow getAnchors returns 2 Ellipses at tip and tail | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:357](/source/tests/tools/shapes/shaperenderer-test-js/#L357) |
| ShapeRenderer (via factory) Arrow updateShapeGroupOnAnchorMove updates shape points | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:367](/source/tests/tools/shapes/shaperenderer-test-js/#L367) |
| ShapeRenderer (via factory) ROI createShapeGroup shape is closed Konva.Line | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:388](/source/tests/tools/shapes/shaperenderer-test-js/#L388) |
| ShapeRenderer (via factory) ROI getAnchors returns one Ellipse per vertex | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:398](/source/tests/tools/shapes/shaperenderer-test-js/#L398) |
| ShapeRenderer (via factory) ROI updateShapeGroupOnAnchorMove updates vertex | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:408](/source/tests/tools/shapes/shaperenderer-test-js/#L408) |
| ShapeRenderer (via factory) Protractor createShapeGroup with 3 pts: shape, arc, label, connector | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:430](/source/tests/tools/shapes/shaperenderer-test-js/#L430) |
| ShapeRenderer (via factory) Protractor createShapeGroup with 2 pts has only shape child | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:441](/source/tests/tools/shapes/shaperenderer-test-js/#L441) |
| ShapeRenderer (via factory) Protractor createShapeGroup shape has 6 flat point coords | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:452](/source/tests/tools/shapes/shaperenderer-test-js/#L452) |
| ShapeRenderer (via factory) Protractor getAnchors returns 3 Ellipses at the 3 points | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:459](/source/tests/tools/shapes/shaperenderer-test-js/#L459) |
| ShapeRenderer (via factory) Protractor updateShapeGroupOnAnchorMove updates shape line | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:468](/source/tests/tools/shapes/shaperenderer-test-js/#L468) |
| ShapeRenderer (via factory) Protractor updateLabelContent updates label text | ✅ | ⚠️ No requirement reference | [shapeRenderer.test.js:480](/source/tests/tools/shapes/shaperenderer-test-js/#L480) |

### tools/shapes/circle

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| CircleFactory.supports matches CircleAnnotator.supports | ✅ | ⚠️ No requirement reference | [circle.test.js:25](/source/tests/tools/shapes/circle-test-js/#L25) |
| metadata | ✅ | ⚠️ No requirement reference | [circle.test.js:37](/source/tests/tools/shapes/circle-test-js/#L37) |
| setAnnotationMathShape sets circle from two points like annotator | ✅ | ⚠️ No requirement reference | [circle.test.js:45](/source/tests/tools/shapes/circle-test-js/#L45) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [circle.test.js:62](/source/tests/tools/shapes/circle-test-js/#L62) |

### tools/shapes/ellipse

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| EllipseFactory.supports matches EllipseAnnotator.supports | ✅ | ⚠️ No requirement reference | [ellipse.test.js:25](/source/tests/tools/shapes/ellipse-test-js/#L25) |
| metadata | ✅ | ⚠️ No requirement reference | [ellipse.test.js:37](/source/tests/tools/shapes/ellipse-test-js/#L37) |
| setAnnotationMathShape sets ellipse from two points like annotator | ✅ | ⚠️ No requirement reference | [ellipse.test.js:45](/source/tests/tools/shapes/ellipse-test-js/#L45) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [ellipse.test.js:63](/source/tests/tools/shapes/ellipse-test-js/#L63) |

### tools/shapes/protractor

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| ProtractorFactory.supports matches ProtractorAnnotator.supports | ✅ | ⚠️ No requirement reference | [protractor.test.js:27](/source/tests/tools/shapes/protractor-test-js/#L27) |
| metadata | ✅ | ⚠️ No requirement reference | [protractor.test.js:43](/source/tests/tools/shapes/protractor-test-js/#L43) |
| setAnnotationMathShape sets protractor from points like annotator | ✅ | ⚠️ No requirement reference | [protractor.test.js:51](/source/tests/tools/shapes/protractor-test-js/#L51) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [protractor.test.js:67](/source/tests/tools/shapes/protractor-test-js/#L67) |

### tools/shapes/rectangle

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RectangleFactory.supports matches RectangleAnnotator.supports | ✅ | ⚠️ No requirement reference | [rectangle.test.js:25](/source/tests/tools/shapes/rectangle-test-js/#L25) |
| metadata | ✅ | ⚠️ No requirement reference | [rectangle.test.js:37](/source/tests/tools/shapes/rectangle-test-js/#L37) |
| setAnnotationMathShape sets rectangle from two corners like annotator | ✅ | ⚠️ No requirement reference | [rectangle.test.js:45](/source/tests/tools/shapes/rectangle-test-js/#L45) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [rectangle.test.js:61](/source/tests/tools/shapes/rectangle-test-js/#L61) |

### tools/shapes/roi

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RoiFactory.supports matches RoiAnnotator.supports | ✅ | ⚠️ No requirement reference | [roi.test.js:25](/source/tests/tools/shapes/roi-test-js/#L25) |
| metadata | ✅ | ⚠️ No requirement reference | [roi.test.js:38](/source/tests/tools/shapes/roi-test-js/#L38) |
| setAnnotationMathShape sets ROI from points like annotator | ✅ | ⚠️ No requirement reference | [roi.test.js:46](/source/tests/tools/shapes/roi-test-js/#L46) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [roi.test.js:58](/source/tests/tools/shapes/roi-test-js/#L58) |

### tools/shapes/ruler

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| RulerFactory.supports matches RulerAnnotator.supports | ✅ | ⚠️ No requirement reference | [ruler.test.js:25](/source/tests/tools/shapes/ruler-test-js/#L25) |
| metadata | ✅ | ⚠️ No requirement reference | [ruler.test.js:37](/source/tests/tools/shapes/ruler-test-js/#L37) |
| setAnnotationMathShape sets line from two points like annotator | ✅ | ⚠️ No requirement reference | [ruler.test.js:45](/source/tests/tools/shapes/ruler-test-js/#L45) |
| updateAnnotationOnTranslation delegates to annotator | ✅ | ⚠️ No requirement reference | [ruler.test.js:59](/source/tests/tools/shapes/ruler-test-js/#L59) |

## Traceability

### io-in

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

### io-events

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-IO-04-001 (DICOM load start event)](/tutorials/user-stories#dwv-req-io-04-001-dicom-load-start-event) | MemoryLoader events single frame | ✅ |
|  | MemoryLoader events multi frame | ✅ |
|  | MemoryLoader events zip | ✅ |
| URS [#DWV-REQ-IO-04-002 (DICOM load progress event)](/tutorials/user-stories#dwv-req-io-04-002-dicom-load-progress-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-003 (DICOM load error event)](/tutorials/user-stories#dwv-req-io-04-003-dicom-load-error-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-004 (DICOM load abort event)](/tutorials/user-stories#dwv-req-io-04-004-dicom-load-abort-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-005 (DICOM load item event)](/tutorials/user-stories#dwv-req-io-04-005-dicom-load-item-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-006 (DICOM load event)](/tutorials/user-stories#dwv-req-io-04-006-dicom-load-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-04-007 (DICOM load end event)](/tutorials/user-stories#dwv-req-io-04-007-dicom-load-end-event) | ⚠️ No tests |  |

### io-out

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-IO-05-001 (Write DICOM file)](/tutorials/user-stories#dwv-req-io-05-001-write-dicom-file) | Write multiframe | ✅ |
| URS [#DWV-REQ-IO-05-002 (Write anonymised DICOM file)](/tutorials/user-stories#dwv-req-io-05-002-write-anonymised-dicom-file) | Write anonymised | ✅ |
|  | Write anonymised and add tags | ✅ |

### io-dicom-out

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-IO-05-003 (Write DICOM SEG)](/tutorials/user-stories#dwv-req-io-05-003-write-dicom-seg) | toDicom: non-overlapping squares round-trip | ✅ |
|  | toDicom: overlapping squares round-trip | ✅ |
|  | toDicom: one position dimension index per position mf | ✅ |
|  | toDicom: one position dimension index per position mss | ✅ |
|  | toDicom: one position dimension index per position mfms | ✅ |
|  | toDicom: one position dimension index per position mfmv | ✅ |
| URS [#DWV-REQ-IO-05-004 (Write DICOM RTSTRUCT)](/tutorials/user-stories#dwv-req-io-05-004-write-dicom-rtstruct) | toDicom: non-overlapping squares round-trip | ✅ |
|  | toDicom: square with hole round-trip preserves the hole | ✅ |
|  | toDicom: contours and source images (and frames) mf | ✅ |
|  | toDicom: contours and source images (and frames) mss | ✅ |
|  | toDicom: contours and source images (and frames) mfms | ✅ |
|  | toDicom: contours and source images (and frames) mfmv | ✅ |
| URS [#DWV-REQ-IO-05-005 (Write DICOM SR annotations)](/tutorials/user-stories#dwv-req-io-05-005-write-dicom-sr-annotations) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-05-006 (Write DICOM Surface Segmentation)](/tutorials/user-stories#dwv-req-io-05-006-write-dicom-surface-segmentation) | SurfaceSegmentationFactory toDicom: round-trip | ✅ |

### io-dicom-in

| Requirement | Test | Result |
| --- | --- | :---: |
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
|  | Read synthetic SR | ✅ |
|  | Round trip TID 1500 annotations | ✅ |
|  | Round trip non acquisition plane annotations | ✅ |
| URS [#DWV-REQ-IO-07-001 (Load DICOM multi-volume data)](/tutorials/user-stories#dwv-req-io-07-001-load-dicom-multi-volume-data) | ⚠️ No tests |  |
| URS [#DWV-REQ-IO-08-001 (Load DICOM without meta group length)](/tutorials/user-stories#dwv-req-io-08-001-load-dicom-without-meta-group-length) | Missing meta group length | ✅ |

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
| URS [#DWV-REQ-UI-02-006 (Intensity rescale)](/tutorials/user-stories#dwv-req-ui-02-006-intensity-rescale) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-007 (PET SUV)](/tutorials/user-stories#dwv-req-ui-02-007-pet-suv) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-008 (Initial window/level)](/tutorials/user-stories#dwv-req-ui-02-008-initial-windowlevel) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-009 (VOI LUT function)](/tutorials/user-stories#dwv-req-ui-02-009-voi-lut-function) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-010 (Colour map)](/tutorials/user-stories#dwv-req-ui-02-010-colour-map) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-02-011 (Colour images)](/tutorials/user-stories#dwv-req-ui-02-011-colour-images) | ⚠️ No tests |  |

### ui-events

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-UI-03-001 (Window/level change event)](/tutorials/user-stories#dwv-req-ui-03-001-windowlevel-change-event) | View wlchange event | ✅ |
| URS [#DWV-REQ-UI-03-002 (Position change event)](/tutorials/user-stories#dwv-req-ui-03-002-position-change-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-003 (Zoom/pan change events)](/tutorials/user-stories#dwv-req-ui-03-003-zoompan-change-events) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-004 (Opacity change event)](/tutorials/user-stories#dwv-req-ui-03-004-opacity-change-event) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-03-005 (Volume change event)](/tutorials/user-stories#dwv-req-ui-03-005-volume-change-event) | ⚠️ No tests |  |

### ui-sync

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-UI-04-001 (Views window/level synchronisation)](/tutorials/user-stories#dwv-req-ui-04-001-views-windowlevel-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-002 (Views position synchronisation)](/tutorials/user-stories#dwv-req-ui-04-002-views-position-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-003 (Views zoom/pan synchronisation)](/tutorials/user-stories#dwv-req-ui-04-003-views-zoompan-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-004 (Views opacity synchronisation)](/tutorials/user-stories#dwv-req-ui-04-004-views-opacity-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-005 (Views colour map synchronisation)](/tutorials/user-stories#dwv-req-ui-04-005-views-colour-map-synchronisation) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-04-006 (Views segmentation display synchronisation)](/tutorials/user-stories#dwv-req-ui-04-006-views-segmentation-display-synchronisation) | ⚠️ No tests |  |

### ui-tools

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#DWV-REQ-UI-05-001 (Window/Level tool)](/tutorials/user-stories#dwv-req-ui-05-001-windowlevel-tool) | WindowLevelDoubleClickBehavior onDoubleClick sets window center from clicked pixel | ✅ |
|  | WindowLevelDragBehavior onDrag updates window level with dy delta | ✅ |
| URS [#DWV-REQ-UI-05-002 (Window/Level presets)](/tutorials/user-stories#dwv-req-ui-05-002-windowlevel-presets) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-05-003 (Slice scroll tool)](/tutorials/user-stories#dwv-req-ui-05-003-slice-scroll-tool) | ScrollDragBehavior onDrag decrements scroll when dy > 0 and canScroll | ✅ |
|  | ScrollDragBehavior onDrag increments dimension 3 when dx > 0 and moreThanOne(3) | ✅ |
|  | ScrollWheelBehavior onWheelTick increments scroll when up=true and canScroll | ✅ |
|  | ScrollWheelBehavior onWheelTick increments dimension 3 when up=true and moreThanOne(3) | ✅ |
| URS [#DWV-REQ-UI-05-004 (Zoom/Pan tool)](/tutorials/user-stories#dwv-req-ui-05-004-zoompan-tool) | PanDragBehavior onDrag translates using display deltas in plane space | ✅ |
|  | ZoomScrollTwoTouchBehavior onUpdate zooms when line length ratio != 1 | ✅ |
|  | ZoomWheelBehavior onWheel zooms when layerGroup is defined | ✅ |
| URS [#DWV-REQ-UI-05-005 (Opacity tool)](/tutorials/user-stories#dwv-req-ui-05-005-opacity-tool) | OpacityDragBehavior onDrag updates opacity when thresholdX passes | ✅ |
| URS [#DWV-REQ-UI-06-001 (Image thresholding)](/tutorials/user-stories#dwv-req-ui-06-001-image-thresholding) | ThresholdFilter replaces out-of-range values with imageMin | ✅ |
| URS [#DWV-REQ-UI-06-002 (Image contrast enhancement)](/tutorials/user-stories#dwv-req-ui-06-002-image-contrast-enhancement) | SharpenFilter amplifies isolated centre pixel by factor 5 | ✅ |
| URS [#DWV-REQ-UI-06-003 (Image contour extraction)](/tutorials/user-stories#dwv-req-ui-06-003-image-contour-extraction) | SobelFilter detects a vertical step edge | ✅ |

### ui-draw

| Requirement | Test | Result |
| --- | --- | :---: |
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
| URS [#DWV-REQ-UI-07-009 (Measure units)](/tutorials/user-stories#dwv-req-ui-07-009-measure-units) | getLengthInfo | ✅ |
|  | Circle detector unit quantification | ✅ |
| URS [#DWV-REQ-UI-08-001 (Draw delete)](/tutorials/user-stories#dwv-req-ui-08-001-draw-delete) | Delete removes annotation via undo stack | ✅ |
| URS [#DWV-REQ-UI-08-002 (Draw action undo/redo)](/tutorials/user-stories#dwv-req-ui-08-002-draw-action-undoredo) | UndoStack | ✅ |
| URS [#DWV-REQ-UI-09-001 (Livewire)](/tutorials/user-stories#dwv-req-ui-09-001-livewire) | ⚠️ No tests |  |
| URS [#DWV-REQ-UI-09-002 (Floodfill)](/tutorials/user-stories#dwv-req-ui-09-002-floodfill) | ⚠️ No tests |  |

