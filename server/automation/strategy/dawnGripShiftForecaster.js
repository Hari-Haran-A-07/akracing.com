/**
 * Ajith Kumar Racing - 24H Race Dawn Transition Asphalt Thermal Grip Forecaster
 */
export class DawnGripShiftForecaster {
    forecastSunriseShift(nightAsphaltTempC, expectedPostSunriseRiseC, currentCompound = 'MEDIUM') {
        const projectedTempC = nightAsphaltTempC + expectedPostSunriseRiseC;
        const warmShiftNeeded = projectedTempC >= 30.0 && currentCompound === 'SOFT';

        return {
            projectedTempC: parseFloat(projectedTempC.toFixed(1)),
            compoundAdvice: warmShiftNeeded
                ? 'PREPARE_MEDIUM_OR_HARD_AS_SUNRISE_WARMS_TRACK'
                : 'CURRENT_COMPOUND_SUITED_FOR_DAWN_STINT',
        };
    }
}
