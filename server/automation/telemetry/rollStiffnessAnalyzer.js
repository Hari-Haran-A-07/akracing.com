import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Anti-Roll Bar (ARB) & Lateral Load Transfer Distribution (LLTD) Analyzer
 * Evaluates front-to-rear roll stiffness ratio and suggests blade adjustments for mid-corner balance.
 */
export class RollStiffnessAnalyzer {
    calculateLltd(frontArbBlade, rearArbBlade, frontSpringNmMm = 180, rearSpringNmMm = 165) {
        const frontRollStiffness = (frontSpringNmMm * 1.1) + (clamp(frontArbBlade, 1, 7) * 42.0);
        const rearRollStiffness = (rearSpringNmMm * 1.0) + (clamp(rearArbBlade, 1, 7) * 34.0);
        const totalRollStiffness = frontRollStiffness + rearRollStiffness;

        const frontLltdPct = (frontRollStiffness / totalRollStiffness) * 100.0;

        let balanceBias = 'NEUTRAL_MID_CORNER';
        let tuningAction = 'HOLD_ARB_BLADES';

        if (frontLltdPct > 56.5) {
            balanceBias = 'HIGH_FRONT_LLTD_UNDERSTEER';
            tuningAction = 'SOFTEN_FRONT_ARB_OR_STIFFEN_REAR_1_CLICK';
        } else if (frontLltdPct < 48.5) {
            balanceBias = 'LOW_FRONT_LLTD_OVERSTEER';
            tuningAction = 'STIFFEN_FRONT_ARB_1_CLICK';
        }

        return {
            frontRollStiffness: parseFloat(frontRollStiffness.toFixed(1)),
            rearRollStiffness: parseFloat(rearRollStiffness.toFixed(1)),
            frontLltdPct: parseFloat(frontLltdPct.toFixed(2)),
            balanceBias,
            tuningAction,
        };
    }
}
