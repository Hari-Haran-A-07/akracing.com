/**
 * Ajith Kumar Racing - Pit-Box Working Apron Line Encroachment Auditor
 */
export class PitBoxLineEncroachmentMonitor {
    auditCrewPosition(carStoppedCompletely, mechanicsOverFastLaneLine) {
        const infringement = !carStoppedCompletely && mechanicsOverFastLaneLine > 0;
        return {
            infringement,
            verdict: infringement ? 'EARLY_PIT_APRON_ENTRY_FINE_RISK' : 'PIT_CREW_STAGING_LEGAL',
        };
    }
}
