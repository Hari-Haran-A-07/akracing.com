import assert from 'node:assert/strict';
import { ShiftActuatorMonitor } from '../automation/telemetry/shiftActuatorMonitor.js';
import { BrakeByWireMonitor } from '../automation/telemetry/brakeByWireMonitor.js';
import { PitDeltaTrackPositionEstimator } from '../automation/strategy/pitDeltaTrackPositionEstimator.js';
import { QualiReleaseTimer } from '../automation/strategy/qualiReleaseTimer.js';
import { PostRaceScrutineeringAuditor } from '../automation/stewards/postRaceScrutineeringAuditor.js';
import { HeadwindSpeedTrapCompensator } from '../automation/weather/headwindSpeedTrapCompensator.js';
import { SplitterSkidWearTracker } from '../automation/inventory/splitterSkidWearTracker.js';

console.log('--- RUNNING ENDURANCE SCRUTINEERING & TELEMETRY SUITE TESTS ---');

const shift = new ShiftActuatorMonitor().evaluateShiftEvent(5.2, 72, false);
assert.equal(shift.actuatorState, 'CRITICAL_PNEUMATIC_SHIFT_FAULT');

const bbw = new BrakeByWireMonitor().evaluateRearActuator(60, 18, 34); // expected 42 -> error 8 > 4.5
assert.equal(bbw.failSafeTriggered, true);
assert.equal(bbw.bbwState, 'BBW_FAILSAFE_PASSIVE_REAR_BYPASS');

const pitPos = new PitDeltaTrackPositionEstimator().estimatePositionDrop(2, 23.0, [3.5, 11.2, 21.8, 29.4]);
assert.equal(pitPos.positionsLost, 3);
assert.equal(pitPos.projectedPosition, 5);
assert.equal(pitPos.bufferToCarBehindSec, 6.4);

const quali = new QualiReleaseTimer().evaluateReleaseWindow(118, 104, [13.5], 3.5);
assert.equal(quali.clearToRelease, false);
assert.ok(quali.pitLaneOrder.startsWith('HOLD_'));

const scrutineering = new PostRaceScrutineeringAuditor(1285.0, 1.0).auditPostRaceCar(1282.5, 0.8);
assert.equal(scrutineering.scrutineeringPassed, false);
assert.equal(scrutineering.stewardOutcome, 'DSQ_TECHNICAL_INFRINGEMENT');

const wind = new HeadwindSpeedTrapCompensator().analyzeStraightAero(280, 30, 180); // pure tailwind
assert.equal(wind.headwindComponentKmh, -30.0);
assert.equal(wind.trueAirspeedKmh, 250.0);
assert.ok(wind.brakingMarkerShiftMeters > 0); // brake earlier with tailwind

const skid = new SplitterSkidWearTracker(8.0, 3.0).logStintCurbWear(40, 200, 3);
assert.equal(skid.maintenanceCall, 'INSPECT_SPLITTER_SKIDS_AND_BRAKE_DUCTS');

console.log('✓ Shift actuator, BBW, pit position, quali release, scrutineering, headwind, and splitter skid tests passed.');
