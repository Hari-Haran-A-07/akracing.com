import assert from 'node:assert/strict';
import { analyzeWastegateBoostCreep } from '../automation/telemetry/wastegateBoostCreepMonitor.js';
import { analyzeOilScavengeAeration } from '../automation/telemetry/oilScavengeAerationMonitor.js';
import { analyzeBrakeKnockBack } from '../automation/telemetry/brakeKnockBackSensor.js';
import { analyzeInjectorDeadtimeDrift } from '../automation/telemetry/injectorDeadtimeDriftMonitor.js';
import { analyzePitLimiterRipple } from '../automation/telemetry/pitSpeedLimiterRippleMonitor.js';

console.log('--- RUNNING 2027 TELEMETRY DIAGNOSTICS BATCH TESTS ---');

const creep = analyzeWastegateBoostCreep({ targetBoostKpa: 180, actualBoostKpa: 196, rpm: 7400, throttlePct: 98, wastegateDutyPct: 12 });
assert.equal(creep.creepState, 'CRITICAL_OVERBOOST');
assert.equal(creep.overboostCutRisk, true);

const oil = analyzeOilScavengeAeration({ galleryPressureBar: 2.6, scavengeReturnBar: 2.5, lateralG: 2.2, tankLevelPct: 60, oilTempC: 118 });
assert.equal(oil.state, 'CAVITATION_ALARM');
assert.equal(oil.shortShiftSuggested, true);

const knockBack = analyzeBrakeKnockBack({ hubLateralAccelG: 3.1, pedalDeadTravelMm: 20, baselineDeadTravelMm: 5, speedKmh: 250 });
assert.equal(knockBack.riskLevel, 'TAP_BRAKE_REQUIRED');
assert.equal(knockBack.recommendedPreTapBeforeBrakingZone, true);

const inj = analyzeInjectorDeadtimeDrift({ batteryVolts: 11.9, nominalDeadtimeMs: 0.72, measuredPulseLagMs: 0.91, fuelRailBar: 200, lambdaTrimPct: 7.5 });
assert.equal(inj.leanSpikeRisk, true);
assert.ok(inj.deadtimeDriftMs > 0.14);

const pit = analyzePitLimiterRipple({ targetLimitKmh: 60, sampledSpeedsKmh: [58.9, 59.5, 60.1], cutFrequencyHz: 14 });
assert.equal(pit.penaltyRisk, true);
assert.equal(pit.limiterCalibration, 'REDUCE_TARGET_BY_1KMH');

console.log('✓ 2027 telemetry diagnostics batch tests passed.');
