/**
 * Ajith Kumar Racing - Late-Race Splash-and-Dash vs Lean Fuel-Save Solver
 */
export class SplashDashSolver {
    compareOptions(fuelDeficitLiters, lapsRemaining, pitTransitLossSec = 22.0, leanMapPaceCostPerLapSec = 0.95) {
        const maxSaveableWithLeanMap = lapsRemaining * 0.42;
        const canSaveWithoutStop = fuelDeficitLiters <= maxSaveableWithLeanMap;
        const leanTotalCostSec = fuelDeficitLiters <= 0 ? 0 : lapsRemaining * leanMapPaceCostPerLapSec;

        const splashFuelTimeSec = Math.max(2.5, fuelDeficitLiters / 2.35);
        const splashTotalCostSec = pitTransitLossSec + splashFuelTimeSec;

        const chooseLeanSave = canSaveWithoutStop && leanTotalCostSec < splashTotalCostSec;

        return {
            canSaveWithoutStop,
            leanTotalCostSec: parseFloat(leanTotalCostSec.toFixed(2)),
            splashTotalCostSec: parseFloat(splashTotalCostSec.toFixed(2)),
            recommendation: chooseLeanSave
                ? 'STAY_OUT_ENGAGE_MAX_FUEL_SAVE'
                : 'BOX_FOR_SPLASH_AND_DASH_PUSH_FLAT_OUT',
        };
    }
}
