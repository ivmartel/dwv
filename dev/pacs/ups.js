/**
 * UPS-RS client (DICOMweb, PS3.18 section 11).
 *
 * Transport + orchestration only: search / create / retrieve / update /
 * claim / change state / subscribe (with polling fallback) and typed
 * N-EVENT-REPORT dispatch. No pixels, no renderer, no DOM.
 *
 * Dependencies are injectable so the module loads in Node without a browser:
 *   - requestFactory(method, url, {headers, body}) -> Promise<response>
 *   - webSocketFactory(url) -> WebSocket-like object
 * Both default lazily to `globalThis.fetch` / `globalThis.WebSocket`.
 *
 * The DICOM JSON model follows PS3.18 Annex F: attribute keys are 8 UPPERCASE
 * hex digits (PS3.19 A.1.5-2), every element is `{vr, Value:[...]}` and
 * object-valued VRs (SQ, PN) are never flattened.
 */

// --- DICOM JSON tags (PS3.6) ---------------------------------------------
const SOP_INSTANCE_UID = '00080018';
const AFFECTED_SOP_INSTANCE_UID = '00001000'; // command group (0000,1000)
const TRANSACTION_UID = '00081195';
const EVENT_TYPE_ID = '00001002';
const STUDY_INSTANCE_UID = '0020000D';
const SERIES_INSTANCE_UID = '0020000E';
const PROCEDURE_STEP_STATE = '00741000';
const SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE = '00741210';
const PERFORMED_PROCEDURE_SEQUENCE = '00741216';
const REASON_FOR_CANCELLATION = '00741238';
const SCHEDULED_WORKITEM_CODE_SEQUENCE = '00404018';
const INPUT_INFORMATION_SEQUENCE = '00404021';
const OUTPUT_INFORMATION_SEQUENCE = '00404033';

// Content Item Macro (PS3.3 Table 10-2). DICOM JSON attribute keys are
// UPPERCASE eight-digit hex (PS3.19 A.1.5-2 / PS3.18 F.2).
const VALUE_TYPE = '0040A040';
const CONCEPT_NAME_CODE_SEQUENCE = '0040A043';
const NUMERIC_VALUE = '0040A30A';
const TEXT_VALUE = '0040A160';
const CONCEPT_CODE_SEQUENCE = '0040A168';
const DATETIME_VALUE = '0040A120';
const DATE_VALUE = '0040A121';
const TIME_VALUE = '0040A122';
const UID_VALUE = '0040A124';
const PERSON_NAME_VALUE = '0040A123';
const MEASUREMENT_UNITS_CODE_SEQUENCE = '004008EA';

// Code Sequence Macro (PS3.3 Table 8.8-1)
const CODE_VALUE = '00080100';
const CODING_SCHEME_DESIGNATOR = '00080102';
const CODE_MEANING = '00080104';
const LONG_CODE_VALUE = '00080119';

// --- UPS states (PS3.4 CC.2.1) -------------------------------------------
const STATE_SCHEDULED = 'SCHEDULED';
const STATE_IN_PROGRESS = 'IN PROGRESS';
const STATE_COMPLETED = 'COMPLETED';
const STATE_CANCELED = 'CANCELED';
const TERMINAL_STATES = [STATE_COMPLETED, STATE_CANCELED];

// --- Content Item value types (PS3.3 Table 10-2) -------------------------
const KNOWN_VALUE_TYPES = new Set([
  'NUMERIC', 'TEXT', 'CODE', 'DATETIME', 'DATE', 'TIME', 'UIDREF', 'PNAME'
]);

// The dimensionless UCUM unit, used as the mandatory Measurement Units Code
// Sequence for NUMERIC parameters that carry no units (e.g. CLIP_LIMIT).
const UNITLESS_CODE = Object.freeze({
  codeValue: '1',
  codingScheme: 'UCUM',
  codeMeaning: 'no units'
});

const CODE_VALUE_MAX_LENGTH = 16; // SH permits at most 16 characters.

/**
 * A non-2xx DICOMweb response.
 */
export class UpsError extends Error {
  /**
   * @param {number} status The HTTP status (0 for a transport-level failure).
   * @param {string} statusText The status text.
   * @param {string} [body] The response body, when available.
   */
  constructor(status, statusText, body) {
    super(`HTTP ${status}: ${statusText}`);
    this.name = 'UpsError';
    this.status = status;
    this.statusText = statusText;
    this.body = body;
  }
}

// --- DICOM JSON helpers ---------------------------------------------------

/**
 * Read a single-valued string from a DICOM JSON element, or null.
 *
 * @param {object} dataset The DICOM JSON dataset.
 * @param {string} tag The 8 hex digit tag.
 * @returns {string|null} The first value as a string, or null.
 */
function getString(dataset, tag) {
  const el = dataset[tag];
  if (!el || typeof el !== 'object') {
    return null;
  }
  const values = el.Value;
  if (!Array.isArray(values) || values.length === 0) {
    return null;
  }
  const first = values[0];
  if (first && typeof first === 'object') {
    // object-valued VR (e.g. PN) -> best-effort Alphabetic
    return typeof first.Alphabetic === 'string' ? first.Alphabetic : null;
  }
  return String(first);
}

