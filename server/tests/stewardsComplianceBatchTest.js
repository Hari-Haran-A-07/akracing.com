import assert from 'node:assert/strict';
import { UnsafeWheelReleaseAuditor } from '../automation/stewards/unsafeWheelReleaseAuditor.js';
import { ChicaneGiveBackVerifier } from '../automation/stewards/chicaneGiveBackVerifier.js';
import { RainLightComplianceMonitor } from '../automation/stewards/rainLightComplianceMonitor.js';
import { DefensiveWeaveDetector } from '../automation/stewards/defensiveWeaveDetector.js';
import { DriverRestComplianceAuditor } from '../automation/stewards/driverRestComplianceAuditor.js';
import { QualiParcFermeAuditor } from '../automation/stewards/qualiParcFermeAuditor.js';
import { PitBoxLineEncroachmentMonitor } from '../automation/stewards/pitBoxLineEncroachmentMonitor.js';

console.log('--- RUNNING STEWARDS COMPLIANCE BATCH TESTS ---');

assert.equal(new UnsafeWheelReleaseAuditor().auditFastLaneGap(20, 60, 2.6).clearToMerge, false);
assert.equal(new ChicaneGiveBackVerifier().verifyGiveBack(0.4, 0.2, false, false).compliant, false);
assert.equal(new RainLightComplianceMonitor().auditRainLight(true, 120).compliant, false);
assert.equal(new DefensiveWeaveDetector().auditDirectionChanges(2, false).violation, true);
assert.equal(new DriverRestComplianceAuditor().auditRestInterval(45, 60).clearedToDrive, false);
assert.equal(new QualiParcFermeAuditor().auditGarageActions({ tirePressureAdjusted: true }).parcFermeLegal, false);
assert.equal(new PitBoxLineEncroachmentMonitor().auditCrewPosition(false, 2).infringement, true);

console.log('✓ Stewards compliance batch tests passed.');
