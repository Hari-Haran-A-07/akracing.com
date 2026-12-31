import assert from 'node:assert/strict';
import { SplitterHoneycombTracker } from '../automation/inventory/splitterHoneycombTracker.js';
import { ShiftForkWearAuditor } from '../automation/inventory/shiftForkWearAuditor.js';
import { OilHoseCycleTracker } from '../automation/inventory/oilHoseCycleTracker.js';
import { WheelStudStretchAuditor } from '../automation/inventory/wheelStudStretchAuditor.js';
import { WishboneClevisMonitor } from '../automation/inventory/wishboneClevisMonitor.js';
import { FuelBladderLifeTracker } from '../automation/inventory/fuelBladderLifeTracker.js';

console.log('--- RUNNING INVENTORY HARDWARE BATCH TESTS ---');

const spl = new SplitterHoneycombTracker(80);
spl.logFloorHit(6.5, 240);
assert.equal(spl.logFloorHit(6.5, 240).delaminationRisk, true);

assert.equal(new ShiftForkWearAuditor().auditShiftSignature(2, 1100).forkBentRisk, true);
assert.equal(new OilHoseCycleTracker(60).logRunningHours(45, 130).replaceLines, true);
assert.equal(new WheelStudStretchAuditor(10).recordWheelChange(11).replaceSpindleNut, true);
assert.equal(new WishboneClevisMonitor().evaluateCornerLoads('rl', 4.1, 0).crackInspectionRequired, true);
assert.equal(new FuelBladderLifeTracker().auditCertification(62, 60, false).legalToRace, false);

console.log('✓ Inventory hardware batch tests passed.');
