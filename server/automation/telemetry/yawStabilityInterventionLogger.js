/**
 * Ajith Kumar Racing - Electronic Stability & Yaw Intervention Counter
 */
export class YawStabilityInterventionLogger {
    constructor() {
        this.events = [];
    }

    logEvent(turnId, yawErrorRadPerSec, brakeInterventionBar) {
        if (Math.abs(yawErrorRadPerSec) > 0.14 || brakeInterventionBar > 12.0) {
            this.events.push({ turnId, yawErrorRadPerSec, brakeInterventionBar, ts: Date.now() });
        }
        return {
            totalInterventions: this.events.length,
            overworkedRearControl: this.events.length >= 5,
        };
    }
}
