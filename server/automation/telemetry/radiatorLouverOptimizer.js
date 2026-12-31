import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Active Radiator Louver Opening & Aero Drag Optimizer
 */
export class RadiatorLouverOptimizer {
    computeLouverTarget(coolantTempC, oilTempC, speedKmh) {
        const thermalDemand = Math.max((coolantTempC - 82) * 3.5, (oilTempC - 98) * 3.0);
        const baseOpeningPct = clamp(thermalDemand, 20, 100);
        // Trim louver opening slightly on >250km/h straights when thermal load is mild
        const straightTrim = speedKmh >= 250 && coolantTempC < 96 && oilTempC < 115 ? -10 : 0;
        const targetPct = Math.round(clamp(baseOpeningPct + straightTrim, 15, 100));

        return {
            targetOpeningPct: targetPct,
            mode: targetPct <= 35 ? 'LOW_DRAG_STRAIGHT_LOUVER' : 'HIGH_FLOW_COOLING_OPEN',
        };
    }
}
