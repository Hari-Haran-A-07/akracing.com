import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Wet-Track Rooster-Tail Spray & High-Beam Scatter Model
 */
export class SprayHeadlightScatterModel {
    recommendBeamMode(sprayDensityPct, carsCloseAheadCount, ambientDarknessPct) {
        const severeBackscatter = sprayDensityPct >= 55 && carsCloseAheadCount > 0;
        const recommendedBeam = severeBackscatter ? 'LOW_BEAM_ANTI_GLARE' : (ambientDarknessPct >= 70 ? 'HIGH_BEAM_ENDURANCE' : 'DAY_RUNNING_LIGHTS');
        const visibilityPenaltyPct = clamp(sprayDensityPct * (severeBackscatter ? 0.45 : 0.72), 0, 95);

        return {
            recommendedBeam,
            visibilityPenaltyPct: parseFloat(visibilityPenaltyPct.toFixed(1)),
        };
    }
}