/**
 * Read the first item of a sequence, or null.
 *
 * @param {object} dataset The DICOM JSON dataset.
 * @param {string} tag The 8 hex digit tag of the sequence.
 * @returns {object|null} The first sequence item, or null.
 */
function getFirstItem(dataset, tag) {
  const el = dataset[tag];
  if (!el || typeof el !== 'object') {
    return null;
  }
  const values = el.Value;
  if (!Array.isArray(values) || values.length === 0) {
    return null;
  }
  return typeof values[0] === 'object' ? values[0] : null;
}

/**
 * Mint a UUID-derived SOP Instance UID (PS3.5: `2.25.` + decimal UUID).
 *
 * @returns {string} A new `2.25.` UID.
 */
export function newWorkitemUid() {
  const c = globalThis.crypto;
  if (c && typeof c.getRandomValues === 'function') {
    const a = new Uint32Array(3);
    c.getRandomValues(a);
    const n = (BigInt(a[0]) << 64n) + (BigInt(a[1]) << 32n) + BigInt(a[2]);
    return `2.25.${n}`;
  }
  let hex = '';
  for (let i = 0; i < 3; i += 1) {
    hex += Math.floor(Math.random() * 0x100000000).toString(16).padStart(8, '0');
  }
  return `2.25.${BigInt(`0x${hex}`)}`;
}

// --- Parameter codec ------------------------------------------------------

/**
 * Encode a Code (concept name or CODE value) into a Code Sequence Macro item.
 *
 * Code Value (0008,0100) has VR SH (<=16 chars); a longer identifier uses
 * Long Code Value (0008,0119) with VR UC.
 *
 * @param {object} code {codeValue, codingScheme, codeMeaning}.
 * @returns {object} A Code Sequence Macro item.
 */
function codeToItem(code) {
  const value = code.codeValue;
  const long = value.length > CODE_VALUE_MAX_LENGTH;
  const item = {};
  item[long ? LONG_CODE_VALUE : CODE_VALUE] =
    {vr: long ? 'UC' : 'SH', Value: [value]};
  item[CODING_SCHEME_DESIGNATOR] = {vr: 'SH', Value: [code.codingScheme]};
  item[CODE_MEANING] = {vr: 'LO', Value: [code.codeMeaning || '']};
  return item;
}

/**
 * Decode a Code Sequence Macro item into a Code.
 *
 * @param {object} item The code sequence item.
 * @returns {object} {codeValue, codingScheme, codeMeaning}.
 */
function codeFromItem(item) {
  const value =
    getString(item, CODE_VALUE) ?? getString(item, LONG_CODE_VALUE) ?? '';
  const scheme = getString(item, CODING_SCHEME_DESIGNATOR) ?? '';
  const meaning = getString(item, CODE_MEANING) ?? '';
  return {codeValue: value, codingScheme: scheme, codeMeaning: meaning};
}

/**
 * Assert a Code has non-empty mandatory components (Code Value and Coding
 * Scheme Designator are 1C, Code Meaning is Type 1).
 *
 * @param {object} code {codeValue, codingScheme, codeMeaning}.
 * @throws {UpsError} When a required component is empty.
 */
function assertCode(code) {
  if (!code || typeof code !== 'object' ||
    typeof code.codeValue !== 'string' || code.codeValue.length === 0 ||
    typeof code.codingScheme !== 'string' || code.codingScheme.length === 0 ||
    typeof code.codeMeaning !== 'string' || code.codeMeaning.length === 0) {
    throw new UpsError(0,
      'code requires non-empty codeValue, codingScheme and codeMeaning');
  }
}

/**
 * Assert a NUMERIC value is a valid DICOM Decimal String: 16 bytes maximum,
 * a single value, decimal or exponent syntax, boundary ASCII spaces allowed,
 * embedded spaces rejected.
 *
 * @param {string|number} value The value to validate.
 * @returns {string} The normalised (trimmed) string.
 * @throws {UpsError} When the value is not a valid DS.
 */
function validateNumeric(value) {
  const s = String(value).trim();
  if (s.length === 0 || s.length > 16) {
    throw new UpsError(0, `NUMERIC value out of DS range: ${String(value)}`);
  }
  if (s.includes(' ') || s.includes('\\')) {
    throw new UpsError(0, `NUMERIC value must be a single value: ${String(value)}`);
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)) {
    throw new UpsError(0, `NUMERIC value is not a Decimal String: ${String(value)}`);
  }
  return s;
}

/**
 * Encode one WorkitemParameter into one Content Item (PS3.3 Table 10-2).
 *
 * @param {object} param {conceptName, valueType, value}.
 * @returns {object} A Content Item dataset.
 */
