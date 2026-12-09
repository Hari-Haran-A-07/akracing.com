import assert from 'node:assert/strict';
import { BrakeFluidBoilMonitor } from '../automation/telemetry/brakeFluidBoilMonitor.js';
import { DamperFadeMonitor } from '../automation/telemetry/damperFadeMonitor.js';
import { TurboSurgeMonitor } from '../automation/telemetry/turboSurgeMonitor.js';
import { CornerWeightAnalyzer } from '../automation/telemetry/cornerWeightAnalyzer.js';
import { SplashDashSolver } from '../automation/strategy/splashDashSolver.js';
import { OvertakeLapPredictor } from '../automation/strategy/overtakeLapPredictor.js';
import { EnduranceThermalPowerScheduler } from '../automation/strategy/enduranceThermalPowerScheduler.js';
import { YellowSectorLiftAuditor } from '../automation/stewards/yellowSectorLiftAuditor.js';
import { DewpointCondensationModel } from '../automation/weather/dewpointCondensationModel.js';
import { AeroStructuralFatigueTracker } from '../automation/inventory/aeroStructuralFatigueTracker.js';
import { PitRadioPriorityRanker } from '../automation/ai/pitRadioPriorityRanker.js';

console.log('--- RUNNING ENDURANCE ENGINEERING BATCH SUITE TESTS ---');

const boil = new BrakeFluidBoilMonitor(310, 270).evaluateFluidMargin(295, 0.25, 15.0);
assert.equal(boil.fadeStatus, 'CRITICAL_VAPOR_LOCK_BLEED_BRAKES');

const damper = new DamperFadeMonitor().evaluateCornerDamper('fl', 85, 9.5, 14.0);
assert.equal(damper.damperStatus, 'SEAL_OR_GAS_LEAK_FL_DAMPER');

const surge = new TurboSurgeMonitor().evaluateLiftOff(95, 5, 1.9, 65);
assert.equal(surge.surgeDetected, true);

const cw = new CornerWeightAnalyzer().analyzeScales({ flKg: 320, frKg: 321, rlKg: 339, rrKg: 340 });
assert.equal(cw.totalKg, 1320);
assert.equal(cw.symmetric, true);

const splash = new SplashDashSolver().compareOptions(1.5, 8, 22.0, 0.9);
assert.equal(splash.recommendation, 'STAY_OUT_ENGAGE_MAX_FUEL_SAVE');

const overtake = new OvertakeLapPredictor().predictCatchAndPass(4.2, 1.1, 10, 0.85);
assert.equal(overtake.lapsToCatch, 4);
assert.equal(overtake.overtakeProjected, true);

const sched = new EnduranceThermalPowerScheduler().scheduleAuxiliaries(44, 10, 4.0);
assert.equal(sched.highBeamNightNeeded, true);
assert.equal(sched.coolSuitDutyPct, 40);

const yellow = new YellowSectorLiftAuditor().auditSectorPassage('DOUBLE_YELLOW', 100, 90, 5.0, true);
assert.equal(yellow.compliant, false);

const dew = new DewpointCondensationModel().assessCondensationRisk(18.0, 18.2, 95.0);
assert.equal(dew.surfaceGripOutlook, 'CRITICAL_SURFACE_DEW_GREASY_TRACK');

const aeroStruct = new AeroStructuralFatigueTracker(100).logTrackExcursion(4, 3.0);
assert.equal(aeroStruct.verdict, 'SWAP_REAR_DIFFUSER_AND_ENDPLATES');

const radio = new PitRadioPriorityRanker().rankAndFilter([
    { priority: 3, msg: 'Lap delta +0.1s' },
    { priority: 1, msg: 'BOX FOR PUNCTURE' },
], 2.2, 10);
assert.equal(radio.highWorkload, true);
assert.equal(radio.deliverableNow.length, 1);
assert.equal(radio.deferredCount, 1);

console.log('✓ All 11 endurance engineering batch unit tests passed.');
