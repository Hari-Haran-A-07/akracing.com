/**
 * Ajith Kumar Racing - Coastal Circuit Onshore Sea-Breeze Humidity Swing Forecaster
 */
export class CoastalHumiditySwingModel {
    forecastSwing(windFromSea, currentHumidityPct, onshoreShiftPct = 18.0) {
        const projectedHumidityPct = windFromSea ? Math.min(98, currentHumidityPct + onshoreShiftPct) : currentHumidityPct;
        return {
            projectedHumidityPct: parseFloat(projectedHumidityPct.toFixed(1)),
            engineAirDensityDrop: windFromSea && projectedHumidityPct >= 80,
        };
    }
}
