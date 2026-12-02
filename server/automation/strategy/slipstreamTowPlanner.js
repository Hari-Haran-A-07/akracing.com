import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Qualifying Slipstream Tow & Clean-Air Gap Planner
 * Models straight-line drag reduction gain vs dirty-air cornering downforce penalty.
 */
export class SlipstreamTowPlanner {
    evaluateGap(gapAheadSec, straightSectorRatioPct = 60.0) {
        // Optimal qualifying tow is 1.5s - 3.0s ahead; < 1.0s causes heavy cornering wash
        const towEffectiveness = gapAheadSec <= 4.5
            ? Math.exp(-Math.pow((gapAheadSec - 2.1) / 1.4, 2))
            : 0;

        const maxStraightGainSec = 0.55 * clamp(straightSectorRatioPct / 65.0, 0.4, 1.3);
        const towGainSec = towEffectiveness * maxStraightGainSec;

        const dirtyAirPenaltySec = gapAheadSec < 1.4
            ? clamp((1.4 - gapAheadSec) * 0.42, 0, 0.58)
            : 0;

        const netLapDeltaSec = towGainSec - dirtyAirPenaltySec;

        let releaseInstruction = 'GAP_OPTIMAL_PUSH_LAP';
        if (gapAheadSec < 1.2) releaseInstruction = 'BACK_OFF_DIRTY_AIR_LOSS';
        else if (gapAheadSec > 3.8) releaseInstruction = 'CLOSE_UP_FOR_SLIPSTREAM';

        return {
            gapAheadSec: parseFloat(gapAheadSec.toFixed(2)),
            towGainSec: parseFloat(towGainSec.toFixed(3)),
            dirtyAirPenaltySec: parseFloat(dirtyAirPenaltySec.toFixed(3)),
            netLapDeltaSec: parseFloat(netLapDeltaSec.toFixed(3)),
            releaseInstruction,
        };
    }
}
