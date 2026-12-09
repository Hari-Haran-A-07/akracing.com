/**
 * Ajith Kumar Racing - Turbocharger Compressor Surge & Blow-Off Valve Lag Monitor
 */
export class TurboSurgeMonitor {
    evaluateLiftOff(prevThrottlePct, currThrottlePct, boostPressureBar, bovOpenLagMs) {
        const abruptThrottleLift = prevThrottlePct >= 80 && currThrottlePct <= 15;
        const highResidualBoost = boostPressureBar >= 1.65;
        const bovSluggish = bovOpenLagMs > 45;

        let surgeState = 'COMPRESSOR_FLOW_STABLE';
        if (abruptThrottleLift && highResidualBoost && bovSluggish) {
            surgeState = 'CRITICAL_COMPRESSOR_SURGE_FLUTTER';
        } else if (abruptThrottleLift && bovSluggish) {
            surgeState = 'BOV_ACTUATOR_LAG_INSPECT_VACUUM_LINE';
        }

        return {
            abruptThrottleLift,
            boostPressureBar: parseFloat(boostPressureBar.toFixed(2)),
            bovOpenLagMs,
            surgeDetected: surgeState === 'CRITICAL_COMPRESSOR_SURGE_FLUTTER',
            surgeState,
        };
    }
}
