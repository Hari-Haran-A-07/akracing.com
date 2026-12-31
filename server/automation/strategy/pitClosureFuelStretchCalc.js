/**
 * Ajith Kumar Racing - Closed Pit-Lane Safety Car Fuel Stretch Calculator
 */
export class PitClosureFuelStretchCalc {
    canSurviveClosure(fuelRemainingLiters, lapsUntilPitOpens, scBurnRatePerLapL = 1.45, reserveFloorL = 1.8) {
        const usableLiters = Math.max(0, fuelRemainingLiters - reserveFloorL);
        const requiredLiters = lapsUntilPitOpens * scBurnRatePerLapL;
        return {
            canReachOpenPit: usableLiters >= requiredLiters,
            marginLiters: parseFloat((usableLiters - requiredLiters).toFixed(2)),
        };
    }
}
