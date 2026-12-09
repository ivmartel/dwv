import {describe, test, assert} from 'vitest';
import {
  UpsClient,
  UpsError,
  Subscription,
  newWorkitemUid,
  parseWorkitemEvent,
  encodeParameter,
  encodeParameters,
  decodeParameters
} from '../../dev/pacs/ups.js';

/**
 * Tests for the 'dev/pacs/ups.js' file (UPS-RS client, PS3.18 section 11).
 *
 * The HTTP and WebSocket layers are injected, so no network is touched: the
 * requestFactory records every call and returns scripted responses, and the
 * WebSocket factory returns a hand-controlled mock.
 */
/** @module tests/pacs */

const SOP_INSTANCE_UID = '00080018';
const PROCEDURE_STEP_STATE = '00741000';
const SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE = '00741210';
const PERFORMED_PROCEDURE_SEQUENCE = '00741216';
const TRANSACTION_UID = '00081195';
const REASON_FOR_CANCELLATION = '00741238';

/**
 * A minimal workitem dataset.
 *
 * @param {string} uid The workitem UID.
 * @param {string} state The Procedure Step State.
 * @returns {object} A DICOM JSON dataset.
 */
function workitem(uid, state) {
  return {
    [SOP_INSTANCE_UID]: {vr: 'UI', Value: [uid]},
    [PROCEDURE_STEP_STATE]: {vr: 'CS', Value: [state]}
  };
}

/**
 * Build a scripted transport and its call log.
 *
 * @param {Array<object>} responses Response objects, consumed in order.
 * @returns {object} {calls, factory}.
 */
function makeTransport(responses) {
  const calls = [];
  const factory = async (method, url, opts) => {
    calls.push({method, url, opts});
    const res = responses.shift();
    if (!res) {
      throw new Error('no more scripted responses');
    }
    return res;
  };
  return {calls, factory};
}

/**
 * A hand-controlled WebSocket mock.
 *
 * @returns {object} The mock, with open()/receive()/fail()/close().
 */
function makeWebSocket() {
  const ws = {
    url: null,
    closed: false,
    onopen: null,
    onmessage: null,
    onerror: null,
    onclose: null,
    open() {
      if (this.onopen) {
        this.onopen();
      }
    },
    receive(data) {
      if (this.onmessage) {
        this.onmessage({data});
      }
    },
    fail() {
      if (this.onerror) {
        this.onerror();
      }
    },
    close() {
      this.closed = true;
      if (this.onclose) {
        this.onclose();
      }
    }
  };
  return ws;
}

/**
 * Flush pending microtasks and one macrotask, so a subscribe() that is
 * waiting on the injected transport reaches the WebSocket open step.
 *
 * @returns {Promise<void>} A promise that resolves after the flush.
 */
function flush() {
  return new Promise((resolve) => {
    setImmediate(resolve);
  });
}

/**
 * A NUMERIC parameter (CLIP_LIMIT) with no units.
 *
 * @param {number|string} value The numeric value.
 * @returns {object} A WorkitemParameter.
 */
function clipLimit(value) {
  return {
    conceptName: {
      codeValue: 'CLIP_LIMIT',
      codingScheme: '99CLARUS',
      codeMeaning: 'Clip limit'
    },
    valueType: 'NUMERIC',
    value
  };
}

