import assert from 'node:assert/strict';
import crypto from 'crypto';
import { createRateLimiter } from '../middleware/rateLimiter.js';
import { securityHeaders } from '../middleware/securityHeaders.js';
import { protect, adminOnly } from '../middleware/auth.js';

console.log('--- RUNNING RATE LIMITER, SECURITY HEADERS & AUTH TESTS ---');

const signHs256 = (payload, secret) => {
    const headerB64 = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const sigB64 = crypto.createHmac('sha256', secret).update(`${headerB64}.${payloadB64}`).digest('base64url');
    return `${headerB64}.${payloadB64}.${sigB64}`;
};

const mockRes = () => {
    const out = { statusCode: 200, headers: {}, body: null };
    return {
        out,
        status(code) { out.statusCode = code; return this; },
        setHeader(k, v) { out.headers[k] = v; },
        removeHeader(k) { delete out.headers[k]; },
        json(payload) { out.body = payload; return out; },
    };
};

// 1. Rate limiter socket fallback + Retry-After on 429
const limiter = createRateLimiter({ windowMs: 60000, maxRequests: 2 });
const req1 = { socket: { remoteAddress: '203.0.113.9' } };
let passed1 = false;
limiter(req1, mockRes(), () => { passed1 = true; });
assert.equal(passed1, true);

limiter(req1, mockRes(), () => {});
const blockedRes = mockRes();
limiter(req1, blockedRes, () => {});
assert.equal(blockedRes.out.statusCode, 429);
assert.equal(blockedRes.out.headers['Retry-After'], '60');

// 2. Security headers sets HSTS in production & removes X-Powered-By
const prevEnv = process.env.NODE_ENV;
process.env.NODE_ENV = 'production';
const secRes = mockRes();
secRes.setHeader('X-Powered-By', 'Express');
securityHeaders({}, secRes, () => {});
assert.equal(secRes.out.headers['X-Powered-By'], undefined);
assert.equal(secRes.out.headers['Cross-Origin-Opener-Policy'], 'same-origin');
assert.ok(secRes.out.headers['Strict-Transport-Security'].includes('max-age=31536000'));

// 3. Auth rejects demo token in production, validates real JWT & timingSafeEqual x-admin-key
const demoReq = { headers: { authorization: 'Bearer akr-demo-token' } };
const demoRes = mockRes();
await protect(demoReq, demoRes, () => {});
assert.equal(demoRes.out.statusCode, 401);
process.env.NODE_ENV = prevEnv;

const validToken = signHs256({ id: 'u1', role: 'admin' }, 'akr_motorsport_super_secure_jwt_secret_2026');
const jwtReq = { headers: { authorization: `Bearer ${validToken}` } };
let jwtOk = false;
await protect(jwtReq, mockRes(), () => { jwtOk = true; });
assert.equal(jwtOk, true);

let adminOk = false;
adminOnly(jwtReq, mockRes(), () => { adminOk = true; });
assert.equal(adminOk, true);

const keyReq = { headers: { 'x-admin-key': 'akr-admin-2026' } };
let keyOk = false;
await protect(keyReq, mockRes(), () => { keyOk = true; });
assert.equal(keyOk, true);

console.log('✓ Rate limiter, security headers, and timing-safe auth tests passed.');
