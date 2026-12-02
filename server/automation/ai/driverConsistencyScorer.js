import { calculateMean, calculateStdDev, clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Driver Lap & Braking Consistency Scorer
 * Evaluates lap-time dispersion and apex minimum speed repeatability across a stint.
 */
export class DriverConsistencyScorer {
    scoreStint(lapTimesMs = [], apexSpeedsKmh = []) {
        if (!lapTimesMs.length) {
            return {
                meanLapTimeMs: 0,
                lapStdDevMs: 0,
                apexSpeedStdDevKmh: 0,
                consistencyScore: 0,
                rating: 'INSUFFICIENT_DATA',
            };
        }

        const meanLapTimeMs = calculateMean(lapTimesMs);
        const lapStdDevMs = calculateStdDev(lapTimesMs);
        const apexSpeedStdDevKmh = apexSpeedsKmh.length > 1 ? calculateStdDev(apexSpeedsKmh) : 0;

        // Penalize dispersion in seconds and apex speed variance
        const lapPenalty = (lapStdDevMs / 1000.0) * 18.0;
        const apexPenalty = apexSpeedStdDevKmh * 1.4;
        const consistencyScore = clamp(100.0 - lapPenalty - apexPenalty, 0, 100);

        let rating = 'PRO_PLATINUM_CONSISTENCY';
        if (consistencyScore < 65) rating = 'COACHING_BRAKE_MARKERS_NEEDED';
        else if (consistencyScore < 85) rating = 'SOLID_ENDURANCE_PACE';

        return {
            meanLapTimeMs: parseFloat(meanLapTimeMs.toFixed(1)),
            lapStdDevMs,
            apexSpeedStdDevKmh,
            consistencyScore: parseFloat(consistencyScore.toFixed(1)),
            rating,
        };
    }
}
