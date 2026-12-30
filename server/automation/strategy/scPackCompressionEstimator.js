/**
 * Ajith Kumar Racing - Safety Car Pack Compression & Effective Lead Retention Estimator
 */
export class ScPackCompressionEstimator {
    estimateCompression(currentLeadSec, scLapsRemaining, gapAfterRestartPerCarSec = 0.65, carsBetween = 2) {
        const projectedRestartLeadSec = scLapsRemaining > 0
            ? Math.max(0.4, carsBetween * gapAfterRestartPerCarSec)
            : currentLeadSec;
        const evaporatedLeadSec = Math.max(0, currentLeadSec - projectedRestartLeadSec);

        return {
            projectedRestartLeadSec: parseFloat(projectedRestartLeadSec.toFixed(2)),
            evaporatedLeadSec: parseFloat(evaporatedLeadSec.toFixed(2)),
            tactic: evaporatedLeadSec >= 8.0
                ? 'TAKE_FREE_TIRE_STOP_LEAD_EVAPORATING'
                : 'HOLD_TRACK_POSITION_SMALL_GAP',
        };
    }
}
