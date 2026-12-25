/**
 * Ajith Kumar Racing - Formation Lap Ten-Car-Length Gap & Weaving Auditor
 */
export class FormationLapAuditor {
    auditSpacing(carLengthsBehindAhead, paceCarSpeedKmh, inGridApproachZone = false) {
        const maxAllowedLengths = 10.0;
        const tooFarBack = !inGridApproachZone && carLengthsBehindAhead > maxAllowedLengths;

        return {
            tooFarBack,
            paceCarSpeedKmh,
            verdict: tooFarBack ? 'CLOSE_GAP_WITHIN_TEN_CAR_LENGTHS' : 'FORMATION_SPACING_LEGAL',
        };
    }
}
