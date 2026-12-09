import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Racing Damper Thermal Fade & Gas-Charge Loss Monitor
 */
export class DamperFadeMonitor {
    constructor(nominalPeakBodyTempC = 92.0) {
        this.nominalPeakBodyTempC = nominalPeakBodyTempC;
    }

    evaluateCornerDamper(corner, damperBodyTempC, nitrogenPressureBar, nominalNitrogenBar = 14.0) {
        const pressureRetentionPct = clamp((nitrogenPressureBar / nominalNitrogenBar) * 100.0, 0, 120);
        const viscosityLossPct = damperBodyTempC > this.nominalPeakBodyTempC
            ? clamp((damperBodyTempC - this.nominalPeakBodyTempC) * 0.65, 0, 40)
            : 0;

        let damperStatus = 'DAMPING_CONSISTENT';
        if (pressureRetentionPct < 75.0) {
            damperStatus = `SEAL_OR_GAS_LEAK_${corner.toUpperCase()}_DAMPER`;
        } else if (viscosityLossPct >= 15.0) {
            damperStatus = `THERMAL_FADE_${corner.toUpperCase()}_ADD_REBOUND_CLICKS`;
        }

        return {
            corner,
            pressureRetentionPct: parseFloat(pressureRetentionPct.toFixed(1)),
            viscosityLossPct: parseFloat(viscosityLossPct.toFixed(1)),
            damperStatus,
        };
    }
}
