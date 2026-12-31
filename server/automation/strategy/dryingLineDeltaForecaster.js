/**
 * Ajith Kumar Racing - Drying Racing-Line Lap-Time Improvement Forecaster
 */
export class DryingLineDeltaForecaster {
    forecastNextLapGain(currentWetLapSec, dryReferenceLapSec, lineDryGainPctPerLap = 0.08) {
        const remainingGapSec = Math.max(0, currentWetLapSec - dryReferenceLapSec);
        const projectedGainSec = remainingGapSec * lineDryGainPctPerLap;
        return {
            projectedNextLapSec: parseFloat((currentWetLapSec - projectedGainSec).toFixed(3)),
            gainPerLapSec: parseFloat(projectedGainSec.toFixed(3)),
        };
    }
}
