import assert from 'node:assert/strict';
import { PitEntryBollardAuditor } from '../automation/stewards/pitEntryBollardAuditor.js';
import { FormationLapAuditor } from '../automation/stewards/formationLapAuditor.js';
import { GarageRepairTimeTracker } from '../automation/stewards/garageRepairTimeTracker.js';
import { BlueFlagEscalationTracker } from '../automation/stewards/blueFlagEscalationTracker.js';
import { BarometricStormDetector } from '../automation/weather/barometricStormDetector.js';
import { SprayHeadlightScatterModel } from '../automation/weather/sprayHeadlightScatterModel.js';
import { AltitudeAirMassModel } from '../automation/weather/altitudeAirMassModel.js';
import { PropshaftBacklashTracker } from '../automation/inventory/propshaftBacklashTracker.js';
import { BatteryImpedanceMonitor } from '../automation/inventory/batteryImpedanceMonitor.js';
import { RimBeadSlipTracker } from '../automation/inventory/rimBeadSlipTracker.js';
import { DriverFatigueDriftMonitor } from '../automation/ai/driverFatigueDriftMonitor.js';
import { AnomalyRootCauseExplainer } from '../automation/ai/anomalyRootCauseExplainer.js';

console.log('--- RUNNING STEWARDS, WEATHER, INVENTORY & AI MONITOR TESTS ---');

assert.equal(new PitEntryBollardAuditor().auditEntry(false, false).legal, false);
assert.equal(new FormationLapAuditor().auditSpacing(13.5, 90, false).tooFarBack, true);
assert.equal(new GarageRepairTimeTracker().evaluateRepairBudget(20, 120, 40, 100).worthRepairing, true);

const bf = new BlueFlagEscalationTracker(3);
bf.recordPanelPassage(false);
bf.recordPanelPassage(false);
assert.equal(bf.recordPanelPassage(false).riskLevel, 'IMMEDIATE_PENALTY_YIELD_NEXT_STRAIGHT');

assert.equal(new BarometricStormDetector().detectRapidDrop(1014, 1010.5).stormAlert, 'RAPID_STORM_CELL_ARRIVAL_STAGE_WETS');
assert.equal(new SprayHeadlightScatterModel().recommendBeamMode(65, 2, 90).recommendedBeam, 'LOW_BEAM_ANTI_GLARE');
assert.ok(new AltitudeAirMassModel().calculatePowerRetention(850, 25, 510).effectiveHorsepower < 510);

assert.equal(new PropshaftBacklashTracker(3.5).inspectPlay(3.8).replaceCoupler, true);
assert.equal(new BatteryImpedanceMonitor(18).auditCrankDrop(13.2, 9.8, 21).weakCrank, true);
assert.equal(new RimBeadSlipTracker().auditTireRotation('rl', 14.5).rebalanceNeeded, true);

assert.equal(new DriverFatigueDriftMonitor().evaluateStintFatigue(220, 315, 2, 80).fatigueDetected, true);
assert.equal(
    new AnomalyRootCauseExplainer().correlateChannels({ oilTempHigh: true, coolantTempHigh: true, aeroFrontDrop: true }).rootCause,
    'FRONT_GRILLE_AND_SPLITTER_GRASS_OR_RUBBER_DEBRIS_BLOCKAGE'
);

console.log('✓ Stewards, weather, inventory, and AI monitor tests passed.');
