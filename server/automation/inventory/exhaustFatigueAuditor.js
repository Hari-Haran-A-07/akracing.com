import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Titanium Exhaust Manifold Thermal Shock & Fatigue Auditor
 */
export class ExhaustFatigueAuditor {
    constructor(maxThermalScore = 500.0) {
        this.maxThermalScore = maxThermalScore;
        this.thermalScore = 0;
        this.overTempMinutes = 0;
    }

    logStintExposure(minutesOver940C, antiLagPopEvents = 0) {
        this.overTempMinutes += Math.max(0, minutesOver940C);
        this.thermalScore += (Math.max(0, minutesOver940C) * 4.5) + (Math.max(0, antiLagPopEvents) * 0.25);

        const fatiguePct = clamp((this.thermalScore / this.maxThermalScore) * 100.0, 0, 100);

        return {
            overTempMinutes: parseFloat(this.overTempMinutes.toFixed(1)),
            fatiguePct: parseFloat(fatiguePct.toFixed(1)),
            inspectionCall: fatiguePct >= 80.0
                ? 'DYE_PENETRANT_WELD_CHECK_REQUIRED'
                : 'HEADER_MANIFOLD_HEALTHY',
        };
    }
}
