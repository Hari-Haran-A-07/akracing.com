import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Coolant Pressurization & Steam Cavitation Guard
 * Estimates dynamic coolant boiling threshold from radiator cap pressure to prevent cylinder-head cavitation.
 */
export class CoolantCavitationGuard {
    /**
     * Approximate water-glycol motorsport coolant boiling point vs absolute system pressure.
     */
    estimateBoilingPointC(gaugePressureBar) {
        const safePressure = clamp(gaugePressureBar, 0.0, 2.5);
        // Atmospheric (0 bar gauge) ~104C for 50/50 race mix, rising ~14.5C per bar of cap pressure
        return parseFloat((104.0 + safePressure * 14.5).toFixed(1));
    }

    evaluateCoolingMargin(coolantTempC, systemPressureBar) {
        const boilingTempC = this.estimateBoilingPointC(systemPressureBar);
        const cavitationMarginC = boilingTempC - coolantTempC;

        let engineDerateState = 'FULL_POWER';
        if (cavitationMarginC <= 4.5 || systemPressureBar < 0.7) {
            engineDerateState = 'CRITICAL_CAVITATION_MAP_DERATE';
        } else if (cavitationMarginC <= 11.0) {
            engineDerateState = 'ELEVATED_TEMP_OPEN_GRILLE';
        }

        return {
            coolantTempC: parseFloat(coolantTempC.toFixed(1)),
            systemPressureBar: parseFloat(systemPressureBar.toFixed(2)),
            boilingPointC: boilingTempC,
            cavitationMarginC: parseFloat(cavitationMarginC.toFixed(1)),
            engineDerateState,
        };
    }
}
