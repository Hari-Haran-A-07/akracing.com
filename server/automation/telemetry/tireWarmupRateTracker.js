/**
 * Ajith Kumar Racing - Tire Carcass Warm-Up Slope & Readiness Rate Tracker
 */
export class TireWarmupRateTracker {
    evaluateWarmupSlope(startTempC, currentTempC, elapsedSeconds, targetTempC = 82.0) {
        const rateCPerMin = elapsedSeconds > 0 ? ((currentTempC - startTempC) / elapsedSeconds) * 60.0 : 0;
        const remainingC = Math.max(0, targetTempC - currentTempC);
        const etaSeconds = rateCPerMin > 0.5 ? Math.round((remainingC / rateCPerMin) * 60.0) : null;

        return {
            rateCPerMin: parseFloat(rateCPerMin.toFixed(1)),
            etaSecondsToTarget: etaSeconds,
        };
    }
}
