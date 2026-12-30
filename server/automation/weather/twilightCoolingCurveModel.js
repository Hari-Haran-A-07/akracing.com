/**
 * Ajith Kumar Racing - Sunset Twilight Asphalt Cooling Curve & Cold Pressure Offset Model
 */
export class TwilightCoolingCurveModel {
    projectTwilightDrop(currentAsphaltTempC, coolingRateCPerHour, horizonMinutes = 30) {
        const dropC = (Math.max(0, coolingRateCPerHour) * Math.max(0, horizonMinutes)) / 60.0;
        const projectedAsphaltTempC = currentAsphaltTempC - dropC;
        // ~0.12 PSI cold inflation compensation per 3C asphalt drop to maintain hot pressure window
        const coldPressureBumpPsi = (dropC / 3.0) * 0.12;

        return {
            projectedAsphaltTempC: parseFloat(projectedAsphaltTempC.toFixed(1)),
            expectedDropC: parseFloat(dropC.toFixed(1)),
            recommendedColdBumpPsi: parseFloat(coldPressureBumpPsi.toFixed(2)),
        };
    }
}
