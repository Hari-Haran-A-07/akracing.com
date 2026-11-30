import { YawMomentController } from '../automation/telemetry/yawMomentController.js';
import { DamperVelocityHistogram } from '../automation/telemetry/damperVelocityHistogram.js';

console.log('--- RUNNING YAW MOMENT & DAMPER HISTOGRAM TESTS ---');

// Test Yaw Moment Controller
const ymc = new YawMomentController();
const torqueSplit = ymc.calculateTorqueVectoringSplit(15, 180, 0.12, 600);
console.assert(torqueSplit.outerWheelTorqueNm > torqueSplit.innerWheelTorqueNm, 'Outer wheel must receive more torque during cornering');
console.assert(torqueSplit.targetYawRate > 0, 'Target yaw rate should be positive for positive steering');

// Test Damper Velocity Histogram
const hist = new DamperVelocityHistogram();
hist.addVelocitySample(45);   // low bump
hist.addVelocitySample(60);   // low bump
hist.addVelocitySample(-30);  // low rebound
hist.addVelocitySample(210);  // high bump (curb strike)
const dist = hist.getDistribution();
console.assert(dist.totalSamples === 4, 'Must count 4 samples');
console.assert(dist.lowBumpPct === 50, 'Low bump should be 50%');
console.assert(dist.highBumpPct === 25, 'High bump should be 25%');

console.log('✓ Yaw moment and damper velocity histogram tests passed.');
