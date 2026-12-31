/**
 * Ajith Kumar Racing - Titanium Underfloor Skid Spark Intensity & Wear Rate Estimator
 */
export class SkidSparkWearEstimator {
    estimateLapWearMm(bottomingDurationMsPerLap, avgSpeedAtStrikeKmh) {
        const wearMm = (bottomingDurationMsPerLap / 1000.0) * (avgSpeedAtStrikeKmh / 280.0) * 0.042;
        return {
            estimatedLapWearMm: parseFloat(wearMm.toFixed(4)),
            highWearWarning: wearMm > 0.08,
        };
    }
}
