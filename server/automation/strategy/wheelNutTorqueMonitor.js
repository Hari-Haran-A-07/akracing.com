/**
 * Ajith Kumar Racing - Centerlock Wheel-Nut Gun Torque & Engagement Guard
 * Inspects wheel-gun telemetry across FL/FR/RL/RR corners before authorizing pit release.
 */
export class WheelNutTorqueMonitor {
    constructor(minPeakTorqueNm = 520.0, minEngagementTurns = 4.2) {
        this.minPeakTorqueNm = minPeakTorqueNm;
        this.minEngagementTurns = minEngagementTurns;
    }

    auditWheelGuns(corners = {}) {
        const faults = [];

        for (const corner of ['fl', 'fr', 'rl', 'rr']) {
            const sample = corners[corner];
            if (!sample) {
                faults.push({ corner, issue: 'MISSING_WHEEL_GUN_TELEMETRY' });
                continue;
            }
            if (sample.engagementTurns < this.minEngagementTurns) {
                faults.push({ corner, issue: 'CROSS_THREAD_OR_SHALLOW_ENGAGEMENT' });
            } else if (sample.peakTorqueNm < this.minPeakTorqueNm) {
                faults.push({ corner, issue: 'INSUFFICIENT_CLAMP_TORQUE' });
            }
        }

        return {
            allCornersSecured: faults.length === 0,
            faultCount: faults.length,
            faults,
            releaseAuthorization: faults.length === 0 ? 'WHEEL_NUTS_TORQUE_VERIFIED' : 'HOLD_RE_TORQUE_WHEEL',
        };
    }
}
