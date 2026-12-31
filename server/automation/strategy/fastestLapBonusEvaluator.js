/**
 * Ajith Kumar Racing - Late-Race Fastest-Lap Bonus Point Free-Stop Evaluator
 */
export class FastestLapBonusEvaluator {
    evaluateFreeStop(gapBehindSec, pitLossSec, lapsRemaining, currentTrackPos) {
        const freeStopSafe = gapBehindSec >= (pitLossSec + 2.5) && lapsRemaining >= 3 && currentTrackPos <= 10;
        return {
            freeStopSafe,
            marginBehindAfterStopSec: parseFloat((gapBehindSec - pitLossSec).toFixed(2)),
            call: freeStopSafe ? 'BOX_FRESH_SOFTS_FOR_FASTEST_LAP_BONUS' : 'HOLD_POSITION_NO_FREE_GAP',
        };
    }
}
