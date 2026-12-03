/**
 * Ajith Kumar Racing - Steering Column Angular Rate & Snap Oversteer Recovery Detector
 * Detects rapid counter-steering corrections opposing chassis lateral G / yaw direction.
 */
export class CounterSteerDetector {
    constructor(snapRateThresholdDegPerSec = 280.0) {
        this.snapRateThresholdDegPerSec = snapRateThresholdDegPerSec;
    }

    analyzeCorrection(steerAngleDeg, prevSteerAngleDeg, dtSec, lateralG) {
        const deltaDt = Math.max(0.005, dtSec);
        const steerRateDegPerSec = (steerAngleDeg - prevSteerAngleDeg) / deltaDt;

        // Positive lateralG corresponds to right-hand cornering load (left turn) -> positive steer
        // Opposite sign between steer angle and lateralG indicates active counter-steering
        const isOpposingSteer = Math.abs(lateralG) > 0.45 && (steerAngleDeg * lateralG < -12.0);
        const isRapidCatch = Math.abs(steerRateDegPerSec) >= this.snapRateThresholdDegPerSec;

        let handlingEvent = 'STABLE_CORNERING';
        if (isOpposingSteer && isRapidCatch) {
            handlingEvent = 'SNAP_OVERSTEER_SAVE';
        } else if (isOpposingSteer) {
            handlingEvent = 'MILD_COUNTERSTEER_DRIFT';
        }

        return {
            steerAngleDeg: parseFloat(steerAngleDeg.toFixed(1)),
            steerRateDegPerSec: parseFloat(steerRateDegPerSec.toFixed(1)),
            isOpposingSteer,
            isRapidCatch,
            handlingEvent,
        };
    }
}
