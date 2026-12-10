/**
 * Ajith Kumar Racing - Qualifying Pit-Exit Clean-Air Release Timer
 * Simulates out-lap arrival into Sector 3 vs fast-lap traffic to advise optimal garage release.
 */
export class QualiReleaseTimer {
    evaluateReleaseWindow(outLapTimeSec, fastLapTimeSec, approachingCarsSecToLine = [], minCleanBufferSec = 3.5) {
        // When our car reaches S/F line at t = outLapTimeSec, a car currently at `t` sec from S/F
        // completes another lap at `t + fastLapTimeSec` (or `t` if on outlap). Compare modulo lap delta.
        let minConflictGapSec = Infinity;

        for (const carEta of approachingCarsSecToLine) {
            const diff = Math.abs((outLapTimeSec % fastLapTimeSec) - (carEta % fastLapTimeSec));
            const wrappedDiff = Math.min(diff, fastLapTimeSec - diff);
            minConflictGapSec = Math.min(minConflictGapSec, wrappedDiff);
        }

        const safeGap = Number.isFinite(minConflictGapSec) ? parseFloat(minConflictGapSec.toFixed(2)) : 30.0;
        const clearToRelease = safeGap >= minCleanBufferSec;

        return {
            projectedTrafficGapSec: safeGap,
            clearToRelease,
            pitLaneOrder: clearToRelease
                ? 'RELEASE_NOW_CLEAN_QUALI_WINDOW'
                : `HOLD_${Math.ceil(minCleanBufferSec - safeGap + 1)}S_TRAFFIC_INBOUND`,
        };
    }
}
