import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Brake-by-Wire (BBW) Rear Hydraulic & Regen Blend Monitor
 * Validates rear caliper pressure vs target pedal demand minus MGU-K regenerative braking torque.
 */
export class BrakeByWireMonitor {
    constructor(maxAllowedErrorBar = 4.5) {
        this.maxAllowedErrorBar = maxAllowedErrorBar;
    }

    evaluateRearActuator(targetRearDemandBar, regenEquivalentBar, actualRearCaliperBar) {
        const expectedHydraulicBar = Math.max(0, targetRearDemandBar - regenEquivalentBar);
        const trackingErrorBar = Math.abs(actualRearCaliperBar - expectedHydraulicBar);
        const failSafeTriggered = trackingErrorBar > this.maxAllowedErrorBar;

        const blendEfficiencyPct = targetRearDemandBar > 0
            ? clamp((1.0 - trackingErrorBar / Math.max(5.0, targetRearDemandBar)) * 100.0, 0, 100)
            : 100.0;

        return {
            expectedHydraulicBar: parseFloat(expectedHydraulicBar.toFixed(1)),
            actualRearCaliperBar: parseFloat(actualRearCaliperBar.toFixed(1)),
            trackingErrorBar: parseFloat(trackingErrorBar.toFixed(2)),
            blendEfficiencyPct: parseFloat(blendEfficiencyPct.toFixed(1)),
            failSafeTriggered,
            bbwState: failSafeTriggered ? 'BBW_FAILSAFE_PASSIVE_REAR_BYPASS' : 'BBW_BLEND_NOMINAL',
        };
    }
}
