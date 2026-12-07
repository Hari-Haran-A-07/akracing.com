import assert from 'node:assert/strict';
import crypto from 'crypto';
import { verifyWebhookSignature } from '../middleware/webhookSignature.js';
import { verifyMTLSCertificate } from '../middleware/mtlsVerification.js';
import { exportLapsToCSV } from '../utils/csvExport.js';
import { sendPaginated } from '../utils/responseHelpers.js';

console.log('--- RUNNING SECURITY MIDDLEWARE & UTILS HARDENING TESTS ---');

const mockRes = () => {
    const out = { statusCode: 200, body: null };
    return {
        out,
        status(code) { out.statusCode = code; return this; },
        json(payload) { out.body = payload; return out; },
    };
};

// 1. Webhook HMAC timingSafeEqual check
const secret = 'test-secret';
const body = { event: 'telemetry_sync', lap: 42 };
const validDigest = 'sha256=' + crypto.createHmac('sha256', secret).update(JSON.stringify(body)).digest('hex');

const mw = verifyWebhookSignature(secret);
let nextCalled = false;
mw({ headers: { 'x-akr-signature': validDigest }, body }, mockRes(), () => { nextCalled = true; });
assert.equal(nextCalled, true);

const badRes = mockRes();
mw({ headers: { 'x-akr-signature': 'sha256=bad' }, body }, badRes, () => {});
assert.equal(badRes.out.statusCode, 403);

// 2. mTLS verification in production rejects empty peer cert {}
const prevEnv = process.env.NODE_ENV;
process.env.NODE_ENV = 'production';
const mtlsRes = mockRes();
verifyMTLSCertificate({ socket: { getPeerCertificate: () => ({}), authorized: true } }, mtlsRes, () => {});
assert.equal(mtlsRes.out.statusCode, 403);
process.env.NODE_ENV = prevEnv;

// 3. RFC 4180 CSV export & formula injection protection
const csv = exportLapsToCSV([{
    lapNumber: 1,
    driver: '=CMD(), "AKR"',
    lapTimeMs: 103820,
    sector1Ms: 34200,
    sector2Ms: 41520,
    sector3Ms: 28100,
    topSpeedKmh: 289,
    fuelUsedLiters: 0,
}]);
assert.ok(csv.includes('"' + "'=CMD(), " + '""AKR"""'));
assert.ok(csv.endsWith(',0'));

// 4. Pagination zero-limit safety
const pageRes = mockRes();
sendPaginated(pageRes, ['item1'], 1, 0, 25);
assert.equal(pageRes.out.body.pagination.limit, 10);
assert.equal(pageRes.out.body.pagination.pages, 3);

console.log('✓ Webhook HMAC, mTLS checks, RFC 4180 CSV, and pagination tests passed.');
