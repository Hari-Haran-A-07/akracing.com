import assert from 'node:assert/strict';
import { SafetyCarRestartPlanner } from '../automation/strategy/scRestartPlanner.js';
import { StintComplianceMonitor } from '../automation/stewards/stintComplianceMonitor.js';
import { AquaplaningRiskModel } from '../automation/weather/aquaplaningRiskModel.js';

console.log('--- RUNNING RACE OPS, STINT COMPLIANCE & AQUAPLANING TESTS ---');

// 1. Safety Car Restart Planner
const scPlanner = new SafetyCarRestartPlanner();
const coldWithFuel = scPlanner.planRestartPrep(58.0, 190.0, 2.5, 1);
assert.equal(coldWithFuel.strategyMode, 'AGGRESSIVE_THERMAL_PREP');
assert.ok(coldWithFuel.weavingIntensityPct > 0);
assert.ok(coldWithFuel.brakeDragPct > 0);

const coldNoFuel = scPlanner.planRestartPrep(60.0, 200.0, 0.2, 2);
assert.equal(coldNoFuel.strategyMode, 'FUEL_CRITICAL_COAST_ONLY');
assert.equal(coldNoFuel.brakeDragPct, 0);

// 2. Stint Compliance Monitor
const monitor = new StintComplianceMonitor(65.0, 75.0);
const boxSoon = monitor.auditDriverStint('Ajith Kumar', 62.0, 1.8);
assert.equal(boxSoon.status, 'BOX_IMMEDIATELY_STINT_LIMIT');
assert.equal(boxSoon.estimatedLapsBeforePenalty, 1);

const validPit = monitor.auditPitDwellTime(100000, 178500); // 78.5s
assert.equal(validPit.compliant, true);
assert.equal(validPit.verdict, 'MANDATORY_STOP_VALID');

const shortPit = monitor.auditPitDwellTime(100000, 170000); // 70.0s
assert.equal(shortPit.compliant, false);
assert.equal(shortPit.verdict, 'STOP_AND_GO_SHORT_PIT_VIOLATION');

// 3. Aquaplaning Risk Model
const hydro = new AquaplaningRiskModel();
const deepWaterHighSpeed = hydro.assessSectorRisk(275, 27.0, 2.5, 5.0);
assert.equal(deepWaterHighSpeed.riskLevel, 'CRITICAL_AQUAPLANING');
assert.equal(deepWaterHighSpeed.recommendedAction, 'LIFT_THROTTLE_STRAIGHT_WHEEL');

const freshWetsLowWater = hydro.assessSectorRisk(180, 28.0, 6.0, 1.5);
assert.equal(freshWetsLowWater.riskLevel, 'LOW');

console.log('✓ Race ops, stint compliance, and aquaplaning tests passed.');
