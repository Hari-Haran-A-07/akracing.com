import assert from 'node:assert/strict';
import { SteeringFluidMonitor } from '../automation/telemetry/steeringFluidMonitor.js';
import { DiffuserStallDetector } from '../automation/telemetry/diffuserStallDetector.js';
import { TrailBrakingScorer } from '../automation/telemetry/trailBrakingScorer.js';
import { KerbPinchFlatMonitor } from '../automation/telemetry/kerbPinchFlatMonitor.js';

console.log('--- RUNNING TELEMETRY DIAGNOSTICS BATCH 2 TESTS ---');

const steer = new SteeringFluidMonitor().evaluateSteeringCircuit(118, 65, 72);
assert.equal(steer.cavitationDrop, true);

const diff = new DiffuserStallDetector().detectDiffuserStall(34, 240, 220, 340);
assert.equal(diff.pressureCollapse, true);

const trail = new TrailBrakingScorer().scoreTurnEntry(75, 8, 55);
assert.ok(trail.trailScore > 85);
assert.equal(trail.coachingNote, 'TEXTBOOK_TRAIL_BRAKE_ROTATION');

const pinch = new KerbPinchFlatMonitor().evaluateKerbStrike('fr', 23.1, 3.6);
assert.equal(pinch.pinchRisk, true);

console.log('✓ Telemetry diagnostics batch 2 tests passed.');
