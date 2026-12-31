import assert from 'node:assert/strict';
import { FcyPressureLossCompensator } from '../automation/strategy/fcyPressureLossCompensator.js';
import { TrafficPassZoneMapper } from '../automation/strategy/trafficPassZoneMapper.js';
import { StaggeredTowChoreographer } from '../automation/strategy/staggeredTowChoreographer.js';
import { TearOffVisibilityPlanner } from '../automation/strategy/tearOffVisibilityPlanner.js';
import { FastestLapBonusEvaluator } from '../automation/strategy/fastestLapBonusEvaluator.js';
import { PreStormSlickCutoffTrigger } from '../automation/strategy/preStormSlickCutoffTrigger.js';
import { PitTimeSafetyBufferCalc } from '../automation/strategy/pitTimeSafetyBufferCalc.js';
import { FuelBallastTrimPlanner } from '../automation/strategy/fuelBallastTrimPlanner.js';
import { InterGrainingRiskPredictor } from '../automation/strategy/interGrainingRiskPredictor.js';
import { DefensiveEnergyReservePlanner } from '../automation/strategy/defensiveEnergyReservePlanner.js';

console.log('--- RUNNING STRATEGY TACTICS BATCH B TESTS ---');

assert.ok(new FcyPressureLossCompensator().estimateRestartDropPsi(27.0, 85.0, 22.0).psiDrop > 1.5);
assert.equal(new TrafficPassZoneMapper().evaluatePassingSector('LONG_STRAIGHT', 24).safePass, true);
assert.ok(new StaggeredTowChoreographer().planReleaseOffset(2.2, 60, 210).car2ReleaseDelaySec > 2.2);
assert.equal(new TearOffVisibilityPlanner(3).evaluatePitPull(65.0).pullTearOffAtStop, true);
assert.equal(new FastestLapBonusEvaluator().evaluateFreeStop(26.0, 22.0, 5, 3).freeStopSafe, true);
assert.equal(new PreStormSlickCutoffTrigger().shouldBoxPreemptively(2.0, 1.8, 0).boxPreemptively, true);
assert.equal(new PitTimeSafetyBufferCalc().computeLollipopGreenDelay(75.0, 74.0, 1.2).releaseClear, false);
assert.ok(new FuelBallastTrimPlanner().evaluateTrim(105.0, 55.0).estimatedRideHeightShiftMm < 0);
assert.equal(new InterGrainingRiskPredictor().predictTreadTear(89.0, 68.0).highTearRisk, true);
assert.equal(new DefensiveEnergyReservePlanner().computeTargetReserve(0.9, true).minSocReservePct, 28.0);

console.log('✓ Strategy tactics batch B tests passed.');
