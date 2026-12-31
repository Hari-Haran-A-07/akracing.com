/**
 * Ajith Kumar Racing - Carbon Multi-Plate Clutch Bite-Point Drift Compensator
 */
export class ClutchBiteDriftCompensator {
    computeBiteOffset(nominalBitePct, observedEngagementPct) {
        const driftPct = observedEngagementPct - nominalBitePct;
        const recalibrationNeeded = Math.abs(driftPct) >= 5.5;

        return {
            driftPct: parseFloat(driftPct.toFixed(1)),
            recalibrationNeeded,
            recommendedTargetPct: parseFloat((nominalBitePct + driftPct * 0.8).toFixed(1)),
        };
    }
}
