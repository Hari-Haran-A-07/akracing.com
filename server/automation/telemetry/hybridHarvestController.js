import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - MGU-K Hybrid Energy Harvest & Battery Thermal Limiter
 * Balances regenerative braking harvest against battery state-of-charge and cell temperature limits.
 */
export class HybridHarvestController {
    constructor(maxLapHarvestMj = 2.0, maxCellTempC = 56.0) {
        this.maxLapHarvestMj = maxLapHarvestMj;
        this.maxCellTempC = maxCellTempC;
    }

    evaluateEnergyWindow(socPct, cellTempC, harvestedThisLapMj, brakePressureBar) {
        const clampedSoc = clamp(socPct, 0, 100);
        const thermalOverheat = cellTempC >= this.maxCellTempC;
        const lapHarvestRemainingMj = Math.max(0, this.maxLapHarvestMj - harvestedThisLapMj);

        let harvestMode = 'REGEN_ACTIVE';
        let maxRegenKw = 120.0;

        if (thermalOverheat) {
            harvestMode = 'THERMAL_DERATE_COAST_COOLING';
            maxRegenKw = 35.0;
        } else if (clampedSoc >= 96.0 || lapHarvestRemainingMj <= 0.02) {
            harvestMode = 'BATTERY_OR_LAP_CAP_REACHED';
            maxRegenKw = 0.0;
        } else if (brakePressureBar < 15.0) {
            harvestMode = 'LIGHT_LIFT_REGEN';
            maxRegenKw = 45.0;
        }

        const deployAllowed = clampedSoc > 12.0 && !thermalOverheat;

        return {
            socPct: parseFloat(clampedSoc.toFixed(1)),
            cellTempC: parseFloat(cellTempC.toFixed(1)),
            lapHarvestRemainingMj: parseFloat(lapHarvestRemainingMj.toFixed(3)),
            maxRegenKw,
            deployAllowed,
            harvestMode,
        };
    }
}
