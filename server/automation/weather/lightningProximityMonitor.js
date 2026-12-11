/**
 * Ajith Kumar Racing - Trackside Lightning Proximity & FIA Marshal Safety Monitor
 */
export class LightningProximityMonitor {
    evaluateStormProximity(closestStrikeKm, strikesInLast15Min = 0) {
        let safetyLevel = 'CLEAR_OPERATIONS';
        let pitWallDirective = 'MARSHALS_AND_PIT_CREW_NORMAL';

        if (closestStrikeKm <= 10.0) {
            safetyLevel = 'RED_ALERT_SUSPEND_TRACK_ACTIVITY';
            pitWallDirective = 'CLEAR_PIT_LANE_MARSHALS_SHELTER_IMMEDIATELY';
        } else if (closestStrikeKm <= 16.0 || strikesInLast15Min >= 5) {
            safetyLevel = 'AMBER_STANDBY_STORM_APPROACHING';
            pitWallDirective = 'PREPARE_GARAGE_SHUTTERS_AND_RAIN_TIRES';
        }

        return {
            closestStrikeKm: parseFloat(closestStrikeKm.toFixed(1)),
            strikesInLast15Min,
            safetyLevel,
            pitWallDirective,
        };
    }
}
