import assert from 'node:assert/strict';
import { RimThermalSoakMonitor } from '../automation/telemetry/rimThermalSoakMonitor.js';
import { VoltageTransientMonitor } from '../automation/telemetry/voltageTransientMonitor.js';
import { PitchSensitivityMonitor } from '../automation/telemetry/pitchSensitivityMonitor.js';
import { ThrottlePlausibilityGuard } from '../automation/telemetry/throttlePlausibilityGuard.js';
import { RevLimiterBounceMonitor } from '../automation/telemetry/revLimiterBounceMonitor.js';
import { CaliperDustBootMonitor } from '../automation/telemetry/caliperDustBootMonitor.js';
import { CrankcaseBlowbyMonitor } from '../automation/telemetry/crankcaseBlowbyMonitor.js';
import { PitLimiterCalibrator } from '../automation/telemetry/pitLimiterCalibrator.js';

console.log('--- RUNNING TELEMETRY DIAGNOSTICS BATCH 1 TESTS ---');

const rim = new RimThermalSoakMonitor(145).evaluateCornerSoak('fl', 850, 149, 85);
assert.equal(rim.beadOverheat, true);

const volt = new VoltageTransientMonitor().sampleBusVoltage(15.6, 12.8);
assert.equal(volt.overVoltage, true);
assert.equal(volt.spikeCount, 1);

const pitch = new PitchSensitivityMonitor().evaluatePitchShift(25, 62, 230); // rake 37 * 0.16 = 5.92
assert.equal(pitch.aeroSensitive, true);

const tps = new ThrottlePlausibilityGuard().auditPedalTracks(82, 74, false);
assert.equal(tps.sensorMismatch, true);
assert.equal(tps.ecuState, 'LIMP_HOME_TPS_TRACK_MISMATCH');

const rev = new RevLimiterBounceMonitor().recordRpmSample(9100, 4);
assert.equal(rev.hardCutEvents, 1);

const boot = new CaliperDustBootMonitor(215).auditCaliperSeals(222, 500);
assert.equal(boot.sealOverheated, true);

const blowby = new CrankcaseBlowbyMonitor().evaluateVacuum(22.0, 6500);
assert.equal(blowby.positiveBlowby, true);

const pitCal = new PitLimiterCalibrator().verifyCalibration(59.0, 61.2, 60.0);
assert.equal(pitCal.speedPenaltyRisk, true);
assert.ok(pitCal.recommendedTargetTrimKmh < 59.0);

console.log('✓ Telemetry diagnostics batch 1 tests passed.');
