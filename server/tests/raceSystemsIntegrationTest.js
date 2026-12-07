import assert from 'node:assert/strict';
import { RollStiffnessAnalyzer } from '../automation/telemetry/rollStiffnessAnalyzer.js';
import { HydraulicShiftMonitor } from '../automation/telemetry/hydraulicShiftMonitor.js';
import { HeatExchangerMonitor } from '../automation/telemetry/heatExchangerMonitor.js';
import { StintBottleneckSolver } from '../automation/strategy/stintBottleneckSolver.js';
import { WheelNutTorqueMonitor } from '../automation/strategy/wheelNutTorqueMonitor.js';
import { RedFlagRestartAuditor } from '../automation/stewards/redFlagRestartAuditor.js';
import { TrackRubberingModel } from '../automation/weather/trackRubberingModel.js';
import { SteeringLinkageFatigueTracker } from '../automation/inventory/steeringLinkageFatigueTracker.js';
import { TheoreticalLapPredictor } from '../automation/ai/theoreticalLapPredictor.js';

console.log('--- RUNNING RACE SYSTEMS INTEGRATION SUITE TESTS ---');

const lltd = new RollStiffnessAnalyzer().calculateLltd(7, 1, 200, 150);
assert.equal(lltd.balanceBias, 'HIGH_FRONT_LLTD_UNDERSTEER');

const hyd = new HydraulicShiftMonitor().evaluateCircuit(32.5, 450, 82);
assert.equal(hyd.status, 'CRITICAL_MISSED_SHIFT_LOCKOUT_RISK');

const hx = new HeatExchangerMonitor().evaluateExchanger(132, 107, 25, 250);
assert.equal(hx.pitInstruction, 'CLEAR_RADIATOR_GRILLE_DEBRIS_NEXT_STOP');

const stint = new StintBottleneckSolver().solveMaxStint(110, 3.8, 35);
assert.equal(stint.bottleneck, 'FUEL_TANK_LIMITED');
assert.equal(stint.optimalPitLap, 28);

const gunMonitor = new WheelNutTorqueMonitor();
const looseWheel = gunMonitor.auditWheelGuns({
    fl: { peakTorqueNm: 560, engagementTurns: 5.0 },
    fr: { peakTorqueNm: 410, engagementTurns: 4.8 },
    rl: { peakTorqueNm: 550, engagementTurns: 5.1 },
    rr: { peakTorqueNm: 545, engagementTurns: 4.9 },
});
assert.equal(looseWheel.allCornersSecured, false);
assert.equal(looseWheel.faults[0].issue, 'INSUFFICIENT_CLAMP_TORQUE');

const redFlag = new RedFlagRestartAuditor().auditWorkPerformed({ refueled: true }, { allowRefueling: false });
assert.equal(redFlag.compliant, false);
assert.equal(redFlag.gridVerdict, 'DEMOTE_TO_PIT_LANE_START');

const rubber = new TrackRubberingModel().evaluateSurfaceEvolution(120, 0);
assert.equal(rubber.trackState, 'RUBBERED_IN_HIGH_GRIP');
assert.equal(rubber.overtakingAdvisory, 'HIGH_MARBLES_OFF_LINE_BRAKE_EARLY');

const tieRod = new SteeringLinkageFatigueTracker(100.0).logImpactEvents(3.5, 5.0);
assert.equal(tieRod.alignmentCheckRequired, true);

const theo = new TheoreticalLapPredictor().analyzeSectors([
    { s1Ms: 34000, s2Ms: 41500, s3Ms: 28200 },
    { s1Ms: 34400, s2Ms: 41000, s3Ms: 28000 },
]);
assert.equal(theo.theoreticalBestMs, 103000);
assert.equal(theo.actualBestMs, 103400);
assert.equal(theo.prioritySector, 'S1');

console.log('✓ Roll stiffness, hydraulics, heat exchanger, bottleneck, wheel nut, red flag, rubbering, linkage, and theoretical lap tests passed.');
