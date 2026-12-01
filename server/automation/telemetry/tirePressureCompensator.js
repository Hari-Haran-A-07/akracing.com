import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Cold-to-Hot Tire Pressure Thermal Compensator
 * Uses Ideal Gas Law thermal expansion to determine optimal cold pit-lane starting pressures
 * for GT3 slicks and wets to hit target hot operating windows.
 */
export class TirePressureCompensator {
    constructor(targetHotPsi = 27.0) {
        this.targetHotPsi = targetHotPsi;
        this.atmosphericPsi = 14.696;
        this.kelvinOffset = 273.15;
    }

    /**
     * Predict hot operating pressure from a given cold inflation and expected hot gas temp.
     * @param {number} coldPsi Cold gauge pressure (PSI)
     * @param {number} coldTempC Ambient / blanket temperature (°C)
     * @param {number} expectedHotTempC Expected internal carcass gas temperature (°C)
     * @param {number} moistureFactor Extra pressure gain factor from internal tire air moisture (0-0.06)
     */
    predictHotPressure(coldPsi, coldTempC, expectedHotTempC, moistureFactor = 0.02) {
        const coldAbsPsi = coldPsi + this.atmosphericPsi;
        const tColdK = coldTempC + this.kelvinOffset;
        const tHotK = expectedHotTempC + this.kelvinOffset;

        const expansionRatio = (tHotK / tColdK) * (1.0 + clamp(moistureFactor, 0, 0.08));
        const hotAbsPsi = coldAbsPsi * expansionRatio;
        const hotGaugePsi = hotAbsPsi - this.atmosphericPsi;

        return parseFloat(hotGaugePsi.toFixed(2));
    }

    /**
     * Compute recommended cold starting pressure to achieve targetHotPsi at expectedHotTempC.
     */
    calculateTargetColdPressure(coldTempC, expectedHotTempC, moistureFactor = 0.02) {
        const targetHotAbs = this.targetHotPsi + this.atmosphericPsi;
        const tColdK = coldTempC + this.kelvinOffset;
        const tHotK = expectedHotTempC + this.kelvinOffset;

        const expansionRatio = (tHotK / tColdK) * (1.0 + clamp(moistureFactor, 0, 0.08));
        const requiredColdAbs = targetHotAbs / expansionRatio;
        const requiredColdGauge = clamp(requiredColdAbs - this.atmosphericPsi, 16.0, 26.5);

        return {
            targetHotPsi: this.targetHotPsi,
            coldTempC,
            expectedHotTempC,
            recommendedColdPsi: parseFloat(requiredColdGauge.toFixed(2)),
            expectedDeltaPsi: parseFloat((this.targetHotPsi - requiredColdGauge).toFixed(2)),
        };
    }

    /**
     * Classify live hot tire pressure status against optimal GT3 window (target ± 0.6 PSI).
     */
    evaluateLiveWindow(liveHotPsi) {
        const delta = liveHotPsi - this.targetHotPsi;
        let state = 'OPTIMAL_WINDOW';
        if (delta < -0.6) state = 'UNDER_INFLATED_SHOULDER_WEAR';
        else if (delta > 0.6) state = 'OVER_INFLATED_CROWN_LOSS';

        return {
            liveHotPsi: parseFloat(liveHotPsi.toFixed(2)),
            deltaFromTargetPsi: parseFloat(delta.toFixed(2)),
            state,
            gripEfficiency: parseFloat(clamp(1.0 - Math.abs(delta) * 0.035, 0.80, 1.0).toFixed(3)),
        };
    }
}
