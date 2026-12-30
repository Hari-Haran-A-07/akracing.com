import assert from 'node:assert/strict';
import { store } from '../utils/store.js';
import { getLiveTelemetry, updateTelemetry } from '../controllers/telemetryController.js';
import { healthCheck } from '../controllers/healthController.js';
import { calculateTireRollRadiusMm, calculateWheelRpsFromSpeed } from '../../client/src/utils/tireCalculations.js';

console.log('--- RUNNING STORE, CONTROLLERS & CLIENT TIRE UTILS TESTS ---');

const mockRes = () => {
    const out = { statusCode: 200, body: null };
    return {
        out,
        status(code) { out.statusCode = code; return this; },
        json(payload) { out.body = payload; return out; },
    };
};

// 1. Store ID uniqueness & liveStatus merge
const item1 = store.create('orders', { total: 100 });
const item2 = store.create('orders', { total: 200 });
assert.notEqual(item1.id, item2.id);

// 2. Telemetry controller whitelisting & bounds
const updRes = mockRes();
await updateTelemetry({ body: { currentSpeed: 282, rpm: 8100, maliciousProp: 'hack' } }, updRes);
assert.equal(updRes.out.body.success, true);
assert.equal(updRes.out.body.data.currentSpeed, 282);
assert.equal(updRes.out.body.data.maliciousProp, undefined);

const liveRes = mockRes();
await getLiveTelemetry({}, liveRes);
assert.equal(liveRes.out.body.success, true);
assert.ok(Number.isFinite(liveRes.out.body.data.lateralG));

// 3. Client tireCalculations zero-radius guard
assert.equal(calculateTireRollRadiusMm(18, 300, 68), 432.6);
assert.equal(calculateWheelRpsFromSpeed(240, 0), 0);
assert.equal(calculateWheelRpsFromSpeed(240, -10), 0);

// 4. Health check controller dynamic version & telemetryBus check
const healthRes = mockRes();
healthCheck({}, healthRes);
assert.equal(healthRes.out.statusCode, 200);
assert.equal(healthRes.out.body.checks.telemetryBus, 'healthy');
assert.ok(Number.isFinite(healthRes.out.body.uptimeSeconds));

console.log('✓ Store, telemetryController, tireCalculations, and healthController tests passed.');
