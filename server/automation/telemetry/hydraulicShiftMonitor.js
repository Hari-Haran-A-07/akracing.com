/**
 * Ajith Kumar Racing - Paddle-Shift Hydraulic Accumulator & Pump Duty Monitor
 * Prevents missed sequential upshifts/downshifts caused by pressure drops or pump overheating.
 */
export class HydraulicShiftMonitor {
    constructor(minShiftBar = 36.0, nominalBar = 48.0) {
        this.minShiftBar = minShiftBar;
        this.nominalBar = nominalBar;
    }

    evaluateCircuit(accumulatorBar, recoveryMs, pumpDutyPct) {
        const belowShiftThreshold = accumulatorBar < this.minShiftBar;
        const slowRecovery = recoveryMs > 420;
        const pumpOverworked = pumpDutyPct > 78.0;

        let status = 'HYDRAULIC_NOMINAL';
        if (belowShiftThreshold) {
            status = 'CRITICAL_MISSED_SHIFT_LOCKOUT_RISK';
        } else if (slowRecovery || pumpOverworked) {
            status = 'ACCUMULATOR_NITROGEN_LOSS_WARNING';
        }

        return {
            accumulatorBar: parseFloat(accumulatorBar.toFixed(1)),
            pressureMarginBar: parseFloat((accumulatorBar - this.minShiftBar).toFixed(1)),
            recoveryMs,
            pumpDutyPct: parseFloat(pumpDutyPct.toFixed(1)),
            status,
        };
    }
}
