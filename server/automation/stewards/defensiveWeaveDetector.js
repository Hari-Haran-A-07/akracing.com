/**
 * Ajith Kumar Racing - Straight-Line Defensive Direction-Change Counter
 */
export class DefensiveWeaveDetector {
    auditDirectionChanges(directionChangesCount, defendingInBrakingZone = false) {
        const violation = directionChangesCount > 1 || defendingInBrakingZone;
        return {
            violation,
            verdict: violation ? 'STEWARD_WARNING_MOVING_UNDER_BRAKING_OR_DOUBLE_DEFENSE' : 'DEFENSE_LEGAL',
        };
    }
}
