/**
 * Ajith Kumar Racing - Full Course Yellow (FCY) Countdown & 80 km/h Limiter Auditor
 */
export class FcyCountdownAuditor {
    constructor(fcyLimitKmh = 80.0) {
        this.fcyLimitKmh = fcyLimitKmh;
    }

    auditTransition(secondsToActivation, currentSpeedKmh, decelerationG) {
        const excessSpeedKmh = Math.max(0, currentSpeedKmh - this.fcyLimitKmh);

        if (secondsToActivation <= 0) {
            const compliant = currentSpeedKmh <= this.fcyLimitKmh + 0.5;
            return {
                phase: 'FCY_ACTIVE',
                excessSpeedKmh: parseFloat(excessSpeedKmh.toFixed(1)),
                compliant,
                verdict: compliant ? 'FCY_SPEED_LEGAL' : 'STEWARD_PENALTY_FCY_SPEEDING',
            };
        }

        // Estimate deceleration required (m/s^2) to smoothly hit 80 km/h before countdown reaches 0
        const requiredDecelG = ((excessSpeedKmh / 3.6) / Math.max(0.2, secondsToActivation)) / 9.81;
        const unsafeHardBrake = decelerationG > 2.1 && secondsToActivation > 2.0;

        let verdict = 'ON_SCHEDULE_FOR_LIMITER';
        if (unsafeHardBrake) verdict = 'WARNING_ERRATIC_BRAKING_TRAFFIC_RISK';
        else if (requiredDecelG > 1.35) verdict = 'BRAKE_FIRM_NOW_FOR_FCY';

        return {
            phase: 'COUNTDOWN',
            secondsToActivation: parseFloat(secondsToActivation.toFixed(1)),
            requiredDecelG: parseFloat(requiredDecelG.toFixed(2)),
            compliant: true,
            verdict,
        };
    }
}
