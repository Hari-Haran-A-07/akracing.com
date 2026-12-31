/**
 * Ajith Kumar Racing - Endurance Windshield Tear-Off Stack & Pit-Stop Pull Planner
 */
export class TearOffVisibilityPlanner {
    constructor(totalLayers = 4) {
        this.remainingLayers = totalLayers;
    }

    evaluatePitPull(rubberBugBuildUpPct) {
        const shouldPull = rubberBugBuildUpPct >= 55.0 && this.remainingLayers > 0;
        if (shouldPull) this.remainingLayers--;

        return {
            pullTearOffAtStop: shouldPull,
            remainingLayers: this.remainingLayers,
        };
    }
}
