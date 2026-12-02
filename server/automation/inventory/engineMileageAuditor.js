import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Endurance Power-Unit Crank Hours & Over-Rev Fatigue Auditor
 * Weights runtime hours by high-RPM load and mechanical downshift over-rev spikes.
 */
export class EngineMileageAuditor {
    constructor(rebuildIntervalHours = 50.0) {
        this.rebuildIntervalHours = rebuildIntervalHours;
        this.weightedHours = 0;
        this.overRevEvents = 0;
    }

    logStint(totalMinutes, highRpmMinutes, downshiftOverRevCount = 0) {
        const baseHours = Math.max(0, totalMinutes) / 60.0;
        const highLoadPenaltyHours = (Math.max(0, highRpmMinutes) / 60.0) * 0.65;
        const overRevEquivalentHours = Math.max(0, downshiftOverRevCount) * 0.45;

        this.weightedHours += baseHours + highLoadPenaltyHours + overRevEquivalentHours;
        this.overRevEvents += Math.max(0, downshiftOverRevCount);

        const remainingHours = Math.max(0, this.rebuildIntervalHours - this.weightedHours);
        const lifeRemainingPct = clamp((remainingHours / this.rebuildIntervalHours) * 100, 0, 100);

        let engineHealthStatus = 'RACE_SPEC_HEALTHY';
        if (lifeRemainingPct <= 10 || this.overRevEvents >= 6) {
            engineHealthStatus = 'REBUILD_REQUIRED_CRITICAL';
        } else if (lifeRemainingPct <= 25) {
            engineHealthStatus = 'SCHEDULE_ENDURANCE_BORESCOPE';
        }

        return {
            cumulativeWeightedHours: parseFloat(this.weightedHours.toFixed(2)),
            remainingHours: parseFloat(remainingHours.toFixed(2)),
            lifeRemainingPct: parseFloat(lifeRemainingPct.toFixed(1)),
            overRevEvents: this.overRevEvents,
            engineHealthStatus,
        };
    }
}
