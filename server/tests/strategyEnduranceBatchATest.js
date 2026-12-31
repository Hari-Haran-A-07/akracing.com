import assert from 'node:assert/strict';
import { PitClosureFuelStretchCalc } from '../automation/strategy/pitClosureFuelStretchCalc.js';
import { StintCompoundCostOptimizer } from '../automation/strategy/stintCompoundCostOptimizer.js';
import { NightRotationFatiguePlanner } from '../automation/strategy/nightRotationFatiguePlanner.js';
import { DryingLineDeltaForecaster } from '../automation/strategy/dryingLineDeltaForecaster.js';
import { RestrictorPaceTradeoffCalc } from '../automation/strategy/restrictorPaceTradeoffCalc.js';
import { PitExitDefenseAdvisor } from '../automation/strategy/pitExitDefenseAdvisor.js';
import { PadSwapStopOverlapOptimizer } from '../automation/strategy/padSwapStopOverlapOptimizer.js';
import { UndercutUrgencyRanker } from '../automation/strategy/undercutUrgencyRanker.js';
import { QualiCleanGapEstimator } from '../automation/strategy/qualiCleanGapEstimator.js';
import { FinishFuelCoastAllocator } from '../automation/strategy/finishFuelCoastAllocator.js';

console.log('--- RUNNING STRATEGY ENDURANCE BATCH A TESTS ---');

assert.equal(new PitClosureFuelStretchCalc().canSurviveClosure(4.0, 2, 1.45, 1.8).canReachOpenPit, false);
assert.equal(new StintCompoundCostOptimizer().selectPlan([
    { name: 'PLAN_A', projectedRaceTimeSec: 5400 },
    { name: 'PLAN_B', projectedRaceTimeSec: 5382 },
]).optimalPlanName, 'PLAN_B');
assert.equal(new NightRotationFatiguePlanner().selectFreshDriver([
    { name: 'Driver A', hoursSinceLastStint: 1, completedStints: 3, nightSpecialist: false },
    { name: 'Driver B', hoursSinceLastStint: 4, completedStints: 2, nightSpecialist: true },
]).nextDriver, 'Driver B');
assert.ok(new DryingLineDeltaForecaster().forecastNextLapGain(114.0, 104.0, 0.1).projectedNextLapSec < 114.0);
assert.equal(new RestrictorPaceTradeoffCalc().evaluateTowBenefit(0.35, 0.45).tactic, 'STAY_IN_DRAFT_OFFSET_BOP_DEFICIT');
assert.equal(new PitExitDefenseAdvisor().evaluateVulnerability(58.0, 1.1, 1.6).vulnerableTurn1, true);
assert.equal(new PadSwapStopOverlapOptimizer().evaluateSwapWindow(28, 30, 60).combineWithFuelStop, true);
assert.equal(new UndercutUrgencyRanker().rankReactionUrgency(1.2, 1.5, 78).urgentBox, true);
assert.ok(new QualiCleanGapEstimator().estimateProbability(12, 5390).cleanLapProbabilityPct > 50);
assert.equal(new FinishFuelCoastAllocator().calculateFinalMargin(10.0, 3, 3.2, 1.2).fuelLegalOutlook, 'SHORT_SHIFT_PROTECT_1L_SAMPLE');

console.log('✓ Strategy endurance batch A tests passed.');