export function encodeParameter(param) {
  const valueType = param.valueType;
  if (!KNOWN_VALUE_TYPES.has(valueType)) {
    throw new UpsError(0, `unknown value type ${valueType}`);
  }
  assertCode(param.conceptName);
  const item = {
    [VALUE_TYPE]: {vr: 'CS', Value: [valueType]},
    [CONCEPT_NAME_CODE_SEQUENCE]: {vr: 'SQ', Value: [codeToItem(param.conceptName)]}
  };
  switch (valueType) {
    case 'CODE':
      assertCode(param.value);
      item[CONCEPT_CODE_SEQUENCE] = {vr: 'SQ', Value: [codeToItem(param.value)]};
      break;
    case 'TEXT':
      item[TEXT_VALUE] = {vr: 'UT', Value: [String(param.value)]};
      break;
    case 'NUMERIC': {
      const s = validateNumeric(param.value);
      item[NUMERIC_VALUE] = {vr: 'DS', Value: [s]};
      // Type 1C for NUMERIC: the units are mandatory. A caller-supplied
      // units code is preserved; a dimensionless value carries UCUM 1.
      const units = param.units && typeof param.units === 'object' &&
        typeof param.units.codeValue === 'string' &&
        param.units.codeValue.length > 0
        ? param.units
        : UNITLESS_CODE;
      item[MEASUREMENT_UNITS_CODE_SEQUENCE] =
        {vr: 'SQ', Value: [codeToItem(units)]};
      break;
    }
    case 'DATETIME':
      item[DATETIME_VALUE] = {vr: 'DT', Value: [String(param.value)]};
      break;
    case 'DATE':
      item[DATE_VALUE] = {vr: 'DA', Value: [String(param.value)]};
      break;
    case 'TIME':
      item[TIME_VALUE] = {vr: 'TM', Value: [String(param.value)]};
      break;
    case 'UIDREF':
      item[UID_VALUE] = {vr: 'UI', Value: [String(param.value)]};
      break;
    case 'PNAME':
      // PS3.18 F.2.1: PN is a person-name object, not a scalar string.
      item[PERSON_NAME_VALUE] = {
        vr: 'PN',
        Value: [{Alphabetic: String(param.value)}]
      };
      break;
    default:
      throw new UpsError(0, `unsupported value type ${valueType}`);
  }
  return item;
}

/**
 * Encode parameters into a Scheduled Processing Parameters Sequence element.
 *
 * @param {Array<object>} params WorkitemParameter list.
 * @returns {object} The (0074,1210) element.
 */
export function encodeParameters(params) {
  return {
    vr: 'SQ',
    Value: params.map((p) => encodeParameter(p))
  };
}

/**
 * Decode one Content Item into a WorkitemParameter, or null when the item
 * has no Value Type.
 *
 * @param {object} item The content item dataset.
 * @returns {object|null} {conceptName, valueType, value}.
 */
function decodeParameter(item) {
  const valueType = getString(item, VALUE_TYPE);
  if (!valueType) {
    return null;
  }
  const nameItem = getFirstItem(item, CONCEPT_NAME_CODE_SEQUENCE) || {};
  const conceptName = codeFromItem(nameItem);
  let value;
  let units;
  switch (valueType) {
    case 'CODE':
      value = codeFromItem(getFirstItem(item, CONCEPT_CODE_SEQUENCE) || {});
      break;
    case 'NUMERIC': {
      const raw = getString(item, NUMERIC_VALUE);
      value = raw === null ? null : Number(raw);
      const unitsItem = getFirstItem(item, MEASUREMENT_UNITS_CODE_SEQUENCE);
      units = unitsItem ? codeFromItem(unitsItem) : undefined;
      break;
    }
    case 'DATETIME':
      value = getString(item, DATETIME_VALUE);
      break;
    case 'DATE':
      value = getString(item, DATE_VALUE);
      break;
    case 'TIME':
      value = getString(item, TIME_VALUE);
      break;
    case 'UIDREF':
      value = getString(item, UID_VALUE);
      break;
    case 'PNAME':
      value = getString(item, PERSON_NAME_VALUE);
      break;
    default:
      value = getString(item, TEXT_VALUE);
  }
  const out = {conceptName, valueType, value};
  if (units && typeof units.codeValue === 'string' &&
    units.codeValue.length > 0) {
    out.units = units;
  }
  return out;
}

/**
 * Decode (0074,1210) from a raw workitem dataset.
 *
 * @param {object} dataset The workitem DICOM JSON dataset.
 * @returns {Array<object>} The decoded WorkitemParameter list.
 */
export function decodeParameters(dataset) {
  const el = dataset[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE];
  if (!el || typeof el !== 'object' || !Array.isArray(el.Value)) {
    return [];
  }
  const out = [];
  for (const item of el.Value) {
    if (item && typeof item === 'object') {
      const param = decodeParameter(item);
      if (param !== null) {
        out.push(param);
      }
    }
  }
  return out;
}

// --- Event parsing --------------------------------------------------------

