/**
 * Ajith Kumar Racing - Exposed Corner-Exit Wind-Shear Balance Shift Predictor
 */
export class CornerExitGustPredictor {
    evaluateGustExposure(gustSpeedKmh, carExitSpeedKmh, cornerDirection = 'EXPOSED_APEX') {
        const ratio = gustSpeedKmh / Math.max(40.0, carExitSpeedKmh);
        const snapRisk = ratio >= 0.28;
        return {
            cornerDirection,
            snapRisk,
            advice: snapRisk ? 'INCREASE_TC_1_CLICK_FOR_EXIT_GUSTS' : 'EXIT_BALANCE_PREDICTABLE',
        };
    }
}
