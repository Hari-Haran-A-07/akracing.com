import { calculateStdDev, clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Corner-by-Corner Braking Point Repeatability Grader
 */
export class BrakingMarkerGrader {
    gradeCorner(brakePointMeters = []) {
        if (brakePointMeters.length < 2) return { stdDevMeters: 0, score: 100 };
        const stdDevMeters = calculateStdDev(brakePointMeters);
        const score = clamp(100.0 - stdDevMeters * 12.0, 0, 100);
        return {
            stdDevMeters,
            score: parseFloat(score.toFixed(1)),
        };
    }
}
