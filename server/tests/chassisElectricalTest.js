import assert from 'node:assert/strict';
import { BrakeBiasStabilizer } from '../automation/telemetry/brakeBiasStabilizer.js';
import { ElectricalLoadManager } from '../automation/telemetry/electricalLoadManager.js';
import { AbsLockupMonitor } from '../automation/telemetry/absLockupMonitor.js';

console.log('--- RUNNING CHASSIS BRAKING & ELECTRICAL BUS TESTS ---');

// 1. Brake Bias Stabilizer
const bbs = new BrakeBiasStabilizer();
const rearLockRisk = bbs.evaluateBias(1.8, 54.0);
assert.equal(rearLockRisk.stabilityState, 'REAR_LOCKING_RISK');
assert.ok(rearLockRisk.pitWallRecommendation.startsWith('SHIFT_BIAS_FORWARD'));

const balanced = bbs.evaluateBias(1.5, 67.5);
assert.equal(balanced.stabilityState, 'BALANCED_BRAKING');

// 2. Electrical Load Manager
const elm = new ElectricalLoadManager();
const healthyBus = elm.evaluateBus(13.8, 6500, ['ecu_ignition', 'fuel_pumps', 'abs_unit'], true);
assert.equal(healthyBus.busStatus, 'NOMINAL');
assert.equal(healthyBus.shedConsumers.length, 0);

const alternatorFailed = elm.evaluateBus(11.9, 6000, ['ecu_ignition', 'fuel_pumps', 'cool_suit', 'cockpit_blower'], false);
assert.equal(alternatorFailed.busStatus, 'CRITICAL_LOAD_SHED_ACTIVE');
assert.ok(alternatorFailed.shedConsumers.includes('cockpit_blower'));

// 3. ABS Lockup Monitor
const abs = new AbsLockupMonitor();
const flatSpot = abs.analyzeBrakingFrame(220, { fl: 120, fr: 208, rl: 210, rr: 211 }, 85);
assert.equal(flatSpot.brakingActive, true);
assert.equal(flatSpot.corners.fl, 'FLAT_SPOT_LOCKUP');
assert.equal(flatSpot.flatSpotRisk, true);
assert.ok(flatSpot.absDutyCyclePct > 50);

const idleFrame = abs.analyzeBrakingFrame(180, { fl: 180, fr: 180, rl: 180, rr: 180 }, 0);
assert.equal(idleFrame.brakingActive, false);

console.log('✓ Brake bias stabilizer, electrical load manager, and ABS lockup tests passed.');
