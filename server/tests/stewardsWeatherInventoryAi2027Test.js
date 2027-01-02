import assert from 'node:assert/strict';
import { auditVscMiniSectorCompliance } from '../automation/stewards/virtualSafetyCarDeltaAuditor.js';
import { auditTireBarcodeSetRules } from '../automation/stewards/tireAllocationBarcodeAuditor.js';
import { estimateOilingGripDecay } from '../automation/weather/trackSurfaceOilingGripEstimator.js';
import { auditFireSuppressionCharge } from '../automation/inventory/fireBottlePressureTempAuditor.js';
import { auditHarnessWebbingHomologation } from '../automation/inventory/harnessWebbingExpiryAuditor.js';
import { scoreOvertakeOpportunity } from '../automation/ai/overtakeOpportunityConfidenceScorer.js';

console.log('--- RUNNING 2027 STEWARDS, WEATHER, INVENTORY & AI TESTS ---');

const vsc = auditVscMiniSectorCompliance({ miniSectorDeltasSec: [0.1, -0.45, 0.25], maxNegativeExcursionSec: -0.3, endDeltaSec: -0.05 });
assert.equal(vsc.violation, true);
assert.equal(vsc.penaltyRisk, 'FIVE_SEC_TIME_PENALTY');

const barcode = auditTireBarcodeSetRules({
  fittedBarcodes: ['B1', 'B2', 'B3', 'B4'],
  registeredInventory: [
    { id: 'B1', compound: 'SOFT' },
    { id: 'B2', compound: 'SOFT' },
    { id: 'B3', compound: 'SOFT' },
    { id: 'B4', compound: 'SOFT' },
  ],
  q2BestBarcodes: ['B1', 'B2', 'B3', 'B4'],
  raceStartedDry: true,
});
assert.equal(barcode.legal, true);

const oilEarly = estimateOilingGripDecay({ spillSeverity: 0.8, absorbentApplied: true, lapsSinceCleanup: 0, carsPassedSinceCleanup: 2 });
const oilLater = estimateOilingGripDecay({ spillSeverity: 0.8, absorbentApplied: true, lapsSinceCleanup: 5, carsPassedSinceCleanup: 40 });
assert.ok(oilLater.effectiveGripCoeff > oilEarly.effectiveGripCoeff);

const firePass = auditFireSuppressionCharge({ cylinderBar: 15.0, ambientTempC: 30, minNominalBarAt20C: 13.5, armedSwitch: true, expiryIso: '2028-06-01', referenceDateIso: '2027-01-02' });
assert.equal(firePass.scrutineeringPass, true);

const harnessFail = auditHarnessWebbingHomologation({ fiaStandard: '8853-2016', expiryYear: 2028, peakImpactG: 26, uvHours: 100, currentYear: 2027 });
assert.equal(harnessFail.replaceImmediately, true);

const passScore = scoreOvertakeOpportunity({ speedDeltaKmh: 18, slipstreamGapMeters: 10, brakingAdvantageM: 12, defenderDefenseIndex: 0.2, tireLifeDeltaLaps: -6, wetTrack: false });
assert.equal(passScore.recommendation, 'COMMIT_INSIDE_BRAKING');
assert.ok(passScore.confidencePct >= 72);

console.log('✓ 2027 stewards, weather, inventory, and AI advisor tests passed.');
