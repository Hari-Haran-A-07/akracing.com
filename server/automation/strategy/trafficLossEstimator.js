import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Multi-Class Traffic & Blue-Flag Lap Loss Estimator
 * Quantifies expected lap time cost when overtaking slower GT3-Am / GT4 traffic during endurance stints.
 */
export class TrafficLossEstimator {
    estimateLapDelay(carsAheadCount, avgSpeedDeltaKmh = 28.0, trackNarrowFactor = 1.0, blueFlagCompliance = 0.85) {
        if (carsAheadCount <= 0) {
            return {
                carsAheadCount: 0,
                expectedDelaySec: 0,
                trafficSeverity: 'CLEAR_TRACK',
            };
        }

        const effectiveSpeedDelta = Math.max(8.0, avgSpeedDeltaKmh);
        const compliancePenalty = clamp(1.85 - blueFlagCompliance, 0.7, 1.5);
        const delayPerCarSec = (14.0 / effectiveSpeedDelta) * trackNarrowFactor * compliancePenalty;
        const expectedDelaySec = carsAheadCount * delayPerCarSec;

        let trafficSeverity = 'LIGHT_TRAFFIC';
        if (expectedDelaySec >= 2.2) trafficSeverity = 'HEAVY_TRAFFIC_BOX_WINDOW';
        else if (expectedDelaySec >= 1.0) trafficSeverity = 'MODERATE_TRAFFIC';

        return {
            carsAheadCount,
            delayPerCarSec: parseFloat(delayPerCarSec.toFixed(3)),
            expectedDelaySec: parseFloat(expectedDelaySec.toFixed(2)),
            trafficSeverity,
        };
    }
}
