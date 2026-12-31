import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Qualifying Track Density & Clean Lap Probability Estimator
 */
export class QualiCleanGapEstimator {
    estimateProbability(activeCarsOnTrack, circuitLengthMeters = 5390) {
        const avgSpacingMeters = circuitLengthMeters / Math.max(1, activeCarsOnTrack);
        const cleanLapProbabilityPct = clamp(((avgSpacingMeters - 120) / 380) * 100.0, 5, 98);
        return {
            avgSpacingMeters: Math.round(avgSpacingMeters),
            cleanLapProbabilityPct: parseFloat(cleanLapProbabilityPct.toFixed(1)),
        };
    }
}