/**
 * Parse one notification frame into a typed workitem event.
 *
 * The standard shape (PS3.18 11.13) is a DICOM JSON dataset carrying
 * Affected SOP Instance UID (0008,1000) and Procedure Step State (0074,1000).
 * A Clarus envelope (`workitem_uid` / `new_state`) is accepted only as a
 * compatibility path.
 *
 * @param {string|object} payload The frame payload.
 * @returns {object|null} {workitemUid, state, raw}.
 */
export function parseWorkitemEvent(payload) {
  let data;
  try {
    data = typeof payload === 'string' ? JSON.parse(payload) : payload;
  } catch (e) {
    return null;
  }
  if (!data || typeof data !== 'object') {
    return null;
  }
  let uid = getString(data, AFFECTED_SOP_INSTANCE_UID);
  let state = getString(data, PROCEDURE_STEP_STATE);
  if (uid === null) {
    uid = data.workitem_uid; // compatibility envelope
  }
  if (state === null) {
    state = data.new_state; // compatibility envelope
  }
  if (!uid || !state) {
    return null;
  }
  return {workitemUid: String(uid), state: String(state), raw: data};
}

// --- Transport defaults ---------------------------------------------------

function defaultRequestFactory() {
  const fetchImpl = globalThis.fetch;
  if (typeof fetchImpl !== 'function') {
    throw new Error('no transport available: pass a requestFactory');
  }
  return async function request(method, url, opts) {
    const init = {method, headers: opts.headers};
    if (typeof opts.body !== 'undefined') {
      init.body = opts.body;
    }
    const res = await fetchImpl(url, init);
    const headers = {};
    if (typeof res.headers.forEach === 'function') {
      res.headers.forEach((value, key) => {
        headers[key.toLowerCase()] = value;
      });
    }
    const body = await res.text();
    return {status: res.status, statusText: res.statusText, headers, body};
  };
}

function defaultWebSocketFactory(url) {
  if (typeof globalThis.WebSocket !== 'function') {
    throw new Error('no WebSocket available: pass a webSocketFactory');
  }
  return new globalThis.WebSocket(url);
}

// --- Subscription ---------------------------------------------------------

/**
 * A live subscription handle bound to one (workitem, AE) subscription entry.
 * close() releases this holder; the entry is torn down only when its last
 * holder closes it (or the workitem reaches a terminal state). A stale
 * handle never releases a newer entry for the same pair.
 */
export class Subscription {
  /**
   * @param {object} entry The internal subscription entry.
   * @param {UpsClient} owner The owning client.
   */
  constructor(entry, owner) {
    this.workitemUid = entry.uid;
    this.aeTitle = entry.ae;
    this._entry = entry;
    this._owner = owner;
    this._closed = false;
  }

  /**
   * Release this holder.
   */
  close() {
    if (this._closed) {
      return;
    }
    this._closed = true;
    this._owner._releaseEntry(this._entry);
  }
}

// --- UpsClient ------------------------------------------------------------

/**
 * A minimal, dependency-free UPS-RS user agent (requester + watcher).
 */
export class UpsClient {
  /**
   * @param {object} config The client configuration.
   * @param {string} config.rootUrl The DICOMweb service root URL.
   * @param {string} [config.token] An optional bearer token.
   * @param {Function} [config.requestFactory] Test seam for HTTP.
   * @param {Function} [config.webSocketFactory] Test seam for WebSocket.
   * @param {number} [config.pollInterval] Poll interval in ms (default 1000).
   */
  constructor({
    rootUrl,
    token,
    requestFactory,
    webSocketFactory,
    pollInterval = 1000
  }) {
    this._rootUrl = String(rootUrl).replace(/\/+$/, '');
    this._token = token;
    this._requestFactory = requestFactory || defaultRequestFactory();
    this._webSocketFactory = webSocketFactory || defaultWebSocketFactory;
    this._pollInterval = pollInterval;
    this._listeners = new Set();
    // key `${uid}|${ae}` -> live entry {key, uid, ae, mode, posted, count,
    // closed, channel, pollTimer, lastState}
    this._subscriptions = new Map();
    // ae -> {ws, workitems:Set, closing} : one WebSocket per subscriber AE
    // (the channel is /subscribers/{requester}, AE-scoped)
    this._channels = new Map();
    // key -> Promise : in-flight subscribe initialisation
    this._inFlight = new Map();
    // key -> Promise : pending DELETE that must finish before a new POST
    this._deleting = new Map();
    // workitem uid -> Transaction UID the client itself minted on claim
    this._transactionUids = new Map();
  }

  // -- event registry ------------------------------------------------------

  /**
   * Register a typed N-EVENT-REPORT listener.
   *
   * @param {Function} callback Called with {workitemUid, state, raw}.
   * @returns {Function} Unsubscribe function.
   */
  onWorkitemEvent(callback) {
    this._listeners.add(callback);
    return () => {
      this._listeners.delete(callback);
    };
  }

