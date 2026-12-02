/**
 * Ajith Kumar Racing - Pit Entry & Exit Blend-Line Crossing Auditor
 * Validates lateral clearance from white blend lines during pit-in and pit-out phases.
 */
export class PitBlendLineMonitor {
    constructor(warningBufferMeters = 0.20) {
        this.warningBufferMeters = warningBufferMeters;
        this.infringements = [];
    }

    auditZonePassage(zoneType, lateralClearanceMeters, wheelsOverLine = 0) {
        const crossed = wheelsOverLine > 0 || lateralClearanceMeters < 0;

        let verdict = 'LEGAL_BLEND_PASSAGE';
        let stewardPenaltyRisk = 'NONE';

        if (crossed) {
            this.infringements.push({ zoneType, wheelsOverLine, timestamp: Date.now() });
            verdict = `VIOLATION_${zoneType.toUpperCase()}_WHITE_LINE_CROSSED`;
            stewardPenaltyRisk = wheelsOverLine >= 2 || this.infringements.length > 1
                ? 'FIVE_SECOND_TIME_PENALTY'
                : 'BLACK_AND_WHITE_WARNING_FLAG';
        } else if (lateralClearanceMeters < this.warningBufferMeters) {
            verdict = 'MARGINAL_BLEND_CLEARANCE';
            stewardPenaltyRisk = 'ADVISORY_KEEP_MARGIN';
        }

        return {
            zoneType,
            lateralClearanceMeters: parseFloat(lateralClearanceMeters.toFixed(3)),
            crossed,
            totalInfringements: this.infringements.length,
            verdict,
            stewardPenaltyRisk,
        };
    }
}
