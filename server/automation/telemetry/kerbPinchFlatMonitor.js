/**
 * Ajith Kumar Racing - Tire Sidewall Deflection & Kerb Pinch-Flat Risk Monitor
 */
export class KerbPinchFlatMonitor {
    constructor(minSafeHotPsi = 23.8, criticalVerticalG = 4.2) {
        this.minSafeHotPsi = minSafeHotPsi;
        this.criticalVerticalG = criticalVerticalG;
    }

    evaluateKerbStrike(corner, hotPressurePsi, verticalSpikeG) {
        const lowSidewallSupport = hotPressurePsi < this.minSafeHotPsi;
        const severeSpike = verticalSpikeG >= this.criticalVerticalG;
        const pinchRisk = (lowSidewallSupport && verticalSpikeG >= 3.2) || verticalSpikeG >= 5.2;

        return {
            corner,
            pinchRisk,
            alert: pinchRisk
                ? `HIGH_PINCH_FLAT_RISK_${corner.toUpperCase()}_INSPECT_PRESSURE_TREND`
                : (severeSpike ? `HARD_KERB_IMPACT_${corner.toUpperCase()}_LOGGED` : 'SIDEWALL_OK'),
        };
    }
}