  /**
   * Dispatch an event to every listener; a throwing listener does not break
   * delivery.
   *
   * @param {object} event The typed event.
   */
  _emit(event) {
    for (const cb of this._listeners) {
      try {
        cb(event);
      } catch (e) {
        // listener errors are the caller's concern, never the transport's
      }
    }
  }

  // -- transport -----------------------------------------------------------

  /**
   * Perform one DICOMweb request and return the parsed JSON body (or null
   * for 204). Throws UpsError on any non-2xx status.
   *
   * @param {string} method HTTP method.
   * @param {string} path URL path (relative to rootUrl).
   * @param {object} [options] {query, body, raw}.
   * @returns {Promise<object|null>} Parsed JSON, null, or the raw response.
   */
  async _request(method, path, {query, body, raw} = {}) {
    let url = this._rootUrl + path;
    if (query) {
      const pairs = Object.entries(query)
        .filter(([, v]) => v !== null && v !== undefined)
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
      if (pairs.length) {
        url += `?${pairs.join('&')}`;
      }
    }
    const headers = {Accept: 'application/dicom+json'};
    if (typeof body !== 'undefined') {
      headers['Content-Type'] = 'application/dicom+json';
    }
    if (this._token) {
      headers.Authorization = `Bearer ${this._token}`;
    }
    const bodyText =
      typeof body === 'undefined' ? undefined : JSON.stringify(body);
    const res = await this._requestFactory(method, url, {
      headers,
      body: bodyText
    });
    if (res.status < 200 || res.status >= 300) {
      throw new UpsError(res.status, res.statusText, res.body);
    }
    if (raw) {
      return res;
    }
    if (res.status === 204 || !res.body) {
      return null;
    }
    return JSON.parse(res.body);
  }

  /**
   * Convert a raw workitem dataset into the typed model.
   *
   * @param {object} raw The workitem DICOM JSON dataset.
   * @returns {object} {uid, state, raw, parameters}.
   */
  _toWorkitem(raw) {
    return {
      uid: getString(raw, SOP_INSTANCE_UID) || '',
      state: getString(raw, PROCEDURE_STEP_STATE) || '',
      raw,
      parameters: decodeParameters(raw)
    };
  }

  // -- transactions (PS3.18 section 11) ------------------------------------

  /**
   * Search for workitems (11.9). A 204 is an empty list, never an error.
   *
   * @param {object} [params] Matching keys as attribute keywords.
   * @returns {Promise<Array<object>>} The workitem list.
   */
  async searchWorkitems(params = {}) {
    const body = await this._request('GET', '/workitems', {query: params});
    if (body === null) {
      return []; // 204 No Content
    }
    const items = Array.isArray(body) ? body : [body];
    return items.map((raw) => this._toWorkitem(raw));
  }

  /**
   * Retrieve one workitem (11.5).
   *
   * @param {string} uid The workitem UID.
   * @returns {Promise<object>} The workitem.
   */
  async getWorkitem(uid) {
    const body =
      await this._request('GET', `/workitems/${encodeURIComponent(uid)}`);
    if (body === null) {
      throw new UpsError(404, 'Not Found');
    }
    // F.2.2 object or F.2.1 array of one (dcm4chee emits the array form).
    const dataset = Array.isArray(body) ? body[0] : body;
    if (!dataset || typeof dataset !== 'object') {
      throw new UpsError(404, 'Not Found');
    }
    return this._toWorkitem(dataset);
  }

  /**
   * Create a workitem (11.4): POST /workitems?workitem={uid}.
   *
   * The UID rides in the `workitem` query parameter, never in the body.
   * (0074,1210) and (0074,1216) are Type 2 on Create, so the empty
   * sequences are sent when the caller provides neither.
   *
   * @param {object} workitem The workitem dataset; may carry `.parameters`
   *   (WorkitemParameter list) and/or `.uid`.
   * @returns {Promise<object>} The created workitem.
   */
  async createWorkitem(workitem) {
    const uid = workitem.uid ||
      getString(workitem, SOP_INSTANCE_UID) || newWorkitemUid();
    const body = {};
    for (const [k, v] of Object.entries(workitem)) {
      if (k === 'uid' || k === 'parameters') {
        continue;
      }
      body[k] = v;
    }
    delete body[SOP_INSTANCE_UID]; // the UID is the query parameter
    if (Array.isArray(workitem.parameters) && workitem.parameters.length) {
      body[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE] =
        encodeParameters(workitem.parameters);
    } else if (!body[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE]) {
      body[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE] = {vr: 'SQ', Value: []};
    }
    if (!body[PERFORMED_PROCEDURE_SEQUENCE]) {
      body[PERFORMED_PROCEDURE_SEQUENCE] = {vr: 'SQ', Value: []};
    }
    await this._request('POST', '/workitems', {
      query: {workitem: uid},
      body
    });
    try {
      return await this.getWorkitem(uid);
    } catch (e) {
      // the POST was accepted: surface the UID so a retry does not mint a
      // second workitem
      const err = new UpsError(
        e instanceof UpsError ? e.status : 0,
        `workitem ${uid} created but readback failed`);
      err.workitemUid = uid;
      throw err;
    }
  }

