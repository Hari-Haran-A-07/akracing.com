/**
 * Ajith Kumar Racing - Safety Car Fuel Savings & Stint Extension Calculator
 */
export class ScFuelExtensionCalculator {
    calculateExtension(scLapsCount, greenBurnLitersPerLap, scBurnFraction = 0.42) {
        const scBurnPerLap = greenBurnLitersPerLap * scBurnFraction;
        const litersSavedPerScLap = Math.max(0, greenBurnLitersPerLap - scBurnPerLap);
        const totalLitersSaved = litersSavedPerScLap * Math.max(0, scLapsCount);
        const extraGreenLapsGained = Math.floor(totalLitersSaved / Math.max(0.5, greenBurnLitersPerLap));

        return {
            scLapsCount,
            totalLitersSaved: parseFloat(totalLitersSaved.toFixed(2)),
            extraGreenLapsGained,
            strategyCall: extraGreenLapsGained >= 1
                ? `EXTEND_STINT_BY_${extraGreenLapsGained}_GREEN_LAPS`
                : 'STINT_WINDOW_UNCHANGED',
        };
    }
}
