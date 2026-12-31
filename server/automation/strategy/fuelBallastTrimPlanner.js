/**
 * Ajith Kumar Racing - Minimum Fuel Mass vs Ride-Height Rake Trim Planner
 */
export class FuelBallastTrimPlanner {
    evaluateTrim(fuelLoadLiters, nominalFuelLiters = 55.0) {
        const fuelDeltaKg = (fuelLoadLiters - nominalFuelLiters) * 0.745;
        const rideHeightDropMm = fuelDeltaKg * 0.045;
        return {
            fuelDeltaKg: parseFloat(fuelDeltaKg.toFixed(1)),
            estimatedRideHeightShiftMm: parseFloat((-rideHeightDropMm).toFixed(2)),
        };
    }
}
