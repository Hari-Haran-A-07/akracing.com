/**
 * Ajith Kumar Racing - Red-Flag Parc Fermé Compliance & Restart Grid Auditor
 */
export class RedFlagRestartAuditor {
    auditWorkPerformed(workDone = {}, raceControlPermissions = {}) {
        const violations = [];

        if (workDone.refueled && !raceControlPermissions.allowRefueling) {
            violations.push('UNAUTHORIZED_RED_FLAG_REFUELING');
        }
        if (workDone.tiresChanged && !raceControlPermissions.allowTireChange) {
            violations.push('UNAUTHORIZED_RED_FLAG_TIRE_CHANGE');
        }
        if (workDone.setupAdjusted && !raceControlPermissions.allowSetupWork) {
            violations.push('PARC_FERME_SETUP_MODIFICATION');
        }

        return {
            compliant: violations.length === 0,
            violations,
            gridVerdict: violations.length === 0 ? 'RETAIN_RUNNING_GRID_POSITION' : 'DEMOTE_TO_PIT_LANE_START',
        };
    }
}
