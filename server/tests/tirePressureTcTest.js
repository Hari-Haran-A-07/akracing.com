import assert from 'node:assert/strict';
import { TirePressureCompensator } from '../automation/telemetry/tirePressureCompensator.js';
import { TractionControlModulator } from '../automation/telemetry/tractionControlModulator.js';

console.log('--- RUNNING TIRE PRESSURE & TRACTION CONTROL TESTS ---');

// 1. Tire Pressure Compensator tests
const tpc = new TirePressureCompensator(27.0);
const coldRec = tpc.calculateTargetColdPressure(22.0, 82.0, 0.02);
assert.ok(coldRec.recommendedColdPsi < 27.0, 'Cold pressure must be lower than hot target 27.0 PSI');
assert.ok(coldRec.recommendedColdPsi >= 16.0 && coldRec.recommendedColdPsi <= 26.5, 'Recommended cold PSI must stay within physical bounds');

const predictedHot = tpc.predictHotPressure(coldRec.recommendedColdPsi, 22.0, 82.0, 0.02);
assert.ok(Math.abs(predictedHot - 27.0) < 0.25, `Predicted hot pressure (${predictedHot}) should match target 27.0 PSI`);

const optimalEval = tpc.evaluateLiveWindow(27.2);
assert.equal(optimalEval.state, 'OPTIMAL_WINDOW');
assert.ok(optimalEval.gripEfficiency > 0.98);

const underEval = tpc.evaluateLiveWindow(25.4);
assert.equal(underEval.state, 'UNDER_INFLATED_SHOULDER_WEAR');

// 2. Traction Control Modulator tests
const tcDry = new TractionControlModulator(3);
const noSlip = tcDry.evaluateSlipIntervention(200, 205, 204, 'DRY');
assert.equal(noSlip.interventionMode, 'NONE');
assert.equal(noSlip.torqueCutPct, 0);

const mildSlip = tcDry.evaluateSlipIntervention(120, 132, 125, 'DRY'); // 10% slip vs ~7.9% target
assert.equal(mildSlip.interventionMode, 'IGNITION_TIMING_RETARD');
assert.ok(mildSlip.torqueCutPct > 0 && mildSlip.torqueCutPct <= 35);

const heavySlip = tcDry.evaluateSlipIntervention(100, 125, 120, 'WET'); // 25% slip on wet surface
assert.equal(heavySlip.interventionMode, 'CYLINDER_FUEL_CUT');
assert.ok(heavySlip.torqueCutPct >= 35);

console.log('✓ Tire pressure compensator and traction control modulator tests passed.');