  /**
   * Update a workitem (11.6): POST /workitems/{uid}?TransactionUid={tx}.
   *
   * (0074,1210) is only modifiable while SCHEDULED; a non-SCHEDULED workitem
   * carries its Transaction UID on the query and in the data set.
   *
   * @param {string} uid The workitem UID.
   * @param {object} patch Attributes to modify; `.parameters` is packed.
   * @returns {Promise<object>} The updated workitem.
   */
  async updateWorkitem(uid, patch) {
    const current = await this.getWorkitem(uid);
    let txUid = null;
    if (current.state !== STATE_SCHEDULED) {
      txUid = getString(current.raw, TRANSACTION_UID) ||
        this._transactionUids.get(uid) || null;
    }
    const body = {};
    for (const [k, v] of Object.entries(patch)) {
      if (k === 'parameters') {
        continue;
      }
      body[k] = v;
    }
    if (Array.isArray(patch.parameters)) {
      body[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE] =
        encodeParameters(patch.parameters);
    }
    if (txUid) {
      body[TRANSACTION_UID] = {vr: 'UI', Value: [txUid]};
    }
    await this._request('POST', `/workitems/${encodeURIComponent(uid)}`, {
      query: txUid ? {TransactionUid: txUid} : undefined,
      body
    });
    return this.getWorkitem(uid);
  }

  /**
   * Claim a workitem: transition to IN PROGRESS.
   *
   * @param {string} uid The workitem UID.
   * @returns {Promise<object>} The updated workitem.
   */
  claim(uid) {
    return this.changeState(uid, STATE_IN_PROGRESS);
  }

  /**
   * Change the workitem state (11.7): PUT /workitems/{uid}/state.
   *
   * A claim (IN PROGRESS) installs a new Transaction UID, which is retained
   * for later updates. CANCELED carries Reason For Cancellation (0074,1238).
   *
   * @param {string} uid The workitem UID.
   * @param {string} state The target Procedure Step State.
   * @param {string} [txUid] An explicit Transaction UID.
   * @param {string} [reason] Cancellation reason (CANCELED only).
   * @returns {Promise<object>} The updated workitem.
   */
  async changeState(uid, state, txUid, reason) {
    const current = await this.getWorkitem(uid);
    let tx = txUid || getString(current.raw, TRANSACTION_UID) ||
      this._transactionUids.get(uid) || null;
    let minted = false;
    if (state === STATE_IN_PROGRESS && !tx) {
      tx = newWorkitemUid();
      minted = true;
    }
    if (minted) {
      // a claim installs a new lock; retain it before the write so an
      // ambiguous claim failure still leaves the UID recoverable
      this._transactionUids.set(uid, tx);
    }

    // Reason For Cancellation is not part of the 11.7 state payload
    // (Procedure Step State + Transaction UID): PS3.4 sets it through N-SET
    // before the state change.
    if (state === STATE_CANCELED && reason) {
      if (tx) {
        await this.updateWorkitem(uid, {
          [REASON_FOR_CANCELLATION]: {vr: 'LT', Value: [reason]}
        });
      }
      // without a lock (SCHEDULED) the reason is not N-SET-able; a
      // reason-bearing cancellation of a queued task is 11.8, out of scope
    }

    const body = {
      [PROCEDURE_STEP_STATE]: {vr: 'CS', Value: [state]}
    };
    if (tx) {
      body[TRANSACTION_UID] = {vr: 'UI', Value: [tx]};
    }
    await this._request('PUT', `/workitems/${encodeURIComponent(uid)}/state`, {
      body
    });
    if (!minted && tx) {
      // persist a caller-supplied UID only once the transition succeeded
      this._transactionUids.set(uid, tx);
    }
    try {
      return await this.getWorkitem(uid);
    } catch (e) {
      if (TERMINAL_STATES.includes(state) &&
        e instanceof UpsError && (e.status === 404 || e.status === 410)) {
        // the terminal transition succeeded but the origin dropped the
        // workitem: return a minimal result preserving the transition
        return {uid, state, raw: {}, parameters: []};
      }
      throw e;
    }
  }

  // -- subscription --------------------------------------------------------

