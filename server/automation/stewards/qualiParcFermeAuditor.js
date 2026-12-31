/**
 * Ajith Kumar Racing - Post-Qualifying Parc Fermé Prohibited Work Auditor
 */
export class QualiParcFermeAuditor {
    auditGarageActions({ coolingFansApplied = false, tireBlanketsRemoved = true, telemetryDownloadOnly = true, tirePressureAdjusted = false }) {
        const illegal = !tireBlanketsRemoved || !telemetryDownloadOnly || tirePressureAdjusted;
        return {
            parcFermeLegal: !illegal,
            coolingFansLegal: coolingFansApplied,
            verdict: illegal ? 'PARC_FERME_BREACH_PIT_START_PENALTY' : 'PARC_FERME_CLEAN',
        };
    }
}
