/**
 * Ajith Kumar Racing - Pit Speed Limiter GPS vs Wheel Circumference Calibration Verifier
 */
export class PitLimiterCalibrator {
    verifyCalibration(wheelReportedKmh, gpsActualKmh, pitLimitKmh = 60.0) {
        const offsetKmh = gpsActualKmh - wheelReportedKmh;
        const speedPenaltyRisk = gpsActualKmh > pitLimitKmh + 0.5;

        return {
            offsetKmh: parseFloat(offsetKmh.toFixed(2)),
            speedPenaltyRisk,
            recommendedTargetTrimKmh: parseFloat((pitLimitKmh - 0.8 - Math.max(0, offsetKmh)).toFixed(1)),
        };
    }
}
