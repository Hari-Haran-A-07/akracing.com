import assert from 'node:assert/strict';
import { startTimer } from '../utils/performanceTimer.js';
import { HybridHarvestController } from '../automation/telemetry/hybridHarvestController.js';
import { CamberGradientAnalyzer } from '../automation/telemetry/camberGradientAnalyzer.js';
import { GpsBeaconVerifier } from '../automation/telemetry/gpsBeaconVerifier.js';

console.log('--- RUNNING HYBRID, IMO CAMBER, GPS BEACON & TIMER TESTS ---');

// 1. Performance Timer precision methods
const timer = startTimer();
let acc = 0;
for (let i = 0; i < 5000; i++) acc += i;
assert.ok(acc > 0);
assert.ok(timer.stopUs() >= 0);
assert.ok(timer.stopExactMs() >= 0);

// 2. Hybrid Harvest Controller
const hybrid = new HybridHarvestController(2.0, 56.0);
const activeRegen = hybrid.evaluateEnergyWindow(62.0, 44.0, 0.8, 70.0);
assert.equal(activeRegen.harvestMode, 'REGEN_ACTIVE');
assert.equal(activeRegen.deployAllowed, true);
assert.equal(activeRegen.maxRegenKw, 120.0);

const hotBattery = hybrid.evaluateEnergyWindow(55.0, 58.0, 0.5, 80.0);
assert.equal(hotBattery.harvestMode, 'THERMAL_DERATE_COAST_COOLING');
assert.equal(hotBattery.deployAllowed, false);

// 3. Camber Gradient Analyzer
const camber = new CamberGradientAnalyzer();
const overCamber = camber.analyzeTreadStrip(106.0, 96.0, 88.0);
assert.equal(overCamber.setupDiagnosis, 'EXCESSIVE_NEGATIVE_CAMBER');
const overInflated = camber.analyzeTreadStrip(90.0, 102.0, 89.0);
assert.equal(overInflated.setupDiagnosis, 'CENTER_CROWN_OVERINFLATED');

// 4. GPS Beacon Verifier
const gps = new GpsBeaconVerifier();
const cleanLock = gps.auditLockQuality(12, 0.9, 250.0, 251.2, 1.5);
assert.equal(cleanLock.gpsLockHealthy, true);
assert.equal(cleanLock.timingGrade, 'FIA_HOMOLOGATED_TIMING');

const degradedLock = gps.auditLockQuality(4, 3.1, 210.0, 232.0, 11.0);
assert.equal(degradedLock.gpsLockHealthy, false);
assert.equal(degradedLock.timingGrade, 'BEACON_JITTER_WARNING');

console.log('✓ Hybrid harvest, IMO camber, GPS beacon, and timer tests passed.');
