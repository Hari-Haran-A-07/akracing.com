/**
 * Ajith Kumar Racing - Gap Convergence & Overtake Lap Predictor
 */
export class OvertakeLapPredictor {
    predictCatchAndPass(currentGapSec, closingDeltaPerLapSec, lapsRemaining, overtakeDeltaNeededSec = 0.85) {
        if (currentGapSec <= 0) {
            return { lapsToCatch: 0, overtakeProjected: true, verdict: 'ALREADY_AHEAD' };
        }
        if (closingDeltaPerLapSec <= 0.01) {
            return { lapsToCatch: null, overtakeProjected: false, verdict: 'GAP_STABLE_OR_WIDENING' };
        }

        const lapsToCatch = Math.ceil(currentGapSec / closingDeltaPerLapSec);
        const canPassBeforeFlag = lapsToCatch < lapsRemaining && closingDeltaPerLapSec >= overtakeDeltaNeededSec;

        return {
            lapsToCatch,
            projectedPassLapOffset: lapsToCatch,
            overtakeProjected: canPassBeforeFlag,
            verdict: canPassBeforeFlag
                ? `OVERTAKE_PROJECTED_IN_${lapsToCatch}_LAPS`
                : (lapsToCatch <= lapsRemaining ? 'CATCH_EXPECTED_BUT_PASS_DIFFICULT' : 'INSUFFICIENT_LAPS_TO_CATCH'),
        };
    }
}
