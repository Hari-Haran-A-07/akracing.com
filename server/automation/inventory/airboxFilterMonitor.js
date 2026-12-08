import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Carbon Airbox Intake Filter Differential Pressure & Dust Clogging Monitor
 */
export class AirboxFilterMonitor {
    constructor(maxAllowableDropMbar = 38.0) {
        this.maxAllowableDropMbar = maxAllowableDropMbar;
    }

    evaluateIntakeRestriction(ambientBaroMbar, plenumPressureMbar, throttlePct) {
        if (throttlePct < 90.0) {
            return { restrictionMbar: 0, cloggingPct: 0, filterStatus: 'PARTIAL_THROTTLE_SKIP' };
        }

        const restrictionMbar = Math.max(0, ambientBaroMbar - plenumPressureMbar);
        const cloggingPct = clamp((restrictionMbar / this.maxAllowableDropMbar) * 100.0, 0, 100);

        let filterStatus = 'AIRBOX_FLOW_CLEAN';
        if (restrictionMbar >= this.maxAllowableDropMbar) {
            filterStatus = 'FILTER_CLOGGED_SWAP_AT_NEXT_STINT';
        } else if (cloggingPct >= 72.0) {
            filterStatus = 'DUST_RESTRICTION_RISING_MONITOR_HP';
        }

        return {
            restrictionMbar: parseFloat(restrictionMbar.toFixed(1)),
            cloggingPct: parseFloat(cloggingPct.toFixed(1)),
            filterStatus,
        };
    }
}
