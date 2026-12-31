/**
 * Ajith Kumar Racing - 24H Endurance Brake Pad & Rotor Swap Overlap Optimizer
 */
export class PadSwapStopOverlapOptimizer {
    evaluateSwapWindow(padLifeRemainingLaps, nextFullFuelStopInLaps, totalLapsRemaining) {
        const mustSwapBeforeFinish = padLifeRemainingLaps < totalLapsRemaining;
        const alignsWithNextStop = Math.abs(padLifeRemainingLaps - nextFullFuelStopInLaps) <= 4;

        return {
            mustSwapBeforeFinish,
            combineWithFuelStop: mustSwapBeforeFinish && alignsWithNextStop,
            directive: mustSwapBeforeFinish
                ? (alignsWithNextStop ? 'COMBINE_PAD_CHANGE_WITH_SCHEDULED_FUEL_STOP' : 'PLAN_EARLY_COMBINED_PAD_BOX')
                : 'PADS_CLEAR_TO_CHEQUERED_FLAG',
        };
    }
}
