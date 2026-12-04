import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Endurance Dusk-to-Night & Wet-Spray Visibility Index Estimator
 */
export class NightSprayVisibilityModel {
    assessVisibility(solarElevationDeg, fogDensityPct, wetSprayIntensityPct, headlightsOn = true) {
        let ambientLightScore = clamp((solarElevationDeg + 6.0) * 3.2, 12, 100);
        if (solarElevationDeg <= 0 && headlightsOn) {
            ambientLightScore = Math.max(ambientLightScore, 64.0);
        }

        // Glare backscatter intensifies when strong headlights hit dense mist or spray
        const backscatterPenalty = headlightsOn
            ? (fogDensityPct * 0.42 + wetSprayIntensityPct * 0.38)
            : (fogDensityPct * 0.30 + wetSprayIntensityPct * 0.25);

        const visibilityIndex = clamp(ambientLightScore - backscatterPenalty, 5, 100);

        let condition = 'CLEAR_VISIBILITY';
        let visorSpec = 'IRIDIUM_OR_SMOKE_OK';

        if (visibilityIndex < 35) {
            condition = 'SEVERE_BLIND_SPRAY_RED_FLAG_WATCH';
            visorSpec = 'CLEAR_ANTI_FOG_WIPER_MAX';
        } else if (visibilityIndex < 65) {
            condition = 'LOW_CONTRAST_ENDURANCE_GLARE';
            visorSpec = solarElevationDeg <= 4 ? 'CLEAR_HYDROPHOBIC_VISOR' : 'HIGH_CONTRAST_AMBER';
        }

        return {
            visibilityIndex: parseFloat(visibilityIndex.toFixed(1)),
            condition,
            visorSpec,
            rainLightMandatory: wetSprayIntensityPct >= 20 || visibilityIndex < 70,
        };
    }
}
