/**
 * Ajith Kumar Racing - Multi-Stint Compound Allocation Cost-Benefit Optimizer
 */
export class StintCompoundCostOptimizer {
    selectPlan(plans = []) {
        if (!plans.length) return null;
        const ranked = [...plans].sort((a, b) => a.projectedRaceTimeSec - b.projectedRaceTimeSec);
        return {
            optimalPlanName: ranked[0].name,
            bestTimeSec: ranked[0].projectedRaceTimeSec,
        };
    }
}
