import assert from 'node:assert/strict';
import { InterCrossoverPlanner } from '../automation/strategy/interCrossoverPlanner.js';
import { PitRejoinPredictor } from '../automation/strategy/pitRejoinPredictor.js';
import { LiftAndCoastCalculator } from '../automation/strategy/liftAndCoastCalculator.js';
import { FcyCountdownAuditor } from '../automation/stewards/fcyCountdownAuditor.js';
import { SolarGripEvolutionModel } from '../automation/weather/solarGripEvolutionModel.js';
import { DriveshaftFatigueTracker } from '../automation/inventory/driveshaftFatigueTracker.js';
import { OutlapWarmupAdvisor } from '../automation/ai/outlapWarmupAdvisor.js';

console.log('--- RUNNING RACE CONTROL, STRATEGY & INVENTORY SUITE TESTS ---');

// 1. Inter Crossover Planner
const inter = new InterCrossoverPlanner();
const boxInters = inter.evaluateSwitch(1.2, 91.0, 0.5);
assert.equal(boxInters.recommendation, 'BOX_IMMEDIATELY_FOR_INTERS');

// 2. Pit Rejoin Predictor
const rejoin = new PitRejoinPredictor();
const cleanRejoin = rejoin.predictRejoin(23.0, [{ car: '#51', gapBehindUsSec: 19.0 }, { car: '#92', gapBehindUsSec: 28.0 }]);
assert.equal(cleanRejoin.cleanAir, true);
assert.equal(cleanRejoin.rejoinVerdict, 'CLEAN_AIR_REJOIN_GO');

const dirtyRejoin = rejoin.predictRejoin(23.0, [{ car: '#77', gapBehindUsSec: 22.0 }]);
assert.equal(dirtyRejoin.cleanAir, false);

// 3. Lift and Coast Calculator
const lac = new LiftAndCoastCalculator();
const savePlan = lac.calculateCoastPlan(0.36, 5);
assert.equal(savePlan.coastMetersPerCorner, 40);
assert.equal(savePlan.feasibility, 'MANAGEABLE_LIFT');

// 4. FCY Countdown Auditor
const fcy = new FcyCountdownAuditor(80.0);
const fcyPenalty = fcy.auditTransition(0, 84.5, 0.1);
assert.equal(fcyPenalty.compliant, false);
assert.equal(fcyPenalty.verdict, 'STEWARD_PENALTY_FCY_SPEEDING');

// 5. Solar Grip Evolution Model
const solar = new SolarGripEvolutionModel();
const hotDay = solar.predictTrackShift(31.0, 920, 10);
assert.equal(hotDay.compoundBias, 'SHIFT_TO_HARD_COMPOUND');

// 6. Driveshaft Fatigue Tracker
const ds = new DriveshaftFatigueTracker(1000.0);
const dsStatus = ds.logStintLoad(800.0, 2, 10);
assert.equal(dsStatus.inspectionRequired, true);

// 7. Out-lap Warmup Advisor
const warmup = new OutlapWarmupAdvisor();
const coldTrack = warmup.generateAdvice(62.0, 78.0, 18.0);
assert.equal(coldTrack.coachingCall, 'HEAVY_TRAIL_BRAKE_AND_HIGH_LATERAL_LOAD');

console.log('✓ Race control, strategy, weather, driveshaft, and out-lap tests passed.');
