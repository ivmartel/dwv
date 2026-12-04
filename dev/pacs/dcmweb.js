import {buildMultipart} from '../../src/utils/array.js';

import {UpsClient} from './ups.js';

/**
 * Setup.
 */
function setup() {
  const stowMultipartButton = document.getElementById('stowMultipartButton');
  stowMultipartButton.onclick = launchStowMultipart;
  const stowInstancesButton = document.getElementById('stowInstancesButton');
  stowInstancesButton.onclick = launchStowInstances;

  const searchButton = document.getElementById('qidobutton');
  searchButton.onclick = launchMainQido;

  const upsSearchButton = document.getElementById('upsSearchButton');
  upsSearchButton.onclick = launchUpsSearch;
  const upsWatchButton = document.getElementById('upsWatchButton');
  upsWatchButton.onclick = launchUpsWatch;
}

/**
 * Show a message.
 *
 * @param {string} text The text message.
 * @param {string} [type] The message type used as css class.
 */
function showMessage(text, type) {
  const p = document.createElement('p');
  p.className = `message ${type}`;
  p.appendChild(document.createTextNode(text));

  const div = document.getElementById('result');
  div.appendChild(p);
}

/**
 * Show a progress message.
 *
 * @param {string} text The text message.
 */
function showProgress(text) {
  let p = document.getElementById('progress');
  if (!p) {
    p = document.createElement('p');
    p.id = 'progress';
    p.className = 'progress';
  } else {
    p.innerHTML = '';
  }
  p.appendChild(document.createTextNode(text));

  const div = document.getElementById('result');
  div.appendChild(p);
}

/**
 * Get the optional token.
 *
 * @returns {string|undefined} The token.
 */
function getToken() {
  let token = document.getElementById('token').value;
  if (typeof token !== 'undefined' && token.length === 0) {
    token = undefined;
  }
  return token;
}

/**
 * Check a response event and print error if any.
 *
 * @param {object} event The load event.
 * @param {string} reqName The request name.
 * @returns {boolean} True if response is ok.
 */
function checkResponseEvent(event, reqName) {
  let res = true;

  let message;
  const status = event.currentTarget.status;
  if (status !== 200 && status !== 202 && status !== 204) {
    message = `Bad status for request ${reqName}: ${
      status } (${event.currentTarget.statusText}) "${
      event.currentTarget.responseText }"`;
    showMessage(message, 'error');
    res = false;
  } else if (status === 204 ||
    !event.target.response ||
    typeof event.target.response === 'undefined') {
    message = `No content for request ${reqName}`;
    showMessage(message);
    res = false;
  }
  return res;
}

/**
 * Get a load error handler.
 *
 * @param {string} reqName The request name.
 * @returns {Function} The error handler.
 */
function getOnLoadError(reqName) {
  // message
  const message = `Error in request ${reqName}, see console for details.`;

  return function (event) {
    console.error(message, event);
    showMessage(message, 'error');
  };
}

/**
 * Launch main QIDO query to retrieve series.
 */
function launchMainQido() {
  // reset locals
  _studiesJson = {};
  // clear result div
  const div = document.getElementById('result');
  div.innerHTML = '';
  // launch
  const url = document.getElementById('rooturl').value +
    document.getElementById('qidoArgs').value;
  launchQido(url, onSeriesLoad, 'QIDO-RS');
}

// local vars...
let _studiesJson = {};
let _seriesJson = {};
let _loadedSeries;

/**
 * Handle a series QIDO query load.
 *
 * @param {Array} json JSON array data.
 */
