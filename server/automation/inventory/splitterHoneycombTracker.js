import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Front Splitter Carbon-Nomex Honeycomb Delamination Tracker
 */
export class SplitterHoneycombTracker {
    constructor(maxImpulseScore = 80.0) {
        this.maxImpulseScore = maxImpulseScore;
        this.impactScore = 0;
    }

    logFloorHit(verticalG, speedKmh) {
        if (verticalG >= 3.5 && speedKmh >= 160) {
            this.impactScore += (verticalG - 3.0) * (speedKmh / 160.0) * 8.0;
        }
        const integrityPct = clamp(((this.maxImpulseScore - this.impactScore) / this.maxImpulseScore) * 100.0, 0, 100);
        return {
            integrityPct: parseFloat(integrityPct.toFixed(1)),
            delaminationRisk: integrityPct < 45.0,
        };
    }
}
