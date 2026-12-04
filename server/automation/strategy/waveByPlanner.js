/**
 * Ajith Kumar Racing - Safety Car Lapped Traffic Wave-By & Restart Planner
 * Assesses whether race control wave-by protocol clears lapped traffic separating us from the leader.
 */
export class WaveByPlanner {
    evaluateRestartTraffic(lappedCarsBetweenUs, lapsRemainingUnderSc, raceControlWaveByAuthorized = true) {
        if (lappedCarsBetweenUs <= 0) {
            return {
                lappedCarsBetweenUs: 0,
                expectedClearAtRestart: true,
                restartTactic: 'NO_INTERVENING_TRAFFIC_ATTACK_P1',
            };
        }

        const expectedClearAtRestart = raceControlWaveByAuthorized && lapsRemainingUnderSc >= 1;
        const projectedTimeCostIfBlockedSec = expectedClearAtRestart ? 0.0 : lappedCarsBetweenUs * 1.35;

        return {
            lappedCarsBetweenUs,
            expectedClearAtRestart,
            projectedTimeCostIfBlockedSec: parseFloat(projectedTimeCostIfBlockedSec.toFixed(2)),
            restartTactic: expectedClearAtRestart
                ? 'STAY_CLOSE_WAIT_FOR_WAVE_BY_CLEARANCE'
                : 'AGGRESSIVE_SLIPSTREAM_CLEAR_LAPPED_PACK_TURN_1',
        };
    }
}
