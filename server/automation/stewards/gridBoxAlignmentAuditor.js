/**
 * Ajith Kumar Racing - Standing Start Grid Box Alignment & Pre-Light Creep Auditor
 */
export class GridBoxAlignmentAuditor {
    auditGridPlacement(longitudinalOffsetCm, lateralOffsetCm, creepDistanceM = 0, redLightsActive = true) {
        const boxAligned = Math.abs(longitudinalOffsetCm) <= 15.0 && Math.abs(lateralOffsetCm) <= 12.0;
        const illegalCreep = redLightsActive && creepDistanceM > 0.12;

        let stewardStatus = 'GRID_POSITION_LEGAL';
        if (illegalCreep) {
            stewardStatus = 'FALSE_START_PENALTY_RISK';
        } else if (!boxAligned) {
            stewardStatus = 'OUT_OF_GRID_BOX_FIVE_SEC_RISK';
        }

        return {
            boxAligned,
            illegalCreep,
            stewardStatus,
        };
    }
}
