import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Fuel Lift-and-Coast Distance & Pace-Cost Calculator
 * Computes required coasting meters before braking zones to achieve target per-lap fuel savings.
 */
export class LiftAndCoastCalculator {
    calculateCoastPlan(requiredSavingsLitersPerLap, majorBrakingZones = 5) {
        const targetSave = Math.max(0, requiredSavingsLitersPerLap);
        if (targetSave === 0) {
            return {
                coastMetersPerCorner: 0,
                estimatedLapTimePenaltySec: 0,
                feasibility: 'NO_SAVING_REQUIRED',
            };
        }

        // Approx ~0.0018 L saved per meter lifted across major braking zones per lap
        const totalLiftMetersPerLap = targetSave / 0.0018;
        const coastMetersPerCorner = clamp(totalLiftMetersPerLap / Math.max(1, majorBrakingZones), 0, 220);
        const estimatedLapTimePenaltySec = targetSave * 1.45;

        let feasibility = 'MANAGEABLE_LIFT';
        if (coastMetersPerCorner > 140) feasibility = 'EXTREME_SAVE_SPLASH_DASH_LIKELY';
        else if (coastMetersPerCorner > 75) feasibility = 'HEAVY_LIFT_AND_COAST';

        return {
            requiredSavingsLitersPerLap: parseFloat(targetSave.toFixed(3)),
            coastMetersPerCorner: Math.round(coastMetersPerCorner),
            estimatedLapTimePenaltySec: parseFloat(estimatedLapTimePenaltySec.toFixed(2)),
            feasibility,
        };
    }
}
