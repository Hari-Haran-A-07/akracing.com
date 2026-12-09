import assert from 'node:assert/strict';
import { dynamicCorsPolicy } from '../middleware/corsPolicy.js';
import { errorHandler } from '../middleware/errorHandler.js';
import { slugify, deslugify, uniqueSlug } from '../utils/slug.js';

console.log('--- RUNNING CORS, ERROR HANDLER & SLUG HARDENING TESTS ---');

const mockRes = () => {
    const out = { statusCode: 200, headers: {}, body: null, ended: false };
    return {
        out,
        headersSent: false,
        status(code) { out.statusCode = code; return this; },
        setHeader(k, v) { out.headers[k] = v; },
        json(payload) { out.body = payload; return out; },
        end() { out.ended = true; return out; },
    };
};

// 1. CORS policy sets Vary: Origin and blocks disallowed preflight
const resAllowed = mockRes();
let nextCors = false;
dynamicCorsPolicy({ method: 'GET', headers: { origin: 'https://live.akracing.com' } }, resAllowed, () => { nextCors = true; });
assert.equal(nextCors, true);
assert.equal(resAllowed.out.headers['Vary'], 'Origin');
assert.equal(resAllowed.out.headers['Access-Control-Allow-Origin'], 'https://live.akracing.com');

const resBlockedPreflight = mockRes();
dynamicCorsPolicy({ method: 'OPTIONS', headers: { origin: 'https://evil.example.com' } }, resBlockedPreflight, () => {});
assert.equal(resBlockedPreflight.out.statusCode, 403);

// 2. Error handler honors err.statusCode and masks 500 messages in production
const prevEnv = process.env.NODE_ENV;
process.env.NODE_ENV = 'production';
const resErr = mockRes();
errorHandler(Object.assign(new Error('DB secret password leak'), { statusCode: 500 }), { method: 'GET', originalUrl: '/api/test' }, resErr, () => {});
assert.equal(resErr.out.statusCode, 500);
assert.equal(resErr.out.body.message, 'Internal Server Error');

const resClientErr = mockRes();
errorHandler(Object.assign(new Error('Invalid round ID'), { statusCode: 400 }), { method: 'GET', originalUrl: '/api/test' }, resClientErr, () => {});
assert.equal(resClientErr.out.statusCode, 400);
assert.equal(resClientErr.out.body.message, 'Invalid round ID');
process.env.NODE_ENV = prevEnv;

// 3. Slug utilities null safety
assert.equal(slugify(null), '');
assert.equal(deslugify(undefined), '');
assert.equal(slugify('Dubai 24H & GT3'), 'dubai-24h-and-gt3');
assert.equal(uniqueSlug(null, ['item']), 'item-1');

console.log('✓ CORS policy, error handler, and null-safe slug tests passed.');
