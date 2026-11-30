/**
 * Ajith Kumar Racing - Track Surface Evaporation & Dynamic Wind Chill Thermal Model
 */
export class EvaporationThermalModel {
    calculateDryingRate(ambientTempC, trackTempC, relativeHumidityPct, windSpeedKmh) {
        // Vapor pressure estimation using Tetens formula
        const satVaporPressHpa = 6.1078 * Math.pow(10, (7.5 * ambientTempC) / (237.3 + ambientTempC));
        const actualVaporPressHpa = satVaporPressHpa * (relativeHumidityPct / 100.0);
        const vaporDeficitHpa = Math.max(0.1, satVaporPressHpa - actualVaporPressHpa);

        // Wind evaporation multiplier
        const windFactor = 1.0 + (windSpeedKmh * 0.045);
        const evaporationRateMmPerHour = vaporDeficitHpa * windFactor * 0.12;

        // Convective track surface cooling
        const tempDelta = trackTempC - ambientTempC;
        const surfaceConvectiveCoolingWatts = Math.max(0, tempDelta * (12.0 + windSpeedKmh * 1.8));

        return {
            ambientTempC,
            trackTempC,
            relativeHumidityPct,
            windSpeedKmh,
            evaporationRateMmPerHour: parseFloat(evaporationRateMmPerHour.toFixed(2)),
            surfaceConvectiveCoolingWatts: parseFloat(surfaceConvectiveCoolingWatts.toFixed(1)),
            expectedTimeToDryMinutes: Math.round(Math.max(2, 8.0 / evaporationRateMmPerHour))
        };
    }
}
