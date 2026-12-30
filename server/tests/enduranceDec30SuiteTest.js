import assert from 'node:assert/strict';
import { ToneWheelDropoutDetector } from '../automation/telemetry/toneWheelDropoutDetector.js';
import { FuelRailPulseMonitor } from '../automation/telemetry/fuelRailPulseMonitor.js';
import { DrsFlapLagMonitor } from '../automation/telemetry/drsFlapLagMonitor.js';
import { ScPackCompressionEstimator } from '../automation/strategy/scPackCompressionEstimator.js';
import { CompoundCrossoverComparator } from '../automation/strategy/compoundCrossoverComparator.js';
import { CockpitVisibilityScheduler } from '../automation/strategy/cockpitVisibilityScheduler.js';
import { PitCrewPpeAuditor } from '../automation/stewards/pitCrewPpeAuditor.js';
import { VscEndingBufferMonitor } from '../automation/stewards/vscEndingBufferMonitor.js';
import { TwilightCoolingCurveModel } from '../automation/weather/twilightCoolingCurveModel.js';
import { BrakeBobbinPlayMonitor } from '../automation/inventory/brakeBobbinPlayMonitor.js';
import { QualiPushAbortAdvisor } from '../automation/ai/qualiPushAbortAdvisor.js';

console.log('--- RUNNING ENDURANCE DEC 30 SUITE TESTS ---');

const tone = new ToneWheelDropoutDetector().detectDropouts({ fl: 210, fr: 209, rl: 90, rr: 210 }, false);
assert.equal(tone.faultDetected, true);
assert.deepEqual(tone.dropoutCorners, ['rl']);

const rail = new FuelRailPulseMonitor(6.5, 4.5).evaluateInjectionHealth(7.2, 2.0, -3.5);
assert.equal(rail.damperFault, true);
assert.equal(rail.injectorImbalance, true);

const drs = new DrsFlapLagMonitor(140).auditFlapClose(180, false, 260);
assert.equal(drs.stuckOpen, true);

const comp = new ScPackCompressionEstimator().estimateCompression(14.5, 2, 0.65, 2);
assert.equal(comp.tactic, 'TAKE_FREE_TIRE_STOP_LEAD_EVAPORATING');

const cross = new CompoundCrossoverComparator().compareStints(20, [
    { name: 'SOFT', baseLapSec: 103.2, warmupLossSec: 0.2, degSlopeSec: 0.20, cliffLap: 12 },
    { name: 'MEDIUM', baseLapSec: 103.7, warmupLossSec: 0.6, degSlopeSec: 0.08, cliffLap: 24 },
]);
assert.equal(cross.recommendedCompound, 'MEDIUM');

const vis = new CockpitVisibilityScheduler().scheduleVisibilityLoads(14.0, 1.8, 12.0);
assert.equal(vis.wiperSpeed, 'FAST_CONTINUOUS');
assert.equal(vis.defrosterDutyPct, 100);

const ppe = new PitCrewPpeAuditor().auditRefuelSafety({ allVisorsClosed: false, balaclavasWorn: true, fireExtinguisherManned: true, deadmanValveTested: true });
assert.equal(ppe.refuelAuthorized, false);

const vscEnd = new VscEndingBufferMonitor().evaluateTransition(true, false, 0.08, 92.0);
assert.equal(vscEnd.advice, 'HOLD_DELTA_POSITIVE_WAIT_FOR_GREEN_PANELS');

const dusk = new TwilightCoolingCurveModel().projectTwilightDrop(34.0, 12.0, 30);
assert.equal(dusk.projectedAsphaltTempC, 28.0);
assert.equal(dusk.recommendedColdBumpPsi, 0.24);

const bobbin = new BrakeBobbinPlayMonitor(0.85).inspectCornerBobbins('fr', 0.90, 18.0);
assert.equal(bobbin.replaceBobbins, true);

const qAdv = new QualiPushAbortAdvisor().evaluateAfterSector2(250, 310, false, true);
assert.equal(qAdv.shouldAbort, true);

console.log('✓ All 11 Dec 30 endurance horizon modules passed.');
