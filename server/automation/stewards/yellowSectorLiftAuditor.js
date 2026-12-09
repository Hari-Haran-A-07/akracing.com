/**
 * Ajith Kumar Racing - Qualifying Single/Double Yellow Flag Lift Compliance Auditor
 */
export class YellowSectorLiftAuditor {
    auditSectorPassage(flagType, normalThrottlePct, sectorThrottlePct, speedDropPct, sectorIsPersonalBest = false) {
        if (flagType === 'GREEN') {
            return { compliant: true, verdict: 'GREEN_SECTOR_PUSH' };
        }

        const throttleReductionPct = normalThrottlePct - sectorThrottlePct;
        const requiredSpeedDrop = flagType === 'DOUBLE_YELLOW' ? 15.0 : 8.0;
        const demonstrableLift = throttleReductionPct >= 20.0 && speedDropPct >= requiredSpeedDrop;
        const compliant = demonstrableLift && !sectorIsPersonalBest;

        return {
            flagType,
            throttleReductionPct: parseFloat(throttleReductionPct.toFixed(1)),
            speedDropPct: parseFloat(speedDropPct.toFixed(1)),
            compliant,
            verdict: compliant
                ? 'YELLOW_LIFT_VERIFIED_LEGAL'
                : 'STEWARD_INVESTIGATION_LAP_DELETION_AND_GRID_DROP_RISK',
        };
    }
}
