/**
 * Ajith Kumar Racing - Braided PTFE Dry-Sump Oil Hose Pressure-Pulse Fatigue Tracker
 */
export class OilHoseCycleTracker {
    constructor(maxHours = 60.0) {
        this.maxHours = maxHours;
        this.loggedHours = 0;
    }

    logRunningHours(hours, peakTempC) {
        const tempFactor = peakTempC >= 125.0 ? 1.45 : 1.0;
        this.loggedHours += hours * tempFactor;
        return {
            effectiveHours: parseFloat(this.loggedHours.toFixed(1)),
            replaceLines: this.loggedHours >= this.maxHours,
        };
    }
}
