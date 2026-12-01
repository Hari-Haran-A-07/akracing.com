import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Safety Car Restart Fuel-Save & Thermal Retention Planner
 * Balances tire/brake heat generation against remaining fuel margin during Safety Car periods.
 */
export class SafetyCarRestartPlanner {
    constructor(minTireRestartTempC = 72.0, minBrakeTempC = 280.0) {
        this.minTireRestartTempC = minTireRestartTempC;
        this.minBrakeTempC = minBrakeTempC;
    }

    planRestartPrep(currentTireTempC, currentBrakeTempC, fuelMarginLiters, scLapsRemaining) {
        const tireDeficitC = Math.max(0, this.minTireRestartTempC - currentTireTempC);
        const brakeDeficitC = Math.max(0, this.minBrakeTempC - currentBrakeTempC);

        // Fuel-rich lift-and-coast vs aggressive weaving/brake-dragging decision
        const canBurnExtraFuel = fuelMarginLiters > 1.2 && scLapsRemaining <= 2;

        let strategyMode = 'CRUISE_FUEL_SAVE';
        let weavingIntensityPct = 0;
        let brakeDragPct = 0;

        if (tireDeficitC > 6.0 || brakeDeficitC > 60.0) {
            if (fuelMarginLiters >= 0.5) {
                strategyMode = canBurnExtraFuel ? 'AGGRESSIVE_THERMAL_PREP' : 'CONTROLLED_WEAVE_AND_DRAG';
                weavingIntensityPct = clamp(tireDeficitC * 6.5, 20, 100);
                brakeDragPct = clamp(brakeDeficitC * 0.7, 15, 80);
            } else {
                strategyMode = 'FUEL_CRITICAL_COAST_ONLY';
                weavingIntensityPct = clamp(tireDeficitC * 2.5, 0, 35);
                brakeDragPct = 0;
            }
        }

        const projectedTireTempC = currentTireTempC + (weavingIntensityPct * 0.14);
        const projectedBrakeTempC = currentBrakeTempC + (brakeDragPct * 1.35);

        return {
            strategyMode,
            weavingIntensityPct: Math.round(weavingIntensityPct),
            brakeDragPct: Math.round(brakeDragPct),
            projectedTireTempC: parseFloat(projectedTireTempC.toFixed(1)),
            projectedBrakeTempC: parseFloat(projectedBrakeTempC.toFixed(1)),
            restartGripReady: projectedTireTempC >= this.minTireRestartTempC && projectedBrakeTempC >= this.minBrakeTempC,
        };
    }
}
