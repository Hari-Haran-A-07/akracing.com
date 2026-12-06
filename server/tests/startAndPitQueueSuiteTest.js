import assert from 'node:assert/strict';
import { validateTelemetryFrame } from '../automation/telemetry/telemetryValidator.js';
import { LaunchControlOptimizer } from '../automation/telemetry/launchControlOptimizer.js';
import { DoubleStackSolver } from '../automation/strategy/doubleStackSolver.js';
import { SlowZoneComplianceMonitor } from '../automation/stewards/slowZoneComplianceMonitor.js';

console.log('--- RUNNING VALIDATOR, LAUNCH CONTROL, DOUBLE-STACK & SLOW ZONE TESTS ---');

// 1. Telemetry Validator edge cases (NaN & float gear)
const nanFrame = validateTelemetryFrame({
    speedKmh: NaN,
    rpm: 7000,
    gear: 3.5,
    throttlePct: 80,
    brakePct: 0,
});
assert.equal(nanFrame.valid, false);
assert.ok(nanFrame.errors.some((e) => e.includes('speedKmh')));
assert.ok(nanFrame.errors.some((e) => e.includes('gear')));

// 2. Launch Control Optimizer
const lc = new LaunchControlOptimizer(3100);
const wetWin = lc.getTargetLaunchWindow('WET', 22.0);
const dryWin = lc.getTargetLaunchWindow('DRY', 36.0);
assert.ok(dryWin.targetRpm > wetWin.targetRpm);

const bogDown = lc.evaluateLaunchTrace(2650, 78.0, 0.02);
assert.equal(bogDown.launchState, 'BOG_DOWN_ANTI_STALL_RISK');

const wheelspin = lc.evaluateLaunchTrace(6100, 50.0, 0.31);
assert.equal(wheelspin.launchState, 'EXCESSIVE_WHEELSPIN_LAUNCH');

// 3. Double-Stack Solver
const ds = new DoubleStackSolver();
const splitCall = ds.evaluateDoubleStack(6.0, 22.0, 3.2);
assert.equal(splitCall.recommendation, 'SPLIT_STRATEGY_CAR2_STAY_OUT_ONE_LAP');
assert.equal(splitCall.estimatedQueueWaitSec, 18.0);

const stackCall = ds.evaluateDoubleStack(25.0, 22.0, 3.2);
assert.equal(stackCall.recommendation, 'DOUBLE_STACK_BOTH_CARS_THIS_LAP');
assert.equal(stackCall.estimatedQueueWaitSec, 0);

// 4. Slow Zone Compliance Monitor
const sz = new SlowZoneComplianceMonitor(60.0);
const legalSz = sz.auditSlowZone(true, 60.2, 0);
assert.equal(legalSz.compliant, true);
assert.equal(legalSz.verdict, 'SLOW_ZONE_COMPLIANT');

const speedingSz = sz.auditSlowZone(true, 68.4, 0);
assert.equal(speedingSz.compliant, false);
assert.equal(speedingSz.verdict, 'STOP_AND_GO_SLOW_ZONE_SPEEDING');

console.log('✓ Hardened validator, launch control, double-stack, and slow zone tests passed.');
