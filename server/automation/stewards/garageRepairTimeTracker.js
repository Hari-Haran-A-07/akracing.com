/**
 * Ajith Kumar Racing - Endurance Garage Repair Time Budget & Minimum Distance Tracker
 */
export class GarageRepairTimeTracker {
    evaluateRepairBudget(estimatedRepairMinutes, remainingRaceMinutes, currentLapsCompleted, totalWinnerProjectedLaps) {
        const minClassificationLaps = Math.ceil(totalWinnerProjectedLaps * 0.70);
        const lapsStillNeeded = Math.max(0, minClassificationLaps - currentLapsCompleted);
        const timeAfterRepairMinutes = remainingRaceMinutes - estimatedRepairMinutes;

        return {
            lapsStillNeeded,
            timeAfterRepairMinutes,
            worthRepairing: timeAfterRepairMinutes >= lapsStillNeeded * 2.0,
        };
    }
}
