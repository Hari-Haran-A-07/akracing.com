import assert from 'node:assert/strict';
import { GridBoxAlignmentAuditor } from '../automation/stewards/gridBoxAlignmentAuditor.js';
import { CrosswindGustAnalyzer } from '../automation/weather/crosswindGustAnalyzer.js';
import { WheelBearingFatigueMonitor } from '../automation/inventory/wheelBearingFatigueMonitor.js';
import { RaceBriefingSynthesizer } from '../automation/ai/raceBriefingSynthesizer.js';

console.log('--- RUNNING GRID ALIGNMENT, CROSSWIND, BEARING & BRIEFING TESTS ---');

const grid = new GridBoxAlignmentAuditor();
const falseStart = grid.auditGridPlacement(4.0, 2.0, 0.25, true);
assert.equal(falseStart.illegalCreep, true);
assert.equal(falseStart.stewardStatus, 'FALSE_START_PENALTY_RISK');

const wind = new CrosswindGustAnalyzer();
const strongGust = wind.analyzeGustLoad(260, 48, 4.6);
assert.equal(strongGust.stabilityWarning, true);
assert.ok(strongGust.yawAngleDeg > 6.5);

const bearing = new WheelBearingFatigueMonitor();
const badHub = bearing.inspectCorner('fl', 3.6, 125.0, 3800);
assert.equal(badHub.verdict, 'CRITICAL_REPLACE_FL_HUB_IMMEDIATELY');

const briefing = new RaceBriefingSynthesizer();
const urgent = briefing.synthesizeBriefing({ fuelCritical: true, alternatorFault: true });
assert.equal(urgent.priorityTopCall, 'SHED_AUX_LOADS_CHECK_12V_BUS');
assert.equal(urgent.actionCount, 2);

console.log('✓ Grid alignment, crosswind gust, wheel bearing, and race briefing tests passed.');
