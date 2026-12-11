/**
 * Ajith Kumar Racing - Endurance Minimum Refueling Time & Early Release Auditor
 */
export class MinRefuelTimeAuditor {
    constructor(maxRegulatedFlowLitersPerSec = 2.35, hoseConnectOverheadSec = 3.0) {
        this.maxRegulatedFlowLitersPerSec = maxRegulatedFlowLitersPerSec;
        this.hoseConnectOverheadSec = hoseConnectOverheadSec;
    }

    auditRefuelStop(fuelAddedLiters, actualStationarySec) {
        const minLegalRefuelSec = (Math.max(0, fuelAddedLiters) / this.maxRegulatedFlowLitersPerSec) + this.hoseConnectOverheadSec;
        const marginSec = actualStationarySec - minLegalRefuelSec;

        return {
            minLegalRefuelSec: parseFloat(minLegalRefuelSec.toFixed(2)),
            actualStationarySec: parseFloat(actualStationarySec.toFixed(2)),
            marginSec: parseFloat(marginSec.toFixed(2)),
            compliant: marginSec >= 0,
            verdict: marginSec >= 0 ? 'REFUEL_DWELL_LEGAL' : 'PENALTY_SHORT_REFUELING_STOP_AND_GO',
        };
    }
}
