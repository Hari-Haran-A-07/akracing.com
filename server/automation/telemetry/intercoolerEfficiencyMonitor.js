import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Charge-Air Intercooler Thermal Efficiency Monitor
 */
export class IntercoolerEfficiencyMonitor {
    evaluateCooling(turboOutletTempC, intakeManifoldTempC, ambientTempC) {
        const compressorRise = Math.max(1.0, turboOutletTempC - ambientTempC);
        const dropC = turboOutletTempC - intakeManifoldTempC;
        const efficiencyPct = clamp((dropC / compressorRise) * 100.0, 0, 100);

        return {
            efficiencyPct: parseFloat(efficiencyPct.toFixed(1)),
            heatSoaked: efficiencyPct < 65.0 || intakeManifoldTempC > 62.0,
            status: efficiencyPct < 65.0 ? 'INTERCOOLER_HEAT_SOAK_TIMING_RETARD' : 'CHARGE_COOLING_OPTIMAL',
        };
    }
}