function onSeriesLoad(json) {
  // reset locals
  _seriesJson = {};
  _loadedSeries = 0;
  // get instances
  const rootUrl = document.getElementById('rooturl').value;
  for (let i = 0; i < json.length; ++i) {
    // SeriesInstanceUID is a mandatory Series search key; StudyInstanceUID is
    // not (PS3.18 Table 10.6.3-4) and is only present when requested via
    // includefield. Guard both so a conformant server that omits the study UID
    // does not crash the demo.
    const studyElem = json[i]['0020000D'];
    const seriesElem = json[i]['0020000E'];
    if (typeof studyElem === 'undefined' ||
      typeof seriesElem === 'undefined') {
      console.warn('Skipping series without study or series UID', json[i]);
      continue;
    }
    const studyUID = studyElem.Value[0];
    const seriesUID = seriesElem.Value[0];
    // store
    if (typeof _studiesJson[studyUID] === 'undefined') {
      _studiesJson[studyUID] = [];
    }
    _studiesJson[studyUID].push(json[i]);
    // load instances
    const url = `${rootUrl
    }/studies/${ studyUID
    }/series/${ seriesUID
    }/instances?`;
    // you can limit the number of answers with 'limit=number'
    // azure has a default limit a 100...
    launchQido(
      url,
      getOnInstancesLoad(seriesUID, json.length),
      `QIDO-RS[${i}]`
    );
  }
}

/**
 * Get an instances QIDO query load handler.
 *
 * @param {string} seriesUID The series UID.
 * @param {number} numberOfSeries The number of series.
 * @returns {Function} The hanlder.
 */
function getOnInstancesLoad(seriesUID, numberOfSeries) {
  return function (json) {
    // store
    if (typeof _seriesJson[seriesUID] !== 'undefined') {
      console.warn(`Overwrite series json for ${seriesUID}`);
    }
    _seriesJson[seriesUID] = json;
    // display table once all loaded
    ++_loadedSeries;
    if (_loadedSeries === numberOfSeries) {
      qidoResponseToTable(_studiesJson);
    }
  };
}

/**
 * Get the SOPInstanceUID of the thumbnail instance.
 *
 * @param {object} json An instances QIDO query result.
 * @returns {string} The SOPInstanceUID.
 */
function getThumbInstanceUID(json) {
  // extract list of instance numbers
  // (carefull, optional tag...)
  const numbers = [];
  for (let i = 0; i < json.length; ++i) {
    const elem = json[i]['00200013']; // instance number
    if (typeof elem !== 'undefined') {
      numbers.push({
        index: i,
        number: elem.Value[0]
      });
    }
  }
  // default middle index
  let thumbIndex = Math.floor(json.length / 2);
  // sort using instance number and get middle index
  if (numbers.length === json.length) {
    numbers.sort(function (a, b) {
      return a.number - b.number;
    });
    thumbIndex = numbers[Math.floor(numbers.length / 2)].index;
  }
  // return SOPInstanceUID
  return json[thumbIndex]['00080018'].Value[0];
}

/**
 * Modalities that carry no renderable pixel data and therefore have no
 * `/rendered` thumbnail: Presentation State, Structured Report, Segmentation,
 * RT objects, Key Object Selection, Registration, Fiducial, Audio, Document.
 *
 * @type {string[]}
 */
const NON_IMAGE_MODALITIES = [
  'PR',
  'SR',
  'SEG',
  'RTSTRUCT',
  'RTPLAN',
  'RTDOSE',
  'RTRECORD',
  'RTTREATMENTRECORD',
  'KO',
  'REG',
  'FID',
  'AU',
  'DOC',
  'ST'
];

/**
 * Check if a Modality (0008,0060) carries renderable pixel data.
 *
 * @param {string} modality The modality value.
 * @returns {boolean} True when a rendered thumbnail is expected to exist.
 */
function isImageModality(modality) {
  return !NON_IMAGE_MODALITIES.includes(modality);
}

/**
 * Launch a QIDO request.
 *
 * @param {string} url The url of the request.
 * @param {Function} loadCallback The load callback.
 * @param {string} reqName The request name.
 */
function launchQido(url, loadCallback, reqName) {
  const qidoReq = new XMLHttpRequest();
  qidoReq.addEventListener('load', function (event) {
    // check
    if (!checkResponseEvent(event, reqName)) {
      return;
    }
    // parse json
    const json = JSON.parse(event.target.response);
    if (json.length === 0) {
      showMessage(`Empty result for request ${reqName}`);
      return;
    }
    // callback
    loadCallback(json);
  });
  qidoReq.addEventListener('error', getOnLoadError(reqName));

  qidoReq.open('GET', url);
  qidoReq.setRequestHeader('Accept', 'application/dicom+json');
  const token = getToken();
  if (typeof token !== 'undefined') {
    qidoReq.setRequestHeader('Authorization', `Bearer ${token}`);
  }
  qidoReq.send();
}

