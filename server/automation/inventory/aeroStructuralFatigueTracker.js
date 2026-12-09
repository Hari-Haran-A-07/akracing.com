import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Rear Wing & Underfloor Diffuser Strake Structural Fatigue Tracker
 */
export class AeroStructuralFatigueTracker {
    constructor(maxImpactScore = 100.0) {
        this.maxImpactScore = maxImpactScore;
        this.accumulatedImpact = 0;
        this.gravelExcursions = 0;
    }

    logTrackExcursion(gravelTrapHits = 0, rearBumperTapG = 0) {
        this.gravelExcursions += gravelTrapHits;
        this.accumulatedImpact += (gravelTrapHits * 14.0) + (rearBumperTapG >= 2.5 ? rearBumperTapG * 9.0 : 0);

        const integrityPct = clamp(((this.maxImpactScore - this.accumulatedImpact) / this.maxImpactScore) * 100, 0, 100);

        return {
            gravelExcursions: this.gravelExcursions,
            integrityPct: parseFloat(integrityPct.toFixed(1)),
            inspectionRequired: integrityPct < 55.0,
            verdict: integrityPct < 25.0 ? 'SWAP_REAR_DIFFUSER_AND_ENDPLATES' : 'AERO_STRUCTURE_SOUND',
        };
    }
}
