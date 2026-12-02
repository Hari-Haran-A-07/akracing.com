import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Brake Bias Migration & Rear-Locking Stability Controller
 * Computes dynamic longitudinal weight transfer under braking and evaluates whether
 * the driver's brake bias setting protects against rear axle instability.
 */
export class BrakeBiasStabilizer {
    constructor(staticFrontWeightPct = 46.0, cgHeightM = 0.42, wheelbaseM = 2.65) {
        this.staticFrontWeightPct = staticFrontWeightPct;
        this.cgHeightM = cgHeightM;
        this.wheelbaseM = wheelbaseM;
    }

    evaluateBias(decelerationG, currentFrontBiasPct, frontGripMu = 1.35, rearGripMu = 1.35) {
        const g = Math.max(0, decelerationG);
        const weightTransferPct = g * (this.cgHeightM / this.wheelbaseM) * 100.0;
        const dynamicFrontLoadPct = clamp(this.staticFrontWeightPct + weightTransferPct, 40.0, 82.0);

        const muRatioFactor = frontGripMu / Math.max(0.4, frontGripMu + rearGripMu);
        const idealFrontBiasPct = clamp(dynamicFrontLoadPct * (0.94 + (muRatioFactor - 0.5) * 0.25), 50.0, 72.0);
        const biasErrorPct = currentFrontBiasPct - idealFrontBiasPct;

        let stabilityState = 'BALANCED_BRAKING';
        let pitWallRecommendation = 'HOLD_CURRENT_BIAS';

        if (biasErrorPct < -2.0) {
            stabilityState = 'REAR_LOCKING_RISK';
            pitWallRecommendation = `SHIFT_BIAS_FORWARD_+${Math.abs(biasErrorPct).toFixed(1)}%`;
        } else if (biasErrorPct > 3.0) {
            stabilityState = 'FRONT_LOCKING_UNDERSTEER';
            pitWallRecommendation = `SHIFT_BIAS_REARWARD_-${(biasErrorPct - 1.5).toFixed(1)}%`;
        }

        return {
            decelerationG: parseFloat(g.toFixed(2)),
            dynamicFrontLoadPct: parseFloat(dynamicFrontLoadPct.toFixed(2)),
            idealFrontBiasPct: parseFloat(idealFrontBiasPct.toFixed(2)),
            currentFrontBiasPct: parseFloat(currentFrontBiasPct.toFixed(2)),
            biasErrorPct: parseFloat(biasErrorPct.toFixed(2)),
            stabilityState,
            pitWallRecommendation,
        };
    }
}
