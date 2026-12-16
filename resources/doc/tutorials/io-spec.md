This page is part of the dwv [specifications](/tutorials/specifications) and
describes the DICOM input/output of dwv.
For the parts of the DICOM standard that are supported, see the DICOM
[conformance](/tutorials/conformance) page.

Summary:

1. [Input](#input): where the data comes from and what the user gets once it
   is loaded
1. [DICOM input](#dicom-input): the DICOM content supported when loading
1. [Load events](#load-events)
1. [Output](#output): writing images
1. [DICOM output](#dicom-output): writing segmentations and annotations

## Input

### Input sources

The user can load DICOM data from:

| Content | HTML File | URL |
| --- | --- | --- |
| One or multiple DICOM files | yes | yes: one or multiple discrete URLs, or one multipart URL |
| ZIP of one or multiple DICOM files | yes | yes |
| DICOMDIR (references to one or multiple DICOM files) | no | yes |

- An _HTML File_ is file data from the underlying file system, provided via an
  HTML input field with the 'file' type or via drag and drop (see W3C
  [FileAPI](https://www.w3.org/TR/FileAPI/)).
- A _URL_ resolves to data published on the same server as the application or
  on one that allows Cross-Origin Resource Sharing (CORS). A _discrete_ URL
  represents a single file or medium, a _multipart_ URL a document made of
  multiple component parts (see wikipedia
  [MIME#Multipart_messages](https://en.wikipedia.org/wiki/MIME#Multipart_messages)).
- A _ZIP_ is an archive file that supports lossless data compression and may
  contain one or more files or directories (see wikipedia
  [ZIP](<https://en.wikipedia.org/wiki/ZIP_(file_format)>)).

### Page URL

The user can pass the data to load in the window location with the `input`
keyword: `[dwv root]?input=[data url]`. The data url must be URI encoded (with
`encodeURIComponent`) if it includes special characters such as `&`, `?` and
`/`. Browsers limit URLs to around 2000 characters (see
[ref](http://stackoverflow.com/questions/417142/what-is-the-maximum-length-of-a-url-in-different-browsers)).

Multiple data can be loaded by repeating a key in the data url:
`[url root]?key0=value00&key0=value01&key1=value10` resolves to
`[url root]?key0=value00&key1=value10` and
`[url root]?key0=value01&key1=value10`. The `[url root]` is either a query
(`root?key=value`) or a direct link (`root/file.dcm`). For local files, the
`[url root]` ends with `/` and the repeated key is named `file` (it removes
the question mark).

| Parameter | Description | Example |
| --- | --- | --- |
| `dwvReplaceMode` | replacement for the repeated key, the (default) value `key` keeping it | `[dwv root]?input=[multiple urls]&dwvReplaceMode=void` |
| `type` | the URL type, only `manifest` is accepted | `[dwv root]?input=[manifest url]&type=manifest` |

With `type=manifest`, the input is an XML manifest in the format of the Weasis
PACS connector of dcm4chee (see
[link](http://www.dcm4che.org/confluence/display/WEA/How+to+launch+Weasis+from+any+environments)
and
[schema](https://github.com/nroduit/Weasis/blob/master/weasis-dicom/weasis-dicom-explorer/src/main/resources/config/wado_query.xsd)).
Only the first series of the first study of the first patient is loaded. The
minimum information needed is:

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

### Loaded data

Once loaded, the user can programmatically access the image and its meta data,
which follows the DICOM JSON model of the DICOM standard.

## DICOM input

### File meta information

DICOM files start with a File Meta Information header that contains, amongst
others, the transfer syntax of the data. Its first element, the File Meta
Information Group Length `(0002,0000)`, is required by the standard but some
devices omit it: such files are still loaded.

### Multi-volume data

The data can contain multiple volumes of the same geometry, for example a time
series or a diffusion acquisition with multiple b-values, provided as multiple
single-frame files or as one multi-frame file. The volumes are identified with
DICOM tags such as Temporal Position Identifier, Temporal Position Index or
Diffusion b-value; the embedding application can change the list of tags.

### Segmentations and annotations

On top of DICOM images, these non-image formats are also read:

- DICOM Segmentation (SEG)
- DICOM RT Structure Set (RTSTRUCT)
- DICOM Structured Report (SR) annotations

A segmentation is loaded as a mask image with a list of segments, each with a
number, a label (name) and a colour:

- **SEG**: the mask image and its segments are read directly from the file.
- **RTSTRUCT**: the referenced image series must be loaded first. Each Region
  Of Interest (ROI) becomes a segment and its contours are converted to a mask
  aligned with the referenced image.

See the [segmentations](/tutorials/segmentation-spec#loading) specification for
details.

Annotations are loaded from a DICOM SR following the TID 1500 Measurement
Report template. Each annotation has a shape, a label, measures and
quantifications, and a reference to the image it was drawn on.
See the [annotations](/tutorials/annotations-spec#dicom-sr-input)
specification for the supported SR formats.

## Load events

The user can listen to these load events, in the order they are fired. A load
ends with one of `load`, `error` or `abort`, always followed by `loadend`.

| Event | Fired when |
| --- | --- |
| `loadstart` | a load has started |
| `loadprogress` | periodically, when a request receives more data |
| `loaditem` | a DICOM file has been successfully loaded |
| `load` | all the DICOM files have been successfully loaded |
| `error` | the load encountered an error |
| `abort` | a load has been aborted |
| `loadend` | a request has completed, successfully (after `load`) or not (after `abort` or `error`) |

## Output

The user can save the image and its meta data to a DICOM file, with the meta
data as is or anonymised.

## DICOM output

On top of DICOM images, these non-image formats can also be written:

- DICOM Segmentation (SEG)
- DICOM RT Structure Set (RTSTRUCT)
- DICOM Surface Segmentation
- DICOM Structured Report (SR) annotations

A segmentation is written with its list of segments, each keeping its number,
label (name) and colour, and references the image it was created on:

- **SEG**: written as a binary segmentation.
- **RTSTRUCT**: each segment becomes an ROI of closed planar contours (one or
  more per slice).
- **Surface Segmentation**: each connected region of a segment becomes a
  closed triangulated surface, in the patient coordinates of the referenced
  image.

See the [segmentations](/tutorials/segmentation-spec#saving) specification for
details.

Annotations are written as a DICOM SR following the TID 1500 Measurement
Report template. Each annotation is written with its shape, its label, its
measures and quantifications, and a reference to the image it was drawn on.
See the [annotations](/tutorials/annotations-spec#dicom-sr-output)
specification for details.
