import assert from 'node:assert/strict';
import { IntercoolerEfficiencyMonitor } from '../automation/telemetry/intercoolerEfficiencyMonitor.js';
import { VvtCamPhaserMonitor } from '../automation/telemetry/vvtCamPhaserMonitor.js';
import { KnockRetardMonitor } from '../automation/telemetry/knockRetardMonitor.js';
import { RadiatorLouverOptimizer } from '../automation/telemetry/radiatorLouverOptimizer.js';
import { DiffCoolerBypassMonitor } from '../automation/telemetry/diffCoolerBypassMonitor.js';
import { BalanceBarBindDetector } from '../automation/telemetry/balanceBarBindDetector.js';
import { FlatSpotVibrationMonitor } from '../automation/telemetry/flatSpotVibrationMonitor.js';
import { ClutchBiteDriftCompensator } from '../automation/telemetry/clutchBiteDriftCompensator.js';
import { AlternatorDutyMonitor } from '../automation/telemetry/alternatorDutyMonitor.js';
import { AirjackLeakAuditor } from '../automation/telemetry/airjackLeakAuditor.js';

console.log('--- RUNNING TELEMETRY POWERTRAIN BATCH A TESTS ---');

assert.equal(new IntercoolerEfficiencyMonitor().evaluateCooling(120, 75, 25).heatSoaked, true);
assert.equal(new VvtCamPhaserMonitor().evaluatePhasers(22.0, 14.0, 2.6).diagnosis, 'LOW_OIL_PRESSURE_CAUSING_PHASER_LAG');
assert.equal(new KnockRetardMonitor().evaluateKnockEvents([1.2, 6.5, 0.5]).knockState, 'SEVERE_DETONATION_SWITCH_RICH_MAP');
assert.equal(new RadiatorLouverOptimizer().computeLouverTarget(90, 105, 270).mode, 'LOW_DRAG_STRAIGHT_LOUVER');
assert.equal(new DiffCoolerBypassMonitor().auditBypassState(112, 111, 85).valveStuckClosed, true);
assert.equal(new BalanceBarBindDetector().detectBind(60.0, 50, 50).bound, true);
assert.equal(new FlatSpotVibrationMonitor().analyzeCornerVibration('fl', 24.0, 24.5, 2.6).flatSpotDetected, true);
assert.equal(new ClutchBiteDriftCompensator().computeBiteOffset(52.0, 59.0).recalibrationNeeded, true);
assert.equal(new AlternatorDutyMonitor().evaluateExcitation(97.0, 13.0).saturated, true);
assert.equal(new AirjackLeakAuditor().auditHoldPressure(28.0, 25.5).leakDetected, true);

console.log('✓ Telemetry powertrain batch A tests passed.');
