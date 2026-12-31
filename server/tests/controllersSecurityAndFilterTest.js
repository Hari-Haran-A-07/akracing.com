import assert from 'node:assert/strict';
import { login, register } from '../controllers/authController.js';
import { getRaces } from '../controllers/raceController.js';
import { createProduct, createOrder } from '../controllers/shopController.js';

console.log('--- RUNNING CONTROLLERS SECURITY & FILTERING TESTS ---');

const mockRes = () => {
    const out = { statusCode: 200, body: null };
    return {
        out,
        status(code) { out.statusCode = code; return this; },
        json(payload) { out.body = payload; return out; },
    };
};

// 1. Standard login with 'admin' in email must NOT receive admin role
const memberRes = mockRes();
await login({ body: { email: 'myadmin@example.com', password: 'secret' } }, memberRes);
assert.equal(memberRes.out.body.success, true);
assert.equal(memberRes.out.body.user.role, 'member');

const directorRes = mockRes();
await login({ body: { email: 'admin@ajithkumarracing.com', password: 'akr2026' } }, directorRes);
assert.equal(directorRes.out.body.user.role, 'admin');

const regErr = mockRes();
await register({ body: {} }, regErr);
assert.equal(regErr.out.statusCode, 400);

// 2. Race controller season & status filtering
const raceRes = mockRes();
await getRaces({ query: { season: '2026' } }, raceRes);
assert.equal(raceRes.out.body.success, true);

// 3. Shop controller guards missing product name & empty order items
const prodErr = mockRes();
await createProduct({ body: {} }, prodErr);
assert.equal(prodErr.out.statusCode, 400);

const ordErr = mockRes();
await createOrder({ body: { customer: 'Fan', items: [] } }, ordErr);
assert.equal(ordErr.out.statusCode, 400);

console.log('✓ Controllers security and filtering tests passed.');
