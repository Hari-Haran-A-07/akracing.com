/**
 * Ajith Kumar Racing - First-Order Wheel Rotation Flat-Spot Vibration Detector
 */
export class FlatSpotVibrationMonitor {
    analyzeCornerVibration(corner, wheelRps, measuredPeakHz, verticalAccelRmsG) {
        const harmonicMatch = Math.abs(measuredPeakHz - wheelRps) <= 1.8;
        const flatSpotDetected = wheelRps >= 8.0 && harmonicMatch && verticalAccelRmsG >= 1.4;

        return {
            corner,
            flatSpotDetected,
            severity: flatSpotDetected && verticalAccelRmsG >= 2.4 ? 'SEVERE_FLAT_SPOT_BOX_FOR_TIRES' : (flatSpotDetected ? 'MINOR_FLAT_SPOT_VIBRATION' : 'SMOOTH_ROLLING'),
        };
    }
}