/**
 * Launch a STOW request with multipart data.
 * Beware: large request could timeout...
 */
function launchStowMultipart() {
  const fileinput = document.getElementById('fileinput');
  const files = fileinput.files;

  const reqName = 'STOW-RS';

  // clear result div
  const div = document.getElementById('result');
  div.innerHTML = '';
  showMessage(`RUNNING ${reqName} (multipart) request...`, 'info');

  const stowReq = new XMLHttpRequest();
  let message;
  stowReq.addEventListener('load', function (event) {
    // check
    if (!checkResponseEvent(event, reqName)) {
      return;
    }
    // show success message
    message = `${reqName} (multipart) successful!!`;
    showMessage(message, 'success');
  });
  stowReq.addEventListener('error', getOnLoadError(reqName));
  stowReq.addEventListener('progress', function (event) {
    if (event.lengthComputable) {
      const progMessage = `${event.loaded}/${event.total}`;
      showProgress(progMessage);
    }
  });

  // files' data
  const data = [];

  // load handler: store data and, when all data is received, launch STOW
  const onload = function (event) {
    // store
    if (data.length < files.length) {
      data.push(event.target.result);
    }
    // if all, launch STOW
    if (data.length === files.length) {
      // bundle data in multipart
      const parts = [];
      for (let j = 0; j < data.length; ++j) {
        parts.push({
          'Content-Type': 'application/dicom',
          data: new Uint8Array(data[j])
        });
      }
      const boundary = '----dwttestboundary';
      const content = buildMultipart(parts, boundary);

      // STOW request
      const rootUrl = document.getElementById('rooturl').value;
      stowReq.open('POST', `${rootUrl}/studies`);
      stowReq.setRequestHeader('Accept', 'application/dicom+json');
      stowReq.setRequestHeader('Content-Type',
        `multipart/related; type="application/dicom"; boundary=${boundary}`);
      const token = getToken();
      if (typeof token !== 'undefined') {
        stowReq.setRequestHeader('Authorization', `Bearer ${token}`);
      }
      stowReq.send(content);
    }
  };

  // launch data requests
  for (let i = 0; i < files.length; ++i) {
    const reader = new FileReader();
    reader.addEventListener('load', onload);
    reader.readAsArrayBuffer(files[i]);
  }
}

/**
 * Launch a STOW request per instances.
 */
function launchStowInstances() {
  const fileinput = document.getElementById('fileinput');
  const files = fileinput.files;

  const reqName = 'STOW-RS';
  let numberOfStowed = 0;

  // clear result div
  const div = document.getElementById('result');
  div.innerHTML = '';
  showMessage(`RUNNING ${ reqName
  } (instances) ${files.length} requests...`, 'info');

  // load handler: store data and, when all data is received, launch STOW
  const onload = function (event) {
    // STOW request
    const stowReq = new XMLHttpRequest();
    let message;
    stowReq.addEventListener('load', function (stowEvent) {
      // check
      if (!checkResponseEvent(stowEvent, reqName)) {
        return;
      }
      // show success message
      ++numberOfStowed;
      const progress = `${numberOfStowed}/${files.length}`;
      showProgress(progress);
      if (numberOfStowed === files.length) {
        message = `${reqName} (instances) successful!!`;
        showMessage(message, 'success');
      }
    });
    stowReq.addEventListener('error', getOnLoadError(reqName));

    const rootUrl = document.getElementById('rooturl').value;
    stowReq.open('POST', `${rootUrl}/studies`);
    stowReq.setRequestHeader('Accept', 'application/dicom+json');
    stowReq.setRequestHeader('Content-Type', 'application/dicom');
    const token = getToken();
    if (typeof token !== 'undefined') {
      stowReq.setRequestHeader('Authorization', `Bearer ${token}`);
    }
    stowReq.send(event.target.result);
  };

  // launch data requests
  for (let i = 0; i < files.length; ++i) {
    const reader = new FileReader();
    reader.addEventListener('load', onload);
    reader.readAsArrayBuffer(files[i]);
  }
}

