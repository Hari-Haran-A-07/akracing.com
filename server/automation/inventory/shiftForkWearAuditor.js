/**
 * Ajith Kumar Racing - Sequential Gearbox Shift-Fork Deflection & Engagement Auditor
 */
export class ShiftForkWearAuditor {
    auditShiftSignature(failedEngagementsCount, actuatorForceSpikeN) {
        const forkBentRisk = failedEngagementsCount >= 2 || actuatorForceSpikeN >= 1450;
        return {
            forkBentRisk,
            directive: forkBentRisk ? 'BORESCOPE_GEARBOX_FORKS_AND_BARREL' : 'SHIFT_MECHANISM_CLEAN',
        };
    }
}
