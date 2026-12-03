import assert from 'node:assert/strict';
import { normalizeTelemetryFrame } from '../utils/telemetryNormalizer.js';
import { GearboxOilThermalMonitor } from '../automation/telemetry/gearboxOilThermalMonitor.js';
import { CoolantCavitationGuard } from '../automation/telemetry/coolantCavitationGuard.js';
import { CounterSteerDetector } from '../automation/telemetry/counterSteerDetector.js';
import { PlankWearMonitor } from '../automation/telemetry/plankWearMonitor.js';

console.log('--- RUNNING POWERTRAIN, CHASSIS SENSORS & NORMALIZER TESTS ---');

// 1. Cosworth normalization branch
const cosworth = normalizeTelemetryFrame({
    veh_speed_kph: 268.4,
    eng_rpm: 8650,
    trans_gear: 5,
    aps_pct: 99.5,
    brk_press_front_bar: 0,
}, 'COSWORTH');
assert.equal(cosworth.speedKmh, 268.4);
assert.equal(cosworth.rpm, 8650);
assert.equal(cosworth.gear, 5);
assert.equal(cosworth.throttlePct, 99.5);

// 2. Gearbox Oil Thermal Monitor
const gbx = new GearboxOilThermalMonitor(128.0, 2.2);
const gbxHot = gbx.evaluateGearboxCircuit(135.0, 2.5, 34);
assert.equal(gbxHot.alertState, 'CRITICAL_BOX_TRANS_OIL');
assert.equal(gbxHot.coolerFanOverride, true);

// 3. Coolant Cavitation Guard
const coolant = new CoolantCavitationGuard();
const derate = coolant.evaluateCoolingMargin(121.0, 1.3);
assert.equal(derate.engineDerateState, 'CRITICAL_CAVITATION_MAP_DERATE');
const safeCoolant = coolant.evaluateCoolingMargin(96.0, 1.8);
assert.equal(safeCoolant.engineDerateState, 'FULL_POWER');

// 4. Counter-Steer Detector
const csd = new CounterSteerDetector();
const snapSave = csd.analyzeCorrection(-18.0, 15.0, 0.08, 1.6);
assert.equal(snapSave.handlingEvent, 'SNAP_OVERSTEER_SAVE');
assert.equal(snapSave.isRapidCatch, true);

// 5. Plank Wear Monitor
const plank = new PlankWearMonitor(10.0, 9.0);
let res;
for (let i = 0; i < 6; i++) {
    res = plank.recordRideHeightSample(3.2, 7.0, 295);
}
assert.equal(res.bottomingStrikes, 6);
assert.ok(res.remainingThicknessMm < 10.0);

console.log('✓ Powertrain thermal, counter-steer, plank wear, and Cosworth tests passed.');