  /**
   * Subscribe to workitem state changes (11.10 + 11.13), with a polling
   * fallback. dcm4chee-arc answers the Subscribe POST with 201 yet has no
   * WebSocket server, so a 201 never proves the channel is up.
   *
   * mode: 'auto' (default, WebSocket with poll fallback) | 'websocket' |
   *       'poll'.
   *
   * @param {string} uid The workitem UID.
   * @param {string} ae The subscriber AE title.
   * @param {object} [options] {mode, pollInterval}.
   * @returns {Promise<Subscription>} A live subscription handle.
   */
  async subscribe(uid, ae, options = {}) {
    const mode = options.mode || 'auto';
    const pollInterval = options.pollInterval || this._pollInterval;
    const key = `${uid}|${ae}`;

    const existing = this._subscriptions.get(key);
    if (existing && !existing.closed) {
      existing.count += 1;
      return new Subscription(existing, this);
    }

    // reserve before the first await: two concurrent subscribes must not
    // both pass the live-entry check and create two channels
    const inFlight = this._inFlight.get(key);
    if (inFlight) {
      await inFlight;
      const entry = this._subscriptions.get(key);
      if (entry && !entry.closed) {
        entry.count += 1;
        return new Subscription(entry, this);
      }
    }

    const entry = {
      key, uid, ae, mode, posted: false, count: 1, closed: false,
      channel: null, pollTimer: null, lastState: null
    };
    const init = this._initEntry(entry, pollInterval).finally(() => {
      this._inFlight.delete(key);
    });
    this._inFlight.set(key, init);
    await init;
    this._subscriptions.set(key, entry);
    return new Subscription(entry, this);
  }

  /**
   * Initialise one subscription entry: POST the subscription (11.10), open
   * the AE-scoped channel at its Content-Location, or fall back to polling.
   *
   * @param {object} entry The subscription entry.
   * @param {number} pollInterval The poll interval in ms.
   */
  async _initEntry(entry, pollInterval) {
    // a pending DELETE for this pair must finish before a new POST, else the
    // DELETE can remove the replacement subscription server-side
    const pendingDelete = this._deleting.get(entry.key);
    if (pendingDelete) {
      await pendingDelete;
    }

    let location = null;
    if (entry.mode !== 'poll') {
      try {
        const res = await this._request('POST',
          `/workitems/${encodeURIComponent(entry.uid)}/subscribers/` +
            encodeURIComponent(entry.ae), {raw: true});
        entry.posted = true;
        location = (res.headers['content-location'] || '').trim();
        if (!location) {
          // standard channel target (8.10.4), independent of the optional
          // Content-Location header
          location = `${this._rootUrl}/subscribers/` +
            encodeURIComponent(entry.ae);
        }
      } catch (e) {
        if (entry.mode === 'websocket') {
          throw e;
        }
      }
    }

    if (location) {
      try {
        entry.channel =
          await this._acquireChannel(entry.ae, entry.uid, location);
        return;
      } catch (e) {
        // keep the DELETE tracked for replacement-POST ordering, but start
        // polling without waiting for it
        this._deleteSubscription(entry.uid, entry.ae);
        entry.posted = false;
        if (entry.mode === 'websocket') {
          throw e;
        }
      }
    } else if (entry.mode === 'websocket') {
      throw new UpsError(0, 'no subscription channel for ' + entry.uid);
    }

    this._schedulePoll(entry, pollInterval);
  }

  /**
   * Get (or open) the per-AE WebSocket channel. The channel is AE-scoped
   * (/subscribers/{requester}), so one WebSocket serves every workitem
   * subscribed under the same AE title.
   *
   * @param {string} ae The subscriber AE title.
   * @param {string} uid The workitem UID joining the channel.
   * @param {string} location The Content-Location returned by 11.10.
   * @returns {Promise<object>} The channel.
   */
  async _acquireChannel(ae, uid, location) {
    let channel = this._channels.get(ae);
    if (!channel || channel.closing) {
      channel = {
        ae, ws: null, workitems: new Set(), closing: false, opening: null
      };
      this._channels.set(ae, channel); // reserve before the async open
      channel.opening = this._openChannel(ae, location, channel);
    }
    try {
      // every member awaits the same open attempt
      await channel.opening;
    } catch (e) {
      this._channels.delete(ae);
      throw e;
    }
    channel.workitems.add(uid);
    return channel;
  }

  /**
   * Open the event channel at the response Content-Location (11.13), never
   * by rebuilding the URL.
   *
   * @param {string} ae The subscriber AE title the channel serves.
   * @param {string} location The Content-Location returned by 11.10.
   * @returns {Promise<object>} The open WebSocket-like object.
   */
  _openChannel(ae, location, channel) {
    return new Promise((resolve, reject) => {
      let ws;
      try {
        ws = this._webSocketFactory(location);
      } catch (e) {
        reject(e);
        return;
      }
      let opened = false;
      ws.onopen = () => {
        opened = true;
        channel.ws = ws;
        ws.onmessage = (ev) => {
          this._onFrame(ae, ev);
        };
        resolve(ws);
      };
      ws.onerror = () => {
        if (!opened) {
          reject(new UpsError(0, 'websocket open failed'));
        }
      };
      ws.onclose = () => {
        this._onChannelClose(ae, channel);
      };
    });
  }

  /**
   * Handle one WebSocket frame: parse, route to the subscribed workitem on
   * this AE, emit, and auto-stop on a terminal state.
   *
   * @param {string} ae The subscriber AE title.
   * @param {object} ev The message event.
   */
  _onFrame(ae, ev) {
    const event = parseWorkitemEvent(ev.data);
    if (!event) {
      return;
    }
    const entry = this._subscriptions.get(`${event.workitemUid}|${ae}`);
    if (!entry || entry.closed) {
      return; // no subscriber for this workitem on this AE
    }
    this._emit(event);
    if (TERMINAL_STATES.includes(event.state)) {
      this._teardown(entry);
    }
  }