describe('ups', () => {
  describe('searchWorkitems', () => {
    test('a 204 is an empty list, never JSON.parse of an empty body',
      async () => {
        const t = makeTransport([
          {status: 204, statusText: 'No Content', headers: {}, body: ''}
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory
        });
        const items = await client.searchWorkitems({});
        assert.deepEqual(items, [], '204 -> []');
        assert.equal(t.calls[0].method, 'GET', 'search is GET');
        assert.ok(t.calls[0].url.endsWith('/workitems'), 'search URL');
      });

    test('a 200 array maps every row to a typed workitem', async () => {
      const t = makeTransport([
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify([workitem('2.25.1', 'SCHEDULED')])
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      const items = await client.searchWorkitems({});
      assert.equal(items.length, 1, 'one item');
      assert.equal(items[0].uid, '2.25.1', 'uid decoded');
      assert.equal(items[0].state, 'SCHEDULED', 'state decoded');
    });

    test('a single object response is wrapped, not treated as an array',
      async () => {
        const t = makeTransport([
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify(workitem('2.25.1', 'IN PROGRESS'))
          }
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory
        });
        const items = await client.searchWorkitems({});
        assert.equal(items.length, 1, 'single object wrapped');
      });
  });

  describe('getWorkitem', () => {
    test('a 404 throws UpsError', async () => {
      const t = makeTransport([
        {status: 404, statusText: 'Not Found', headers: {}, body: ''}
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      try {
        await client.getWorkitem('2.25.missing');
        assert.ok(false, 'should have thrown');
      } catch (e) {
        assert.ok(e instanceof UpsError, 'typed error');
        assert.equal(e.status, 404, 'status preserved');
      }
    });

    test('decodes parameters from the raw dataset', async () => {
      const raw = workitem('2.25.1', 'SCHEDULED');
      raw[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE] = {
        vr: 'SQ',
        Value: [{
          '0040A040': {vr: 'CS', Value: ['TEXT']},
          '0040A043': {
            vr: 'SQ',
            Value: [{
              '00080100': {vr: 'SH', Value: ['MODE']},
              '00080102': {vr: 'SH', Value: ['99CLARUS']},
              '00080104': {vr: 'LO', Value: ['Mode']}
            }]
          },
          '0040A160': {vr: 'UT', Value: ['fast']}
        }]
      };
      const t = makeTransport([
        {status: 200, statusText: 'OK', headers: {}, body: JSON.stringify(raw)}
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      const item = await client.getWorkitem('2.25.1');
      assert.equal(item.parameters.length, 1, 'one parameter');
      assert.equal(item.parameters[0].conceptName.codeValue, 'MODE',
        'name decoded');
      assert.equal(item.parameters[0].valueType, 'TEXT', 'type decoded');
      assert.equal(item.parameters[0].value, 'fast', 'value decoded');
    });

    test('unwraps an array of one (dcm4chee emits the array form)',
      async () => {
        const t = makeTransport([
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify([workitem('2.25.1', 'SCHEDULED')])
          }
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory
        });
        const item = await client.getWorkitem('2.25.1');
        assert.equal(item.uid, '2.25.1', 'uid from array of one');
        assert.equal(item.state, 'SCHEDULED', 'state from array of one');
      });
  });

  describe('createWorkitem', () => {
    test('POSTs to /workitems?workitem= with the Type 2 empty sequences',
      async () => {
        const t = makeTransport([
          {
            status: 201,
            statusText: 'Created',
            headers: {location: '/workitems/2.25.9'},
            body: ''
          },
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify(workitem('2.25.9', 'SCHEDULED'))
          }
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory
        });
        const created = await client.createWorkitem({uid: '2.25.9'});
        assert.equal(created.uid, '2.25.9', 'created workitem read back');

        const call = t.calls[0];
        assert.equal(call.method, 'POST', 'create is POST');
        assert.ok(call.url.includes('/workitems?workitem=2.25.9'),
          'uid rides in the query');
        const body = JSON.parse(call.opts.body);
        assert.deepEqual(body[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE],
          {vr: 'SQ', Value: []}, 'empty params sequence kept (Type 2)');
        assert.deepEqual(body[PERFORMED_PROCEDURE_SEQUENCE],
          {vr: 'SQ', Value: []}, 'performed sequence created empty (Type 2)');
        assert.equal(body[SOP_INSTANCE_UID], undefined,
          'UID is not in the body');
      });

    test('packs parameters and units for NUMERIC values', async () => {
      const t = makeTransport([
        {
          status: 201,
          statusText: 'Created',
          headers: {location: '/workitems/2.25.9'},
          body: ''
        },
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(workitem('2.25.9', 'SCHEDULED'))
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      await client.createWorkitem({
        uid: '2.25.9',
        parameters: [clipLimit(2.0)]
      });
      const body = JSON.parse(t.calls[0].opts.body);
      const seq = body[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE];
      assert.equal(seq.Value.length, 1, 'one content item');
      const item = seq.Value[0];
      assert.equal(item['0040A30A'].Value[0], '2', 'numeric value');
      assert.ok(item['004008EA'], 'measurement units present (Type 1C)');
      assert.equal(item['004008EA'].Value[0]['00080100'].Value[0], '1',
        'unitless UCUM code');
      assert.equal(item['004008EA'].Value[0]['00080102'].Value[0], 'UCUM',
        'unitless scheme');
    });

    test('exposes the created UID when the readback fails', async () => {
      const t = makeTransport([
        {
          status: 201,
          statusText: 'Created',
          headers: {location: '/workitems/2.25.9'},
          body: ''
        },
        {status: 404, statusText: 'Not Found', headers: {}, body: ''}
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      try {
        await client.createWorkitem({uid: '2.25.9'});
        assert.ok(false, 'should have thrown');
      } catch (e) {
        assert.ok(e instanceof UpsError, 'typed error');
        assert.equal(e.workitemUid, '2.25.9', 'created UID surfaced');
      }
    });
  });

  describe('updateWorkitem', () => {
    test('uses POST and omits Transaction UID while SCHEDULED', async () => {
      const t = makeTransport([
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(workitem('2.25.1', 'SCHEDULED'))
        },
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(workitem('2.25.1', 'SCHEDULED'))
        },
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(workitem('2.25.1', 'SCHEDULED'))
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      await client.updateWorkitem('2.25.1', {parameters: [clipLimit(3.0)]});
      const call = t.calls[1];
      assert.equal(call.method, 'POST', 'update is POST (11.6), not PUT');
      assert.ok(call.url.includes('/workitems/2.25.1'),
        'update URL');
      assert.ok(!call.url.includes('TransactionUid'),
        'no Transaction UID while SCHEDULED');
    });

    test('carries the Transaction UID once IN PROGRESS', async () => {
      const inProgress = workitem('2.25.1', 'IN PROGRESS');
      inProgress[TRANSACTION_UID] = {vr: 'UI', Value: ['2.25.tx']};
      const t = makeTransport([
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(inProgress)
        },
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(inProgress)
        },
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(inProgress)
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      await client.updateWorkitem('2.25.1', {'00741204': {
        vr: 'LO',
        Value: ['new label']
      }});
      const call = t.calls[1];
      assert.ok(call.url.includes('TransactionUid=2.25.tx'),
        'Transaction UID on the query');
      const body = JSON.parse(call.opts.body);
      assert.equal(body[TRANSACTION_UID].Value[0], '2.25.tx',
        'Transaction UID in the data set');
    });
  });

  describe('changeState', () => {
    test('claim installs and retains a Transaction UID', async () => {
      const scheduled = workitem('2.25.1', 'SCHEDULED');
      const claimed = workitem('2.25.1', 'IN PROGRESS');
      claimed[TRANSACTION_UID] = {vr: 'UI', Value: ['2.25.minted']};
      const t = makeTransport([
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(scheduled)
        },
        {status: 200, statusText: 'OK', headers: {}, body: ''},
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(claimed)
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      const out = await client.claim('2.25.1');
      assert.equal(out.state, 'IN PROGRESS', 'claimed');

      const call = t.calls[1];
      assert.equal(call.method, 'PUT', 'state change is PUT');
      assert.ok(call.url.includes('/workitems/2.25.1/state'),
        'state URL');
      const body = JSON.parse(call.opts.body);
      assert.equal(body[PROCEDURE_STEP_STATE].Value[0], 'IN PROGRESS',
        'state sent');
      assert.ok(body[TRANSACTION_UID], 'claim mints a Transaction UID');
    });

    test('sends the reason via N-SET, not in the state PUT', async () => {
      const inProgress = workitem('2.25.1', 'IN PROGRESS');
      inProgress[TRANSACTION_UID] = {vr: 'UI', Value: ['2.25.tx']};
      const canceled = workitem('2.25.1', 'CANCELED');
      const t = makeTransport([
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(inProgress)
        },
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(inProgress)
        },
        {status: 200, statusText: 'OK', headers: {}, body: ''},
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(inProgress)
        },
        {status: 200, statusText: 'OK', headers: {}, body: ''},
        {
          status: 200,
          statusText: 'OK',
          headers: {},
          body: JSON.stringify(canceled)
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory
      });
      await client.changeState('2.25.1', 'CANCELED', null, 'user asked');
      const nset = JSON.parse(t.calls[2].opts.body);
      assert.equal(nset[REASON_FOR_CANCELLATION].Value[0], 'user asked',
        'reason sent via N-SET');
      const put = JSON.parse(t.calls[4].opts.body);
      assert.equal(put[REASON_FOR_CANCELLATION], undefined,
        'reason absent from the state PUT');
    });

    test('preserves a terminal transition when the readback is gone',
      async () => {
        const inProgress = workitem('2.25.1', 'IN PROGRESS');
        inProgress[TRANSACTION_UID] = {vr: 'UI', Value: ['2.25.tx']};
        const t = makeTransport([
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify(inProgress)
          },
          {status: 200, statusText: 'OK', headers: {}, body: ''},
          {status: 404, statusText: 'Not Found', headers: {}, body: ''}
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory
        });
        const out = await client.changeState('2.25.1', 'COMPLETED');
        assert.equal(out.state, 'COMPLETED', 'transition preserved');
        assert.equal(out.uid, '2.25.1', 'uid preserved');
      });
  });

  describe('subscribe', () => {
    test('opens the channel at the response Content-Location', async () => {
      const ws = makeWebSocket();
      const t = makeTransport([
        {
          status: 201,
          statusText: 'Created',
          headers: {'content-location': 'wss://example/ws/42'},
          body: ''
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory,
        webSocketFactory: (url) => {
          ws.url = url;
          return ws;
        }
      });
      const p = client.subscribe('2.25.1', 'REQ_AE', {mode: 'websocket'});
      await flush();
      ws.open();
      const sub = await p;
      assert.ok(sub instanceof Subscription, 'subscription handle');
      assert.equal(ws.url, 'wss://example/ws/42',
        'channel opened at Content-Location, not a rebuilt URL');
      assert.equal(t.calls[0].method, 'POST', 'subscription is POST');
      assert.ok(t.calls[0].url.includes('/subscribers/REQ_AE'),
        'subscribe URL carries the AE title');
    });

    test('opens the standard channel when Content-Location is absent',
      async () => {
        const ws = makeWebSocket();
        const t = makeTransport([
          {status: 201, statusText: 'Created', headers: {}, body: ''}
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory,
          webSocketFactory: (url) => {
            ws.url = url;
            return ws;
          }
        });
        const p = client.subscribe('2.25.1', 'REQ_AE', {mode: 'websocket'});
        await flush();
        ws.open();
        await p;
        assert.equal(ws.url, 'http://example/dicomweb/subscribers/REQ_AE',
          'standard /subscribers/{requester} target used');
      });

    test('stops polling when the origin reports the workitem gone',
      async () => {
        const t = makeTransport([
          {status: 410, statusText: 'Gone', headers: {}, body: ''}
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory,
          pollInterval: 10
        });
        await client.subscribe('2.25.1', 'REQ_AE', {mode: 'poll'});
        await new Promise((resolve) => {
          setTimeout(resolve, 30);
        });
        assert.equal(client._subscriptions.size, 0, 'watch ended on 410');
      });

    test('emits only events for the subscribed workitem and stops on terminal',
      async () => {
        const ws = makeWebSocket();
        const t = makeTransport([
          {
            status: 201,
            statusText: 'Created',
            headers: {'content-location': 'wss://example/ws/42'},
            body: ''
          }
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory,
          webSocketFactory: () => ws
        });
        const events = [];
        client.onWorkitemEvent((e) => events.push(e));
        const p = client.subscribe('2.25.1', 'REQ_AE', {mode: 'websocket'});
        await flush();
        ws.open();
        await p;

        // foreign workitem: dropped
        ws.receive(JSON.stringify({
          '00001000': {vr: 'UI', Value: ['2.25.other']},
          '00741000': {vr: 'CS', Value: ['IN PROGRESS']}
        }));
        assert.equal(events.length, 0, 'foreign event dropped');

        // own workitem, terminal state
        ws.receive(JSON.stringify({
          '00001000': {vr: 'UI', Value: ['2.25.1']},
          '00741000': {vr: 'CS', Value: ['COMPLETED']}
        }));
        assert.equal(events.length, 1, 'own event emitted');
        assert.equal(events[0].state, 'COMPLETED', 'typed state');
        assert.ok(ws.closed, 'channel closed on terminal state');
      });

    test('falls back to polling when the channel cannot be opened',
      async () => {
        const ws = makeWebSocket();
        const t = makeTransport([
          {
            status: 201,
            statusText: 'Created',
            headers: {'content-location': 'wss://example/ws/42'},
            body: ''
          },
          // best-effort DELETE of the failed subscription
          {status: 204, statusText: 'No Content', headers: {}, body: ''},
          // poll: first read SCHEDULED, second read COMPLETED
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify(workitem('2.25.1', 'SCHEDULED'))
          },
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify(workitem('2.25.1', 'COMPLETED'))
          }
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory,
          webSocketFactory: () => ws,
          pollInterval: 10
        });
        const events = [];
        client.onWorkitemEvent((e) => events.push(e));
        const p = client.subscribe('2.25.1', 'REQ_AE', {mode: 'auto'});
        await flush();
        ws.fail(); // channel open fails -> DELETE -> poll
        const sub = await p;
        assert.ok(sub instanceof Subscription, 'poll subscription');

        await new Promise((resolve) => {
          setTimeout(resolve, 40);
        });
        assert.ok(events.some((e) => e.state === 'COMPLETED'),
          'terminal state reached by polling');
      });

    test('onWorkitemEvent returns an unsubscribe function', () => {
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: async () => ({
          status: 204,
          statusText: '',
          headers: {},
          body: ''
        })
      });
      const events = [];
      const off = client.onWorkitemEvent((e) => events.push(e));
      off();
      client._emit({workitemUid: '2.25.1', state: 'COMPLETED', raw: {}});
      assert.equal(events.length, 0, 'unsubscribed listener is not called');
    });

    test('shares one channel per AE and routes by workitem UID', async () => {
      const ws = makeWebSocket();
      const opened = [];
      const t = makeTransport([
        {
          status: 201,
          statusText: 'Created',
          headers: {'content-location': 'wss://example/ws/42'},
          body: ''
        },
        {
          status: 201,
          statusText: 'Created',
          headers: {'content-location': 'wss://example/ws/42'},
          body: ''
        }
      ]);
      const client = new UpsClient({
        rootUrl: 'http://example/dicomweb',
        requestFactory: t.factory,
        webSocketFactory: (url) => {
          opened.push(url);
          return ws;
        }
      });
      const events = [];
      client.onWorkitemEvent((e) => events.push(e));

      const p1 = client.subscribe('2.25.1', 'REQ_AE', {mode: 'websocket'});
      await flush();
      ws.open();
      await p1;
      await client.subscribe('2.25.2', 'REQ_AE', {mode: 'websocket'});
      assert.equal(opened.length, 1, 'one WebSocket per AE');

      ws.receive(JSON.stringify({
        '00001000': {vr: 'UI', Value: ['2.25.2']},
        '00741000': {vr: 'CS', Value: ['COMPLETED']}
      }));
      assert.equal(events.length, 1, 'event delivered');
      assert.equal(events[0].workitemUid, '2.25.2', 'routed by UID');
      assert.ok(!ws.closed, 'channel stays open for the other workitem');
    });

    test('falls back to polling after an unexpected channel close',
      async () => {
        const ws = makeWebSocket();
        const t = makeTransport([
          {
            status: 201,
            statusText: 'Created',
            headers: {'content-location': 'wss://example/ws/42'},
            body: ''
          },
          {
            status: 200,
            statusText: 'OK',
            headers: {},
            body: JSON.stringify(workitem('2.25.1', 'COMPLETED'))
          }
        ]);
        const client = new UpsClient({
          rootUrl: 'http://example/dicomweb',
          requestFactory: t.factory,
          webSocketFactory: () => ws,
          pollInterval: 10
        });
        const events = [];
        client.onWorkitemEvent((e) => events.push(e));
        const p = client.subscribe('2.25.1', 'REQ_AE', {mode: 'auto'});
        await flush();
        ws.open();
        await p;
        ws.close(); // unexpected close -> auto mode falls back to polling
        await new Promise((resolve) => {
          setTimeout(resolve, 40);
        });
        assert.ok(events.some((e) => e.state === 'COMPLETED'),
          'poll fallback reached terminal state');
      });
  });

  describe('parseWorkitemEvent', () => {
    test('parses the standard shape', () => {
      const event = parseWorkitemEvent(JSON.stringify({
        '00001000': {vr: 'UI', Value: ['2.25.1']},
        '00741000': {vr: 'CS', Value: ['IN PROGRESS']}
      }));
      assert.equal(event.workitemUid, '2.25.1', 'uid');
      assert.equal(event.state, 'IN PROGRESS', 'state');
    });

    test('accepts the Clarus envelope as a compatibility path', () => {
      const event = parseWorkitemEvent('{"workitem_uid":"2.25.2",' +
        '"new_state":"COMPLETED"}');
      assert.equal(event.workitemUid, '2.25.2', 'envelope uid');
      assert.equal(event.state, 'COMPLETED', 'envelope state');
    });

    test('returns null for a frame without uid or state', () => {
      assert.equal(parseWorkitemEvent('{"foo":"bar"}'), null, 'no fields');
      assert.equal(parseWorkitemEvent('not json'), null, 'not json');
    });
  });

  describe('parameter codec', () => {
    test('rejects an embedded-space NUMERIC but accepts boundary spaces',
      () => {
        const withBoundary = clipLimit(' 2.0 ');
        const item = encodeParameter(withBoundary);
        assert.equal(item['0040A30A'].Value[0], '2.0',
          'boundary spaces trimmed');

        assert.throws(() => encodeParameter(clipLimit('2 .0')),
          /single value/);
        assert.throws(() => encodeParameter(clipLimit('1\\2')),
          /single value/);
      });

    test('uses LongCodeValue for identifiers longer than 16 characters',
      () => {
        const longName = 'CONFIDENCE_THRESHOLD';
        assert.ok(longName.length > 16, 'fixture is long');
        const item = encodeParameter({
          conceptName: {
            codeValue: longName,
            codingScheme: '99CLARUS',
            codeMeaning: 'Confidence threshold'
          },
          valueType: 'TEXT',
          value: 'high'
        });
        const nameItem = item['0040A043'].Value[0];
        assert.equal(nameItem['00080100'], undefined, 'no short CodeValue');
        assert.equal(nameItem['00080119'].Value[0], longName,
          'LongCodeValue used');
        assert.equal(nameItem['00080119'].vr, 'UC', 'UC VR');
      });

    test('rejects a code with empty components', () => {
      assert.throws(() => encodeParameter({
        conceptName: {codeValue: '', codingScheme: '99CLARUS', codeMeaning: ''},
        valueType: 'TEXT',
        value: 'x'
      }), /non-empty codeValue/);
      assert.throws(() => encodeParameter({
        conceptName: {codeValue: 'X', codingScheme: '', codeMeaning: ''},
        valueType: 'TEXT',
        value: 'x'
      }), /non-empty codeValue/);
    });

    test('encodes PNAME as a person-name object', () => {
      const item = encodeParameter({
        conceptName: {
          codeValue: 'READER',
          codingScheme: '99CLARUS',
          codeMeaning: 'Reader'
        },
        valueType: 'PNAME',
        value: 'Doe^Jane'
      });
      assert.deepEqual(item['0040A123'], {
        vr: 'PN',
        Value: [{Alphabetic: 'Doe^Jane'}]
      }, 'PN is an object, not a scalar');
    });

    test('rejects an empty Code Meaning', () => {
      assert.throws(() => encodeParameter({
        conceptName: {
          codeValue: 'X',
          codingScheme: '99CLARUS',
          codeMeaning: ''
        },
        valueType: 'TEXT',
        value: 'x'
      }), /non-empty codeValue/);
    });

    test('round-trips TEXT and CODE parameters through encode/decode', () => {
      const code = {
        conceptName: {
          codeValue: 'MODE',
          codingScheme: '99CLARUS',
          codeMeaning: 'Mode'
        },
        valueType: 'CODE',
        value: {
          codeValue: 'FAST',
          codingScheme: '99CLARUS',
          codeMeaning: 'Fast'
        }
      };
      const dataset = {};
      dataset[SCHEDULED_PROCESSING_PARAMETERS_SEQUENCE] =
        encodeParameters([clipLimit(2.0), code]);
      const decoded = decodeParameters(dataset);
      assert.equal(decoded.length, 2, 'two parameters');
      assert.equal(decoded[0].valueType, 'NUMERIC', 'first type');
      assert.equal(decoded[0].value, 2, 'numeric value decoded');
      assert.equal(decoded[0].units.codeValue, '1', 'units preserved');
      assert.equal(decoded[1].value.codeValue, 'FAST', 'code value decoded');
    });
  });

  describe('newWorkitemUid', () => {
    test('produces a 2.25. UID', () => {
      const uid = newWorkitemUid();
      assert.ok(uid.startsWith('2.25.'), 'prefix');
      assert.ok(uid.length > 5, 'non-empty suffix');
    });
  });
});
