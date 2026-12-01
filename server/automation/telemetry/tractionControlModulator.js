import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Traction Control (TC) Slip-Target & Torque Cut Controller
 * Evaluates longitudinal driven-axle slip against surface grip target windows and determines
 * ignition retard vs individual cylinder fuel-cut intervention.
 */
export class TractionControlModulator {
    constructor(tcLevel = 4) {
        // TC level 1 (minimum intervention / aggressive) -> 8 (maximum wet safety)
        this.tcLevel = clamp(tcLevel, 1, 8);
    }

    getTargetSlipRatio(surfaceCondition = 'DRY') {
        const baseTargets = {
            DRY: 0.075,
            DAMP: 0.055,
            WET: 0.040,
        };
        const base = baseTargets[surfaceCondition] ?? baseTargets.DRY;
        // Higher TC level tightens allowable wheel slip
        const levelAdjustment = (this.tcLevel - 4) * 0.004;
        return parseFloat(clamp(base - levelAdjustment, 0.022, 0.11).toFixed(4));
    }

    evaluateSlipIntervention(frontRefSpeedKmh, rearLeftSpeedKmh, rearRightSpeedKmh, surfaceCondition = 'DRY') {
        const refSpeed = Math.max(5.0, frontRefSpeedKmh);
        const maxDrivenSpeed = Math.max(rearLeftSpeedKmh, rearRightSpeedKmh);
        const slipRatio = Math.max(0, (maxDrivenSpeed - refSpeed) / refSpeed);
        const targetSlip = this.getTargetSlipRatio(surfaceCondition);
        const slipExcess = slipRatio - targetSlip;

        let interventionMode = 'NONE';
        let torqueCutPct = 0;

        if (slipExcess > 0.06) {
            interventionMode = 'CYLINDER_FUEL_CUT';
            torqueCutPct = clamp(35 + (slipExcess - 0.06) * 400, 35, 85);
        } else if (slipExcess > 0) {
            interventionMode = 'IGNITION_TIMING_RETARD';
            torqueCutPct = clamp((slipExcess / 0.06) * 35, 2, 35);
        }

        return {
            tcLevel: this.tcLevel,
            surfaceCondition,
            slipRatio: parseFloat(slipRatio.toFixed(4)),
            targetSlipRatio: targetSlip,
            slipExcess: parseFloat(Math.max(0, slipExcess).toFixed(4)),
            interventionMode,
            torqueCutPct: parseFloat(torqueCutPct.toFixed(1)),
        };
    }
}
