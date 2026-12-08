/**
 * Ajith Kumar Racing - Alternator Serpentine Belt Slip & Pulley Ratio Monitor
 * Compares observed alternator speed against expected crank-to-pulley ratio under transient throttle.
 */
export class BeltSlipMonitor {
    constructor(pulleyDriveRatio = 2.15, maxSlipPct = 6.5) {
        this.pulleyDriveRatio = pulleyDriveRatio;
        this.maxSlipPct = maxSlipPct;
    }

    auditDriveRatio(crankRpm, measuredAlternatorRpm) {
        if (crankRpm <= 1200) {
            return { slipPct: 0, slipDetected: false, status: 'IDLE_SPEED_OK' };
        }

        const expectedAltRpm = crankRpm * this.pulleyDriveRatio;
        const slipPct = Math.max(0, ((expectedAltRpm - measuredAlternatorRpm) / expectedAltRpm) * 100.0);
        const slipDetected = slipPct >= this.maxSlipPct;

        return {
            expectedAltRpm: Math.round(expectedAltRpm),
            measuredAlternatorRpm: Math.round(measuredAlternatorRpm),
            slipPct: parseFloat(slipPct.toFixed(2)),
            slipDetected,
            status: slipPct >= 14.0
                ? 'CRITICAL_BELT_SHREDDING_BOX_NOW'
                : (slipDetected ? 'TENSIONER_SLIP_MONITOR_VOLTAGE' : 'PULLEY_SYNC_NOMINAL'),
        };
    }
}
