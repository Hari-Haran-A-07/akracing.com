import assert from 'node:assert/strict';
import { sanitizePayload } from '../middleware/payloadSanitizer.js';
import { requireApiKey } from '../middleware/apiKeyAuth.js';
import { ipFilter } from '../middleware/ipFilter.js';

console.log('--- RUNNING MIDDLEWARE SANITIZER, API KEY & IP FILTER TESTS ---');

const mockRes = () => {
    const out = { statusCode: 200, body: null };
    return {
        out,
        status(code) { out.statusCode = code; return this; },
        json(payload) { out.body = payload; return out; },
    };
};

// 1. Recursive payload sanitizer & prototype-pollution guard
const malicious = JSON.parse('{"driver":" <Ajith> ","nested":{"note":"<b>box</b>"},"tags":[" <ok> "],"__proto__":{"polluted":true}}');
const reqSan = { body: malicious };
sanitizePayload(reqSan, mockRes(), () => {});
assert.equal(reqSan.body.driver, 'Ajith');
assert.equal(reqSan.body.nested.note, 'bbox/b');
assert.equal(reqSan.body.tags[0], 'ok');
assert.equal(({}).polluted, undefined);
assert.equal(Object.prototype.hasOwnProperty.call(reqSan.body, '__proto__'), false);

// 2. API Key Auth rejects array query injection & validates with timingSafeEqual
const resArr = mockRes();
requireApiKey({ headers: {}, query: { apiKey: ['a', 'b'] } }, resArr, () => {});
assert.equal(resArr.out.statusCode, 401);

let apiAuthed = false;
const reqValidKey = { headers: { 'x-api-key': 'akr-transponder-key-2026' }, query: {} };
requireApiKey(reqValidKey, mockRes(), () => { apiAuthed = true; });
assert.equal(apiAuthed, true);
assert.ok(reqValidKey.apiClient.key.startsWith('akr-tran'));

// 3. IP Filter normalizes ::ffff:127.0.0.1 in production without req.connection
const prevEnv = process.env.NODE_ENV;
process.env.NODE_ENV = 'production';
let ipAllowed = false;
const reqMapped = { socket: { remoteAddress: '::ffff:127.0.0.1' } };
ipFilter(reqMapped, mockRes(), () => { ipAllowed = true; });
assert.equal(ipAllowed, true);
assert.equal(reqMapped.normalizedClientIp, '127.0.0.1');

const resBlocked = mockRes();
ipFilter({ ip: '198.51.100.42' }, resBlocked, () => {});
assert.equal(resBlocked.out.statusCode, 403);
process.env.NODE_ENV = prevEnv;

console.log('✓ Payload sanitizer, API key timing-safe auth, and IP filter tests passed.');
