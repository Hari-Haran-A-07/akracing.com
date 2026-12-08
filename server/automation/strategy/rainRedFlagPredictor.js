import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Circuit Drainage Capacity & Rain Red-Flag Cutoff Predictor
 * Estimates minutes until standing water accumulation breaches FIA red-flag safety limits.
 */
export class RainRedFlagPredictor {
    constructor(redFlagWaterDepthMm = 8.0) {
        this.redFlagWaterDepthMm = redFlagWaterDepthMm;
    }

    predictCutoffWindow(currentWaterDepthMm, rainRateMmPerHr, trackDrainageMmPerHr = 9.0) {
        const netAccumulationMmPerHr = rainRateMmPerHr - trackDrainageMmPerHr;

        if (currentWaterDepthMm >= this.redFlagWaterDepthMm) {
            return {
                netAccumulationMmPerHr: parseFloat(netAccumulationMmPerHr.toFixed(2)),
                minutesToRedFlag: 0,
                raceControlOutlook: 'RED_FLAG_CONDITIONS_ACTIVE',
            };
        }

        if (netAccumulationMmPerHr <= 0) {
            return {
                netAccumulationMmPerHr: parseFloat(netAccumulationMmPerHr.toFixed(2)),
                minutesToRedFlag: null,
                raceControlOutlook: 'DRAINAGE_KEEPING_PACE_GREEN_WETS',
            };
        }

        const remainingMm = this.redFlagWaterDepthMm - currentWaterDepthMm;
        const minutesToRedFlag = clamp((remainingMm / netAccumulationMmPerHr) * 60.0, 1, 240);

        return {
            netAccumulationMmPerHr: parseFloat(netAccumulationMmPerHr.toFixed(2)),
            minutesToRedFlag: Math.round(minutesToRedFlag),
            raceControlOutlook: minutesToRedFlag <= 12
                ? 'IMMINENT_RED_FLAG_HOLD_PIT_STOP'
                : 'WATER_RISING_PREPARE_FULL_WETS',
        };
    }
}
