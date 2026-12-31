/**
 * Ajith Kumar Racing - Damper High-Velocity Rebound Cavitation Detector
 */
export class ReboundCavitationDetector {
    detectCavitation(reboundVelocityMmPerSec, wheelLoadN, damperTempC) {
        const zeroTireLoadDrop = wheelLoadN <= 40.0;
        const highVelocityStroke = reboundVelocityMmPerSec < -420.0;
        const risk = zeroTireLoadDrop && highVelocityStroke && damperTempC >= 95.0;

        return {
            cavitationRisk: risk,
            recommendation: risk ? 'INCREASE_NITROGEN_CANISTER_PRESSURE_+2_BAR' : 'DAMPING_COLUMN_SOLID',
        };
    }
}
