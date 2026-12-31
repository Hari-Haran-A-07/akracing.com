/**
 * Ajith Kumar Racing - Radiation Fog Bank Onset & Visibility Cutoff Model
 */
export class FogOnsetWarningModel {
    assessFogRisk(airTempC, dewpointC, windSpeedKmh) {
        const spreadC = airTempC - dewpointC;
        const calmWind = windSpeedKmh <= 6.0;
        const highFogRisk = spreadC <= 1.5 && calmWind;

        return {
            highFogRisk,
            visibilityAdvisory: highFogRisk ? 'DENSE_FOG_FORMATION_LIKELY_RED_FLAG_RISK' : 'VISIBILITY_CLEAR',
        };
    }
}
