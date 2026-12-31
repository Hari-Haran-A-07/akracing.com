import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Endurance Vehicle Reliability Risk Aggregator
 */
export class ReliabilityRiskAggregator {
    scoreVehicleHealth({ engineTempRisk = 0, gearboxRisk = 0, brakeRisk = 0, electricalRisk = 0 }) {
        const compositeRiskPct = clamp((engineTempRisk * 0.32) + (gearboxRisk * 0.28) + (brakeRisk * 0.22) + (electricalRisk * 0.18), 0, 100);
        let status = 'RELIABILITY_HIGH';
        if (compositeRiskPct >= 70) status = 'CRITICAL_DNF_THREAT_MANAGE_CAR';
        else if (compositeRiskPct >= 40) status = 'ELEVATED_WEAR_PROTECT_PACE';

        return {
            compositeRiskPct: parseFloat(compositeRiskPct.toFixed(1)),
            status,
        };
    }
}
