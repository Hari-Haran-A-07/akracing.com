/**
 * Ajith Kumar Racing - Stint-Length Fuel vs Tire Cliff Bottleneck Solver
 * Determines whether maximum stint length is limited by tank capacity or tire degradation cliff.
 */
export class StintBottleneckSolver {
    solveMaxStint(usableFuelLiters, fuelPerLapLiters, tireCliffLap) {
        const maxFuelLaps = Math.floor(usableFuelLiters / Math.max(0.5, fuelPerLapLiters));
        const optimalPitLap = Math.min(maxFuelLaps, tireCliffLap);

        let bottleneck = 'BALANCED_FUEL_AND_TIRE';
        if (maxFuelLaps < tireCliffLap) {
            bottleneck = 'FUEL_TANK_LIMITED';
        } else if (tireCliffLap < maxFuelLaps) {
            bottleneck = 'TIRE_DEGRADATION_LIMITED';
        }

        return {
            maxFuelLaps,
            tireCliffLap,
            optimalPitLap,
            bottleneck,
            unusedFuelMarginLiters: parseFloat((usableFuelLiters - optimalPitLap * fuelPerLapLiters).toFixed(2)),
        };
    }
}
