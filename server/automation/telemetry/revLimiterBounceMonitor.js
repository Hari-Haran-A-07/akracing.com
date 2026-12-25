/**
 * Ajith Kumar Racing - Engine Rev-Limiter Soft-Cut & Hard-Cut Bounce Counter
 */
export class RevLimiterBounceMonitor {
    constructor(softCutRpm = 8850, hardCutRpm = 9050) {
        this.softCutRpm = softCutRpm;
        this.hardCutRpm = hardCutRpm;
        this.hardCutEvents = 0;
    }

    recordRpmSample(rpm, currentGear) {
        let limiterZone = 'UNDER_LIMIT';
        if (rpm >= this.hardCutRpm) {
            this.hardCutEvents++;
            limiterZone = 'HARD_FUEL_CUT_VALVETRAIN_STRESS';
        } else if (rpm >= this.softCutRpm) {
            limiterZone = 'SOFT_IGNITION_CUT_SHIFT_NOW';
        }

        return {
            rpm,
            currentGear,
            hardCutEvents: this.hardCutEvents,
            limiterZone,
        };
    }
}
