import assert from 'node:assert/strict';
import { WaveByPlanner } from '../automation/strategy/waveByPlanner.js';
import { FuelWeightSensitivity } from '../automation/strategy/fuelWeightSensitivity.js';
import { PitSafetyInterlock } from '../automation/stewards/pitSafetyInterlock.js';
import { NightSprayVisibilityModel } from '../automation/weather/nightSprayVisibilityModel.js';
import { ClutchPackFatigueAuditor } from '../automation/inventory/clutchPackFatigueAuditor.js';

console.log('--- RUNNING ENDURANCE SAFETY, LOGISTICS & CLUTCH TESTS ---');

// 1. Wave-By Planner
const waveBy = new WaveByPlanner();
const cleared = waveBy.evaluateRestartTraffic(3, 2, true);
assert.equal(cleared.expectedClearAtRestart, true);
assert.equal(cleared.projectedTimeCostIfBlockedSec, 0);

const blocked = waveBy.evaluateRestartTraffic(3, 0, false);
assert.equal(blocked.expectedClearAtRestart, false);
assert.ok(blocked.projectedTimeCostIfBlockedSec > 3.5);

// 2. Fuel Weight Sensitivity
const fuelWeight = new FuelWeightSensitivity();
const qualiTrim = fuelWeight.calculatePenalty(18.0, 1.1, 1);
const fullTank = fuelWeight.calculatePenalty(110.0, 1.1, 1);
assert.ok(fullTank.singleLapPenaltySec > qualiTrim.singleLapPenaltySec);

// 3. Pit Safety Interlock
const interlock = new PitSafetyInterlock();
const blockedRelease = interlock.verifyReleaseReady({
    fuelHoseDetached: false,
    airjacksRetracted: true,
    wheelGunsLocked: 3,
    pitLaneTrafficClear: true,
});
assert.equal(blockedRelease.greenLightAuthorized, false);
assert.equal(blockedRelease.lollipopSignal, 'RED_HOLD_CAR');
assert.ok(blockedRelease.missingChecks.includes('FUEL_RIG_CONNECTED'));

const clearedRelease = interlock.verifyReleaseReady({
    fuelHoseDetached: true,
    airjacksRetracted: true,
    wheelGunsLocked: 4,
    pitLaneTrafficClear: true,
});
assert.equal(clearedRelease.greenLightAuthorized, true);

// 4. Night Spray Visibility Model
const spray = new NightSprayVisibilityModel();
const heavyNightSpray = spray.assessVisibility(-8.0, 45.0, 65.0, true);
assert.equal(heavyNightSpray.condition, 'SEVERE_BLIND_SPRAY_RED_FLAG_WATCH');
assert.equal(heavyNightSpray.rainLightMandatory, true);

// 5. Clutch Pack Fatigue Auditor
const clutch = new ClutchPackFatigueAuditor(2000.0);
const launch1 = clutch.logLaunchSlip(1.5, 4200, 680);
assert.ok(launch1.launchEnergyKj > 420);
assert.equal(launch1.glazingIncidents, 1);

console.log('✓ Wave-by, fuel weight, pit interlock, night spray, and clutch tests passed.');
