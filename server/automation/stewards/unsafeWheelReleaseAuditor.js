/**
 * Ajith Kumar Racing - Fast-Lane Pit Release Proximity & Collision Radar Auditor
 */
export class UnsafeWheelReleaseAuditor {
    auditFastLaneGap(incomingCarDistMeters, incomingCarSpeedKmh, minSafeTimeSec = 2.6) {
        const etaSec = incomingCarDistMeters / Math.max(1.0, incomingCarSpeedKmh / 3.6);
        return {
            etaSec: parseFloat(etaSec.toFixed(2)),
            clearToMerge: etaSec >= minSafeTimeSec,
        };
    }
}
