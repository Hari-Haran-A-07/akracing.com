/**
 * Ajith Kumar Racing - Qualifying Telemetry Micro-Mistake Time-Loss Explainer
 */
export class MicroMistakeExplainer {
    explainCornerLoss(cornerName, minApexDeltaKmh, throttlePickupDelayMs, brakeLockupDetected) {
        if (brakeLockupDetected) {
            return { cornerName, primaryCause: 'FRONT_LOCKUP_MISSED_APEX', advice: 'BRAKE_5M_EARLIER_SMOOTHER_RELEASE' };
        }
        if (throttlePickupDelayMs > 120) {
            return { cornerName, primaryCause: 'LATE_THROTTLE_COMMITMENT', advice: 'ROTATE_EARLY_PICKUP_THROTTLE_SOONER' };
        }
        if (minApexDeltaKmh < -4.0) {
            return { cornerName, primaryCause: 'OVERSLOWED_MID_CORNER', advice: 'CARRY_MORE_ROLLING_MIN_SPEED' };
        }
        return { cornerName, primaryCause: 'ON_REFERENCE_PACE', advice: 'REPEAT_TRACE' };
    }
}
