import assert from 'node:assert/strict';
import { AeroStallPorpoisingDetector } from '../automation/telemetry/aeroStallPorpoisingDetector.js';
import { BeltSlipMonitor } from '../automation/telemetry/beltSlipMonitor.js';
import { RainRedFlagPredictor } from '../automation/strategy/rainRedFlagPredictor.js';
import { DriverSwapSafetyAuditor } from '../automation/stewards/driverSwapSafetyAuditor.js';
import { AirboxFilterMonitor } from '../automation/inventory/airboxFilterMonitor.js';

console.log('--- RUNNING AERO PORPOISING, BELT SLIP, RAIN RED-FLAG, SWAP & AIRBOX TESTS ---');

const aero = new AeroStallPorpoisingDetector();
const stall = aero.evaluateAeroStability(275, 1.05, 22.0, 4.2);
assert.equal(stall.aeroState, 'CRITICAL_PORPOISING_SPLITTER_STALL');
assert.equal(stall.splitterStalling, true);
assert.equal(stall.porpoisingResonance, true);

const belt = new BeltSlipMonitor(2.15, 6.5);
const slip = belt.auditDriveRatio(8000, 14200); // expected 17200 -> ~17.4% slip
assert.equal(slip.slipDetected, true);
assert.equal(slip.status, 'CRITICAL_BELT_SHREDDING_BOX_NOW');

const rain = new RainRedFlagPredictor(8.0);
const redFlagSoon = rain.predictCutoffWindow(6.0, 24.0, 9.0); // 15 mm/hr net -> 2 mm = 8 min
assert.equal(redFlagSoon.minutesToRedFlag, 8);
assert.equal(redFlagSoon.raceControlOutlook, 'IMMINENT_RED_FLAG_HOLD_PIT_STOP');

const swap = new DriverSwapSafetyAuditor();
const unsafeSwap = swap.auditCockpitRestraints({
    sixPointHarnessLatched: true,
    hansTethersLocked: false,
    windowNetSecured: true,
    radioCommsTested: true,
    swapDurationSec: 21.4,
});
assert.equal(unsafeSwap.cockpitSafeForRelease, false);
assert.ok(unsafeSwap.failedChecks.includes('HANS_TETHER_UNLOCKED'));

const airbox = new AirboxFilterMonitor(38.0);
const clogged = airbox.evaluateIntakeRestriction(1013.0, 972.0, 98.0);
assert.equal(clogged.filterStatus, 'FILTER_CLOGGED_SWAP_AT_NEXT_STINT');
assert.equal(clogged.cloggingPct, 100);

console.log('✓ Porpoising, belt slip, rain red-flag, driver swap safety, and airbox filter tests passed.');