/**
 * Get a common prefix from a list of strings.
 *
 * @param {string[]} values The values to extract the prefix from.
 * @returns {string|undefined} The common prefix.
 */
function getCommonPrefix(values) {
  const size = values.length;
  if (size === 0) {
    return;
  }
  if (size === 1) {
    return values[0];
  }
  // sort
  values.sort();
  // minimum length
  const end = Math.min(values[0].length, values[size - 1].length);
  // common characters between first and last
  let i = 0;
  while (i < end && values[0][i] === values[size - 1][i]) {
    i++;
  }
  // extract prefix
  return values[0].substring(0, i);
}

/**
 * Show the QIDO response as a table.
 */
function qidoResponseToTable() {
  const viewerUrl = '../viewer/viewer.html?input=';

  const table = document.createElement('table');
  table.id = 'series-table';

  // table header
  const header = table.createTHead();
  const trow = header.insertRow(0);
  const insertTCell = function (text, width) {
    const th = document.createElement('th');
    if (typeof width !== 'undefined') {
      th.width = width;
    }
    th.innerHTML = text;
    trow.appendChild(th);
  };
  insertTCell('#', '40px');
  insertTCell('Study');
  insertTCell('Series');
  insertTCell('Modality', '70px');
  insertTCell('Action');

  // table body
  const body = table.createTBody();
  let cell;
  const keys = Object.keys(_studiesJson);
  for (let i = 0; i < keys.length; ++i) {
    const seriesJson = _studiesJson[keys[i]];
    for (let j = 0; j < seriesJson.length; ++j) {
      const serieJson = seriesJson[j];
      const row = body.insertRow();
      // number
      cell = row.insertCell();
      cell.appendChild(document.createTextNode(`${i}-${j}`));
      // study
      cell = row.insertCell();
      const studyUID = serieJson['0020000D'].Value[0];
      cell.title = studyUID;
      cell.appendChild(document.createTextNode(studyUID));

      // series
      cell = row.insertCell();
      const seriesUID = serieJson['0020000E'].Value[0];
      cell.title = seriesUID;
      cell.appendChild(document.createTextNode(seriesUID));
      // modality (mandatory Series return key, guarded for robustness)
      cell = row.insertCell();
      const modalityElem = serieJson['00080060'];
      const modality = typeof modalityElem !== 'undefined'
        ? modalityElem.Value[0]
        : '';
      cell.appendChild(document.createTextNode(modality));
      // action
      cell = row.insertCell();

      const rootUrl = document.getElementById('rooturl').value;
      const seriesUrl = `${ rootUrl
      }/studies/${ studyUID
      }/series/${seriesUID}`;
      const thumbInstanceUID = getThumbInstanceUID(_seriesJson[seriesUID]);
      const thumbUrl = `${ seriesUrl
      }/instances/${ thumbInstanceUID
      }/rendered?viewport=64,64`;

      // multipart link
      const multipartLink = document.createElement('a');
      multipartLink.href = viewerUrl + seriesUrl;
      cell.appendChild(multipartLink);

      // token read once per series row: reused by the cookie handlers and the
      // thumbnail request below
      const token = getToken();

      // store a cookie with accept and token to allow opening in viewer
      // (should be deleted in viewer.js...)
      multipartLink.onclick = function () {
        document.cookie = `accept=${
          encodeURIComponent(
            'multipart/related; type="application/dicom"; transfer-syntax=*;'
          ) }; `;
        if (typeof token !== 'undefined') {
          document.cookie = `access_token=${token}; `;
        }
        document.cookie = 'samesite=strict; ';
      };

      const span = document.createElement('span');
      span.appendChild(document.createTextNode(' '));
      cell.appendChild(span);

      // instances link
      const instancesJson = _seriesJson[seriesUID];
      const instancesUIDs = [];
      for (let k = 0; k < instancesJson.length; ++k) {
        instancesUIDs.push(instancesJson[k]['00080018'].Value[0]);
      }
      const prefix = getCommonPrefix(instancesUIDs);
      let instanceUrl = `${seriesUrl}/instances/${prefix}?`;
      for (let k = 0; k < instancesUIDs.length; ++k) {
        if (k !== 0) {
          instanceUrl += '&';
        }
        instanceUrl += `file=${instancesUIDs[k].substring(prefix.length)}`;
      }
      const instanceLink = document.createElement('a');
      instanceLink.href = `${ viewerUrl +
      encodeURIComponent(instanceUrl)
      }&dwvReplaceMode=void`;
      instanceLink.appendChild(document.createTextNode('instances'));
      cell.appendChild(instanceLink);

      const spanAfter = document.createElement('span');
      spanAfter.appendChild(document.createTextNode(
        ` (${instancesJson.length})`));
      cell.appendChild(spanAfter);

      // store a cookie with accept and token to allow opening in viewer
      // (should be deleted in viewer.js...)
      instanceLink.onclick = function () {
        document.cookie = `accept=${
          encodeURIComponent(
            'multipart/related; type="application/dicom"; transfer-syntax=*;'
          ) }; `;

        if (typeof token !== 'undefined') {
          document.cookie = `access_token=${token}; `;
        }
        document.cookie = 'samesite=strict; ';
      };

      // add thumbnail to link
      // skip non-image series (PR/SR/SEG/RT...): they carry no pixel data, so
      // there is no rendered thumbnail to fetch
      if (isImageModality(modality)) {
        // no default accept in orthanc (?)
        const options = {
          headers: {
            Accept: 'image/png'
          }
        };
        if (typeof token !== 'undefined') {
          options.headers.Authorization = `Bearer ${token}`;
        }

        fetch(thumbUrl, options)
          .then(res => {
            // a failed render must not produce a broken image
            if (!res.ok) {
              throw new Error(`thumbnail error: ${res.status}`);
            }
            return res.blob();
          })
          .then(blob => {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(blob);
            // force width in case viewport option is not supported
            img.width = 64;
            multipartLink.appendChild(img);
          })
          .catch(err => {
            console.warn('Could not load thumbnail', thumbUrl, err);
          });
      }
    }
  }

  const p = document.createElement('p');
  p.style.fontStyle = 'italic';
  p.appendChild(document.createTextNode(
    '(Click a thumbnail to launch the viewer)'
  ));

  const div = document.getElementById('result');
  div.appendChild(table);
  div.appendChild(p);
}

