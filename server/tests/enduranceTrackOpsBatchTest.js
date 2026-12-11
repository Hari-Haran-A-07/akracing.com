import assert from 'node:assert/strict';
import { BumpStopAnalyzer } from '../automation/telemetry/bumpStopAnalyzer.js';
import { MicroSectorDeltaTracker } from '../automation/telemetry/microSectorDeltaTracker.js';
import { ScFuelExtensionCalculator } from '../automation/strategy/scFuelExtensionCalculator.js';
import { QualiTrackEvolutionModel } from '../automation/strategy/qualiTrackEvolutionModel.js';
import { MinRefuelTimeAuditor } from '../automation/stewards/minRefuelTimeAuditor.js';
import { LightningProximityMonitor } from '../automation/weather/lightningProximityMonitor.js';
import { ExhaustFatigueAuditor } from '../automation/inventory/exhaustFatigueAuditor.js';
import { DriverHandoverAligner } from '../automation/ai/driverHandoverAligner.js';

console.log('--- RUNNING ENDURANCE TRACK OPS BATCH SUITE TESTS ---');

const bump = new BumpStopAnalyzer(18, 24).evaluateTravel(29, 20, 1.9);
assert.equal(bump.handlingRisk, 'FRONT_BUMP_STOP_SATURATED_MID_CORNER_UNDERSTEER');

const micro = new MicroSectorDeltaTracker().evaluateLapProgress([10200, 11400, 9800], [10050, 11300, 9750]);
assert.equal(micro.sectorColor, 'PURPLE_PERSONAL_BEST_PACE');
assert.equal(micro.gainedMicroSectors, 3);

const scFuel = new ScFuelExtensionCalculator().calculateExtension(4, 3.8, 0.42);
assert.equal(scFuel.extraGreenLapsGained, 2);

const evo = new QualiTrackEvolutionModel().planFinalRun(240, 110, 102, 0.08);
assert.equal(evo.canStartFlyingLap, true);
assert.equal(evo.optimalHoldSec, 3);

const refuel = new MinRefuelTimeAuditor(2.35, 3.0).auditRefuelStop(47.0, 21.0); // min 23.0s
assert.equal(refuel.compliant, false);
assert.equal(refuel.verdict, 'PENALTY_SHORT_REFUELING_STOP_AND_GO');

const storm = new LightningProximityMonitor().evaluateStormProximity(8.5, 6);
assert.equal(storm.safetyLevel, 'RED_ALERT_SUSPEND_TRACK_ACTIVITY');

const exhaust = new ExhaustFatigueAuditor(500).logStintExposure(90, 80); // 405 + 20 = 425 -> 85%
assert.equal(exhaust.inspectionCall, 'DYE_PENETRANT_WELD_CHECK_REQUIRED');

const handover = new DriverHandoverAligner().computeHandoverClicks(
    { brakeBiasPct: 58.0, tcLevel: 2, absLevel: 3 },
    { brakeBiasPct: 60.0, tcLevel: 5, absLevel: 5 }
);
assert.equal(handover.brakeBiasAdjustmentPct, 2.0);
assert.equal(handover.tcClickDelta, 3);
assert.deepEqual(handover.pitWallChecklist, ['BIAS_+2.0%', 'TC_+3', 'ABS_+2']);

console.log('✓ Bump stop, microsector delta, SC fuel, track evolution, refuel, lightning, exhaust, and handover tests passed.');
