/**
 * Ajith Kumar Racing - Pit-Entry Bollard & Entry-Line Compliance Auditor
 */
export class PitEntryBollardAuditor {
    auditEntry(passedCorrectSideOfBollard, hitBollard = false) {
        const legal = passedCorrectSideOfBollard && !hitBollard;
        return {
            legal,
            verdict: !passedCorrectSideOfBollard
                ? 'PIT_ENTRY_BOLLARD_VIOLATION_FIVE_SEC_PENALTY'
                : (hitBollard ? 'BOLLARD_CONTACT_WARNING_NOSE_DAMAGE_CHECK' : 'PIT_ENTRY_CLEAN'),
        };
    }
}
