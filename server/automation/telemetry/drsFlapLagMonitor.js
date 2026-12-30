/**
 * Ajith Kumar Racing - Rear Wing DRS Flap Closing Latency & Stall Monitor
 */
export class DrsFlapLagMonitor {
    constructor(maxLegalCloseMs = 140) {
        this.maxLegalCloseMs = maxLegalCloseMs;
    }

    auditFlapClose(closeLatencyMs, flapClosedSensorConfirmed, speedKmh) {
        const stuckOpen = !flapClosedSensorConfirmed && speedKmh > 120;
        const sluggishClose = closeLatencyMs > this.maxLegalCloseMs;

        return {
            stuckOpen,
            sluggishClose,
            status: stuckOpen
                ? 'CRITICAL_DRS_STUCK_OPEN_REAR_INSTABILITY_WARNING'
                : (sluggishClose ? 'DRS_ACTUATOR_LAG_INCREASE_BRAKE_MARGIN' : 'DRS_CLOSURE_NOMINAL'),
        };
    }
}
