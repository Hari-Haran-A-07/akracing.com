/**
 * Ajith Kumar Racing - Pit-Window Thermal Undercut vs Overcut Delta Solver
 */
export class ThermalUndercutSolver {
    solveThreeLapDelta(oldTirePaceLossPerLapSec, coldOutlapPenaltySec, freshTireGainPerLapSec, cleanAirBonusSec = 0.25) {
        // 3-lap comparison: pitting now (fresh outlap + 2 fast laps) vs staying out 3 more laps on worn rubber
        const undercutTimeGainSec = (freshTireGainPerLapSec * 2 + cleanAirBonusSec * 3) - coldOutlapPenaltySec;
        const overcutTimeCostSec = oldTirePaceLossPerLapSec * (1 + 2 + 3);
        const netUndercutAdvantageSec = undercutTimeGainSec + overcutTimeCostSec;

        return {
            undercutTimeGainSec: parseFloat(undercutTimeGainSec.toFixed(3)),
            overcutTimeCostSec: parseFloat(overcutTimeCostSec.toFixed(3)),
            netUndercutAdvantageSec: parseFloat(netUndercutAdvantageSec.toFixed(3)),
            recommendedCall: netUndercutAdvantageSec > 0.6 ? 'EXECUTE_UNDERCUT_NOW' : 'STAY_OUT_FOR_OVERCUT',
        };
    }
}
