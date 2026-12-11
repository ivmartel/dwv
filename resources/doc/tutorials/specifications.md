This page is the entry point for the dwv specifications: what the library
does, as seen by its users. See:

- [Input/output](/tutorials/io-spec)
- [Display](/tutorials/display-spec)
- [Tools](/tutorials/tools-spec)
- [Annotations](/tutorials/annotations-spec)
- [Segmentations](/tutorials/segmentation-spec)

The specifications are the first documents, the others derive from them:

- the [user stories](/tutorials/user-stories) (requirements) split each
  specification into items with an identifier, grouped by specification
  section, so that tests can refer to them. The
  [test results](/tutorials/test-results) page shows which of them are tested
  and whether their tests pass;
- the [architecture](/tutorials/architecture) describes how the library
  implements the specifications.

The user story groups derive from these specification sections:

| Group | Subject | Specification |
| --- | --- | --- |
| `io-in` | data input | [input](/tutorials/io-spec#input) |
| `io-dicom-in` | DICOM content supported when loading | [DICOM input](/tutorials/io-spec#dicom-input) |
| `io-events` | load events | [load events](/tutorials/io-spec#load-events) |
| `io-out` | image output | [output](/tutorials/io-spec#output) |
| `io-dicom-out` | segmentations and annotations output | [DICOM output](/tutorials/io-spec#dicom-output) |
| `ui` | integration and image display | [integration](/tutorials/display-spec#integration), [image display](/tutorials/display-spec#image-display) |
| `ui-events` | display change events | not written yet |
| `ui-sync` | views synchronisation | [views synchronisation](/tutorials/display-spec#views-synchronisation) |
| `ui-tools` | view tools and filters | [view tools](/tutorials/tools-spec#view-tools), [filters](/tutorials/tools-spec#filters) |
| `ui-draw` | draw tools | [draw tools](/tutorials/tools-spec#draw-tools) |
| not split yet | annotations content and DICOM SR input/output | [annotations](/tutorials/annotations-spec) |
| not split yet | segmentations content, display, editing and DICOM input/output | [segmentations](/tutorials/segmentation-spec) |

For the parts of the DICOM standard that are supported, see the DICOM
[conformance](/tutorials/conformance) page.