  /**
   * Handle an unexpected channel close: fall back to polling for auto-mode
   * entries, tear down websocket-only entries.
   *
   * @param {string} ae The subscriber AE title.
   */
  _onChannelClose(ae, channel) {
    if (this._channels.get(ae) !== channel || channel.closing) {
      return; // stale close from a replaced socket, or intentional teardown
    }
    this._channels.delete(ae);
    const entries = [];
    for (const uid of channel.workitems) {
      const entry = this._subscriptions.get(`${uid}|${ae}`);
      if (entry && !entry.closed) {
        entries.push(entry);
      }
    }
    for (const entry of entries) {
      entry.channel = null;
      if (entry.mode === 'auto') {
        this._schedulePoll(entry, this._pollInterval);
      } else {
        this._teardown(entry);
      }
    }
  }

  /**
   * Schedule the next polling tick; a tick is chained, never overlapped.
   *
   * @param {object} entry The subscription entry.
   * @param {number} pollInterval The poll interval in ms.
   */
  _schedulePoll(entry, pollInterval) {
    const tick = async () => {
      if (entry.closed) {
        return;
      }
      await this._pollOnce(entry);
      if (!entry.closed) {
        entry.pollTimer = setTimeout(tick, pollInterval);
      }
    };
    entry.pollTimer = setTimeout(tick, pollInterval);
  }

  /**
   * One polling tick: GET the workitem, diff the state, emit on change and
   * stop on a terminal state.
   *
   * @param {object} entry The subscription entry.
   */
  async _pollOnce(entry) {
    let workitem;
    try {
      workitem = await this.getWorkitem(entry.uid);
    } catch (e) {
      if (e instanceof UpsError && (e.status === 404 || e.status === 410)) {
        // the origin no longer has the workitem: end the watch
        this._teardown(entry);
      }
      return; // otherwise transient: keep polling
    }
    // ownership recheck: a pending GET must not emit for a replaced entry
    if (this._subscriptions.get(entry.key) !== entry || entry.closed) {
      return;
    }
    if (workitem.state !== entry.lastState) {
      entry.lastState = workitem.state;
      this._emit({
        workitemUid: entry.uid,
        state: workitem.state,
        raw: workitem.raw
      });
    }
    if (TERMINAL_STATES.includes(workitem.state)) {
      this._teardown(entry);
    }
  }

  /**
   * Tear down one subscription entry: stop polling, leave the shared AE
   * channel (closing it when it serves no more workitems), and best-effort
   * DELETE the server-side subscription.
   *
   * @param {object} entry The subscription entry.
   */
  _teardown(entry) {
    if (entry.closed) {
      return;
    }
    entry.closed = true;
    this._subscriptions.delete(entry.key);
    if (entry.pollTimer) {
      clearTimeout(entry.pollTimer);
      entry.pollTimer = null;
    }
    if (entry.channel) {
      entry.channel.workitems.delete(entry.uid);
      if (entry.channel.workitems.size === 0) {
        this._closeChannel(entry.channel);
      }
    }
    if (entry.posted) {
      this._deleteSubscription(entry.uid, entry.ae);
    }
  }

  /**
   * Release one holder of the shared subscription entry; tear down only when
   * the last holder closes. A stale handle releases only its own entry.
   *
   * @param {object} entry The subscription entry.
   */
  _releaseEntry(entry) {
    if (entry.closed) {
      return;
    }
    entry.count -= 1;
    if (entry.count <= 0) {
      this._teardown(entry);
    }
  }

  /**
   * Close a shared AE channel.
   *
   * @param {object} channel The channel.
   */
  _closeChannel(channel) {
    if (channel.closing) {
      return;
    }
    channel.closing = true;
    this._channels.delete(channel.ae);
    if (channel.ws) {
      try {
        channel.ws.close();
      } catch (e) {
        // best-effort
      }
    }
  }

  /**
   * Best-effort DELETE of the subscription (11.11), serialized per pair so a
   * replacement POST never races an earlier DELETE server-side.
   *
   * @param {string} uid The workitem UID.
   * @param {string} ae The subscriber AE title.
   * @returns {Promise<void>} The in-flight (or pending) DELETE.
   */
  _deleteSubscription(uid, ae) {
    const key = `${uid}|${ae}`;
    let pending = this._deleting.get(key);
    if (!pending) {
      pending = this._request('DELETE',
        `/workitems/${encodeURIComponent(uid)}/subscribers/` +
          encodeURIComponent(ae), {raw: true})
        .catch(() => {
          // unsubscribe is best-effort; the origin de-duplicates by
          // (workitem, AE)
        })
        .finally(() => {
          this._deleting.delete(key);
        });
      this._deleting.set(key, pending);
    }
    return pending;
  }
}
