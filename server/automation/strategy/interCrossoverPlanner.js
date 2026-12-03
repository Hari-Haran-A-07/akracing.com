/**
 * Ajith Kumar Racing - Full-Wet to Intermediate Tire Crossover Planner
 * Identifies when full-wet rain tires begin thermally degrading on a drying circuit.
 */
export class InterCrossoverPlanner {
    constructor(wetOverheatTempC = 88.0) {
        this.wetOverheatTempC = wetOverheatTempC;
    }

    evaluateSwitch(standingWaterMm, wetTireCoreTempC, rainIntensityMmPerHr) {
        const isDryingTrend = rainIntensityMmPerHr <= 1.2 && standingWaterMm <= 1.8;
        const isThermalOverheat = wetTireCoreTempC >= this.wetOverheatTempC;

        let recommendation = 'STAY_ON_FULL_WETS';
        if (isDryingTrend && isThermalOverheat) {
            recommendation = 'BOX_IMMEDIATELY_FOR_INTERS';
        } else if (isDryingTrend || isThermalOverheat) {
            recommendation = 'PREPARE_INTERS_COOL_WETS_ON_STRAIGHTS';
        }

        return {
            standingWaterMm,
            wetTireCoreTempC,
            rainIntensityMmPerHr,
            thermalOverheat: isThermalOverheat,
            recommendation,
        };
    }
}
