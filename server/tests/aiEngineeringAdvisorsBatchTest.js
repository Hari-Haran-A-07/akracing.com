import assert from 'node:assert/strict';
import { TireRemediationAdvisor } from '../automation/ai/tireRemediationAdvisor.js';
import { BrakingMarkerGrader } from '../automation/ai/brakingMarkerGrader.js';
import { PitScriptBuilder } from '../automation/ai/pitScriptBuilder.js';
import { MicroMistakeExplainer } from '../automation/ai/microMistakeExplainer.js';
import { ReliabilityRiskAggregator } from '../automation/ai/reliabilityRiskAggregator.js';
import { PaceCliffEarlyDetector } from '../automation/ai/paceCliffEarlyDetector.js';

console.log('--- RUNNING AI ENGINEERING ADVISORS BATCH TESTS ---');

assert.ok(new TireRemediationAdvisor().recommendFix('GRAINING_DETECTED').instruction.includes('SMOOTH'));
assert.ok(new BrakingMarkerGrader().gradeCorner([100, 101, 100.5, 99.8]).score > 90);
assert.equal(new PitScriptBuilder().buildCallout({ boxThisLap: true, tireCompound: 'SOFT', biasShift: '+1.0%' }), 'BOX THIS LAP FOR SOFT — BIAS +1.0%');
assert.equal(new MicroMistakeExplainer().explainCornerLoss('Turn 1', -1, 50, true).primaryCause, 'FRONT_LOCKUP_MISSED_APEX');
assert.equal(new ReliabilityRiskAggregator().scoreVehicleHealth({ engineTempRisk: 85, gearboxRisk: 80, brakeRisk: 75, electricalRisk: 60 }).status, 'CRITICAL_DNF_THREAT_MANAGE_CAR');
assert.equal(new PaceCliffEarlyDetector().detectCliffSlope([104.0, 104.5, 105.4]).cliffDetected, true);

console.log('✓ AI engineering advisors batch tests passed.');
