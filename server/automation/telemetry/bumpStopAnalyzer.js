import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Suspension Bump-Stop Engagement & Mechanical Coil-Bind Analyzer
 */
export class BumpStopAnalyzer {
    constructor(frontPackerGapMm = 18.0, rearPackerGapMm = 24.0) {
        this.frontPackerGapMm = frontPackerGapMm;
        this.rearPackerGapMm = rearPackerGapMm;
    }

    evaluateTravel(frontHeaveTravelMm, rearHeaveTravelMm, lateralG = 0) {
        const frontBumpCompressionMm = Math.max(0, frontHeaveTravelMm - this.frontPackerGapMm);
        const rearBumpCompressionMm = Math.max(0, rearHeaveTravelMm - this.rearPackerGapMm);

        const frontSaturationPct = clamp((frontBumpCompressionMm / 12.0) * 100.0, 0, 100);
        const rearSaturationPct = clamp((rearBumpCompressionMm / 12.0) * 100.0, 0, 100);

        let handlingRisk = 'TRAVEL_UNRESTRICTED';
        if (frontSaturationPct >= 85 && Math.abs(lateralG) >= 1.5) {
            handlingRisk = 'FRONT_BUMP_STOP_SATURATED_MID_CORNER_UNDERSTEER';
        } else if (rearSaturationPct >= 85 && Math.abs(lateralG) >= 1.5) {
            handlingRisk = 'REAR_BUMP_STOP_SATURATED_SNAP_OVERSTEER_RISK';
        } else if (frontBumpCompressionMm > 0 || rearBumpCompressionMm > 0) {
            handlingRisk = 'ELASTOMER_BUMP_STOP_ENGAGED';
        }

        return {
            frontBumpCompressionMm: parseFloat(frontBumpCompressionMm.toFixed(1)),
            rearBumpCompressionMm: parseFloat(rearBumpCompressionMm.toFixed(1)),
            frontSaturationPct: parseFloat(frontSaturationPct.toFixed(1)),
            rearSaturationPct: parseFloat(rearSaturationPct.toFixed(1)),
            handlingRisk,
        };
    }
}
