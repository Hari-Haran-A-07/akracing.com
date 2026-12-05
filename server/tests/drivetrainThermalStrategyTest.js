import assert from 'node:assert/strict';
import { DifferentialLockAnalyzer } from '../automation/telemetry/differentialLockAnalyzer.js';
import { AlternatorHealthMonitor } from '../automation/telemetry/alternatorHealthMonitor.js';
import { FuelStarvationGuard } from '../automation/strategy/fuelStarvationGuard.js';
import { ThermalUndercutSolver } from '../automation/strategy/thermalUndercutSolver.js';

console.log('--- RUNNING DRIVETRAIN, ALTERNATOR, STARVATION & UNDERCUT TESTS ---');

const lsd = new DifferentialLockAnalyzer(45, 60, 95);
const spinExit = lsd.evaluateLockingBehavior(140, 162, 95, 0);
assert.equal(spinExit.phase, 'POWER_EXIT');
assert.equal(spinExit.diagnosis, 'CLUTCH_PLATES_SLIPPING_INCREASE_PRELOAD');

const alt = new AlternatorHealthMonitor();
const diodeFault = alt.evaluateAlternator(152, 410, 12.8);
assert.equal(diodeFault.diodeFaultDetected, true);
assert.equal(diodeFault.healthState, 'RECTIFIER_OR_STATOR_FAILURE_IMMINENT');

const guard = new FuelStarvationGuard();
const starved = guard.assessPickupRisk(2.5, 1.9, 3.8);
assert.equal(starved.starvationRisk, true);
assert.equal(starved.riskStatus, 'CRITICAL_FUEL_STARVATION_BOX_THIS_LAP');

const solver = new ThermalUndercutSolver();
const uc = solver.solveThreeLapDelta(0.45, 1.4, 0.7, 0.3);
assert.equal(uc.recommendedCall, 'EXECUTE_UNDERCUT_NOW');
assert.ok(uc.netUndercutAdvantageSec > 0.6);

console.log('✓ Differential lock, alternator health, fuel starvation, and thermal undercut tests passed.');
