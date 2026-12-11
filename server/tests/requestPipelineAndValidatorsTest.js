import assert from 'node:assert/strict';
import { EventEmitter } from 'events';
import { requestLogger } from '../middleware/requestLogger.js';
import { maintenanceMode } from '../middleware/maintenanceMode.js';
import { requestId } from '../middleware/requestId.js';
import { validateEmail, validateRequired, validatePagination, isValidObjectId } from '../utils/validators.js';

console.log('--- RUNNING REQUEST LOGGER, MAINTENANCE MODE, REQUEST ID & VALIDATOR TESTS ---');

const mockRes = () => {
    const res = new EventEmitter();
    res.statusCode = 200;
    res.headers = {};
    res.body = null;
    res.status = (code) => { res.statusCode = code; return res; };
    res.setHeader = (k, v) => { res.headers[k] = v; };
    res.json = (payload) => { res.body = payload; return res; };
    return res;
};

// 1. Request logger runs finish listener cleanly without ReferenceError
const resLog = mockRes();
let nextLog = false;
requestLogger({ method: 'GET', originalUrl: '/api/telemetry/live' }, resLog, () => { nextLog = true; });
assert.equal(nextLog, true);
resLog.emit('finish');

// 2. Maintenance mode rejects missing bypass when key unset & authorizes valid secret
const prevMode = process.env.MAINTENANCE_MODE;
const prevKey = process.env.MAINTENANCE_BYPASS_KEY;
process.env.MAINTENANCE_MODE = 'true';
delete process.env.MAINTENANCE_BYPASS_KEY;

const resMaintBlocked = mockRes();
maintenanceMode({ headers: {} }, resMaintBlocked, () => {});
assert.equal(resMaintBlocked.statusCode, 503);
assert.equal(resMaintBlocked.headers['Retry-After'], '300');

process.env.MAINTENANCE_BYPASS_KEY = 'paddock-secret';
let maintPassed = false;
maintenanceMode({ headers: { 'x-maintenance-bypass': 'paddock-secret' } }, mockRes(), () => { maintPassed = true; });
assert.equal(maintPassed, true);

if (prevMode === undefined) delete process.env.MAINTENANCE_MODE; else process.env.MAINTENANCE_MODE = prevMode;
if (prevKey === undefined) delete process.env.MAINTENANCE_BYPASS_KEY; else process.env.MAINTENANCE_BYPASS_KEY = prevKey;

// 3. Request ID rejects CRLF header injection
const reqBadId = { headers: { 'x-request-id': 'abc\r\nInjected: true' } };
const resId = mockRes();
requestId(reqBadId, resId, () => {});
assert.notEqual(reqBadId.requestId, 'abc\r\nInjected: true');
assert.match(reqBadId.requestId, /^[0-9a-f-]{36}$/);

// 4. Validators keep 0/false and handle null bodies
assert.deepEqual(validateRequired(['gear', 'active'], { gear: 0, active: false }), []);
assert.deepEqual(validateRequired(['name'], null), ['name']);
assert.equal(validateEmail(null), false);
assert.equal(validatePagination(null).limit, 10);
assert.equal(isValidObjectId('507f1f77bcf86cd799439011'), true);
assert.equal(isValidObjectId(12345), false);

console.log('✓ Request logger, maintenance mode, request ID, and validators tests passed.');
