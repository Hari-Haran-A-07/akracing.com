import assert from 'node:assert/strict';
import { DriverDriveTimePlanner } from '../automation/strategy/driverDriveTimePlanner.js';
import { MandatoryPitWindowOptimizer } from '../automation/strategy/mandatoryPitWindowOptimizer.js';
import { TireSetAllocationPlanner } from '../automation/strategy/tireSetAllocationPlanner.js';
import { FuelFlowMarginSolver } from '../automation/strategy/fuelFlowMarginSolver.js';
import { FcyEarlyBoxSolver } from '../automation/strategy/fcyEarlyBoxSolver.js';
import { QualiTowSpacingPredictor } from '../automation/strategy/qualiTowSpacingPredictor.js';
import { WetDryReadinessTimer } from '../automation/strategy/wetDryReadinessTimer.js';
import { ChampionshipPointsCalculator } from '../automation/strategy/championshipPointsCalculator.js';
import { DawnGripShiftForecaster } from '../automation/strategy/dawnGripShiftForecaster.js';
import { HybridDeploySectorPlanner } from '../automation/strategy/hybridDeploySectorPlanner.js';

console.log('--- RUNNING ENDURANCE STRATEGY SUITE DEC 25 TESTS ---');

const drive = new DriverDriveTimePlanner().auditRaceDriveBalance(520, 120, 180, 540);
assert.equal(drive.rosterDirective, 'CAP_REACHED_SWAP_DRIVER_IMMEDIATELY');

const win = new MandatoryPitWindowOptimizer().selectBestWindowLap([
    { lap: 18, expectedTrafficDelaySec: 3.1, tireDegLossSec: 0.2 },
    { lap: 20, expectedTrafficDelaySec: 0.6, tireDegLossSec: 0.5 },
]);
assert.equal(win.recommendedPitLap, 20);

const setRec = new TireSetAllocationPlanner().recommendSetForSession([
    { id: 'S1', condition: 'GOOD', heatCycles: 2, lapsRun: 14 },
    { id: 'S2', condition: 'GOOD', heatCycles: 0, lapsRun: 0 },
], 'QUALI');
assert.equal(setRec.selectedSetId, 'S2');

const rig = new FuelFlowMarginSolver().calculateRigStopTime(46.4, 2.32, 2.4);
assert.equal(rig.totalRigSec, 22.4);

const fcy = new FcyEarlyBoxSolver().evaluateLateCommit(300, 216, true, false); // 300 / 60 = 5.0s
assert.equal(fcy.shouldCommitBox, true);

const qSpacing = new QualiTowSpacingPredictor().assessOutlapPack(5, 2.2, 4.0);
assert.equal(qSpacing.congested, true);

const crew = new WetDryReadinessTimer().evaluateCrewReadiness(73, 75, true);
assert.equal(crew.readyForInstantStop, true);

const pts = new ChampionshipPointsCalculator().evaluateTitleScenario(165, 110, 2, 25);
assert.equal(pts.mathematicallyClinched, true);

const dawn = new DawnGripShiftForecaster().forecastSunriseShift(23, 9, 'SOFT');
assert.equal(dawn.compoundAdvice, 'PREPARE_MEDIUM_OR_HARD_AS_SUNRISE_WARMS_TRACK');

const deploy = new HybridDeploySectorPlanner().allocateEnergy(2.0, true);
assert.equal(deploy.s1Mj, 0.9);
assert.equal(deploy.s3Mj, 0.8);

console.log('✓ Endurance strategy suite tests passed.');
