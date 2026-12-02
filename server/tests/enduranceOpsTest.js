import assert from 'node:assert/strict';
import { TrafficLossEstimator } from '../automation/strategy/trafficLossEstimator.js';
import { SlipstreamTowPlanner } from '../automation/strategy/slipstreamTowPlanner.js';
import { PitBlendLineMonitor } from '../automation/stewards/pitBlendLineMonitor.js';
import { EngineMileageAuditor } from '../automation/inventory/engineMileageAuditor.js';
import { DriverConsistencyScorer } from '../automation/ai/driverConsistencyScorer.js';

console.log('--- RUNNING ENDURANCE OPERATIONS & DRIVER ANALYTICS TESTS ---');

// 1. Traffic Loss Estimator
const traffic = new TrafficLossEstimator();
const clear = traffic.estimateLapDelay(0);
assert.equal(clear.trafficSeverity, 'CLEAR_TRACK');
const heavy = traffic.estimateLapDelay(6, 22, 1.15, 0.75);
assert.equal(heavy.trafficSeverity, 'HEAVY_TRAFFIC_BOX_WINDOW');
assert.ok(heavy.expectedDelaySec >= 2.2);

// 2. Slipstream Tow Planner
const tow = new SlipstreamTowPlanner();
const sweetSpot = tow.evaluateGap(2.1, 70);
assert.equal(sweetSpot.releaseInstruction, 'GAP_OPTIMAL_PUSH_LAP');
assert.ok(sweetSpot.netLapDeltaSec > 0.3);
const dirtyAir = tow.evaluateGap(0.6, 55);
assert.equal(dirtyAir.releaseInstruction, 'BACK_OFF_DIRTY_AIR_LOSS');

// 3. Pit Blend Line Monitor
const blend = new PitBlendLineMonitor();
const legalExit = blend.auditZonePassage('pit_exit', 0.45, 0);
assert.equal(legalExit.verdict, 'LEGAL_BLEND_PASSAGE');
const violation = blend.auditZonePassage('pit_entry', -0.1, 2);
assert.equal(violation.crossed, true);
assert.equal(violation.stewardPenaltyRisk, 'FIVE_SECOND_TIME_PENALTY');

// 4. Engine Mileage Auditor
const engine = new EngineMileageAuditor(50.0);
const stint1 = engine.logStint(180, 90, 0);
assert.equal(stint1.engineHealthStatus, 'RACE_SPEC_HEALTHY');
assert.ok(stint1.remainingHours > 40);
const overRevStint = engine.logStint(60, 30, 6);
assert.equal(overRevStint.engineHealthStatus, 'REBUILD_REQUIRED_CRITICAL');

// 5. Driver Consistency Scorer
const scorer = new DriverConsistencyScorer();
const proScore = scorer.scoreStint([103820, 103910, 103855, 103890], [112.1, 112.4, 111.9, 112.2]);
assert.equal(proScore.rating, 'PRO_PLATINUM_CONSISTENCY');
assert.ok(proScore.consistencyScore > 95);

console.log('✓ Endurance operations and driver analytics tests passed.');
