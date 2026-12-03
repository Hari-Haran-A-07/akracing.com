import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Solar Irradiance & Cloud Cover Track Grip Evolution Model
 * Estimates asphalt thermal drift and tire compound grip shift during race transitions.
 */
export class SolarGripEvolutionModel {
    predictTrackShift(ambientTempC, solarIrradianceWm2, cloudCoverPct) {
        const effectiveSunFactor = (1.0 - clamp(cloudCoverPct, 0, 100) / 100.0) * clamp(solarIrradianceWm2 / 1000.0, 0, 1.2);
        const projectedAsphaltTempC = ambientTempC + (effectiveSunFactor * 21.5);

        // Optimal GT3 asphalt grip window around 28-40C
        const thermalDeviation = Math.abs(projectedAsphaltTempC - 34.0);
        const asphaltGripMultiplier = clamp(1.03 - (thermalDeviation * 0.004), 0.88, 1.03);

        return {
            ambientTempC: parseFloat(ambientTempC.toFixed(1)),
            cloudCoverPct: parseFloat(cloudCoverPct.toFixed(1)),
            projectedAsphaltTempC: parseFloat(projectedAsphaltTempC.toFixed(1)),
            asphaltGripMultiplier: parseFloat(asphaltGripMultiplier.toFixed(3)),
            compoundBias: projectedAsphaltTempC > 41.0 ? 'SHIFT_TO_HARD_COMPOUND' : (projectedAsphaltTempC < 22.0 ? 'SHIFT_TO_SOFT_WARMUP' : 'MEDIUM_OPTIMAL'),
        };
    }
}
