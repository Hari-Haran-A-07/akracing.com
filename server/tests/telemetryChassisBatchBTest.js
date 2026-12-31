import assert from 'node:assert/strict';
import { ReboundCavitationDetector } from '../automation/telemetry/reboundCavitationDetector.js';
import { FuelCouplingPressureMonitor } from '../automation/telemetry/fuelCouplingPressureMonitor.js';
import { SkidSparkWearEstimator } from '../automation/telemetry/skidSparkWearEstimator.js';
import { SteeringZeroCalibrator } from '../automation/telemetry/steeringZeroCalibrator.js';
import { TireWarmupRateTracker } from '../automation/telemetry/tireWarmupRateTracker.js';
import { BrakeDuctBlankingOptimizer } from '../automation/telemetry/brakeDuctBlankingOptimizer.js';
import { GearCutTorqueSpikeMonitor } from '../automation/telemetry/gearCutTorqueSpikeMonitor.js';
import { YawStabilityInterventionLogger } from '../automation/telemetry/yawStabilityInterventionLogger.js';
import { PacketCrcIntegrityVerifier } from '../automation/telemetry/packetCrcIntegrityVerifier.js';
import { DcdcConverterMonitor } from '../automation/telemetry/dcdcConverterMonitor.js';

console.log('--- RUNNING TELEMETRY CHASSIS BATCH B TESTS ---');

assert.equal(new ReboundCavitationDetector().detectCavitation(-460, 20, 99).cavitationRisk, true);
assert.equal(new FuelCouplingPressureMonitor().auditRefuelCoupling(true, 210).safeToFlow, false);
assert.equal(new SkidSparkWearEstimator().estimateLapWearMm(2500, 280).highWearWarning, true);
assert.equal(new SteeringZeroCalibrator().computeZeroTrim(2.5, 0.02).needsRecal, true);
assert.ok(new TireWarmupRateTracker().evaluateWarmupSlope(52, 70, 90, 82).etaSecondsToTarget > 0);
assert.equal(new BrakeDuctBlankingOptimizer().recommendBlankingPct(12, 390).recommendedBlankingPct, 75);
assert.equal(new GearCutTorqueSpikeMonitor().evaluateUpshiftShock(1020, 520).excessiveShock, true);

const yawLog = new YawStabilityInterventionLogger();
for (let i = 0; i < 5; i++) yawLog.logEvent(3, 0.2, 15);
assert.equal(yawLog.logEvent(4, 0.01, 0).overworkedRearControl, true);

const crc = new PacketCrcIntegrityVerifier();
const buf = Buffer.from([0x41, 0x4b, 0x52]);
const check = crc.computeCrc16(buf);
assert.equal(crc.verifyPacket(buf, check).valid, true);
assert.equal(crc.verifyPacket(buf, check ^ 1).valid, false);

assert.equal(new DcdcConverterMonitor().evaluateConverter(1000, 820, 98, 120).fault, true);

console.log('✓ Telemetry chassis batch B tests passed.');
