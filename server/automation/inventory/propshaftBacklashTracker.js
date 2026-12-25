/**
 * Ajith Kumar Racing - Carbon Propshaft Torsional Coupler & Backlash Wear Tracker
 */
export class PropshaftBacklashTracker {
    constructor(maxBacklashDeg = 3.5) {
        this.maxBacklashDeg = maxBacklashDeg;
    }

    inspectPlay(measuredPlayDeg) {
        const wearPct = Math.min(100, (measuredPlayDeg / this.maxBacklashDeg) * 100);
        return {
            wearPct: parseFloat(wearPct.toFixed(1)),
            replaceCoupler: measuredPlayDeg >= this.maxBacklashDeg,
        };
    }
}