/**
 * Launch a UPS-RS search (PS3.18 11.9) and list the workitems.
 */
async function launchUpsSearch() {
  const div = document.getElementById('result');
  div.innerHTML = '';
  const rootUrl = document.getElementById('rooturl').value;
  const client = new UpsClient({rootUrl, token: getToken()});
  try {
    const items = await client.searchWorkitems({});
    if (items.length === 0) {
      showMessage('UPS-RS: no workitems');
      return;
    }
    for (const item of items) {
      showMessage(`workitem ${item.uid} (${item.state})`, 'info');
    }
  } catch (e) {
    showMessage(`UPS-RS search failed: ${e.message}`, 'error');
  }
}

// retained watch state so a new Watch releases the previous subscription
let _upsClient;
let _upsSubscription;

/**
 * Watch one workitem to a terminal state (11.10 + 11.13, polling fallback).
 */
async function launchUpsWatch() {
  const uid = document.getElementById('upsUid').value;
  if (!uid) {
    showMessage('UPS-RS: enter a workitem UID', 'error');
    return;
  }
  const rootUrl = document.getElementById('rooturl').value;
  if (_upsSubscription) {
    _upsSubscription.close();
    _upsSubscription = null;
  }
  if (!_upsClient) {
    _upsClient = new UpsClient({rootUrl, token: getToken()});
    _upsClient.onWorkitemEvent(function (event) {
      showMessage(`workitem ${event.workitemUid} -> ${event.state}`, 'info');
    });
  }
  try {
    _upsSubscription =
      await _upsClient.subscribe(uid, 'DWVDEMO', {mode: 'auto'});
  } catch (e) {
    showMessage(`UPS-RS watch failed: ${e.message}`, 'error');
  }
}

// ---------------------------------------------

// launch
setup();
