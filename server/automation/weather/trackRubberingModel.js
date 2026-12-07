import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Racing-Line Rubbering-In & Off-Line Marble Accumulation Model
 */
export class TrackRubberingModel {
    evaluateSurfaceEvolution(totalSessionLaps, recentRainMm = 0) {
        // Rain washes deposited rubber off the asphalt surface
        const washoutFactor = clamp(1.0 - recentRainMm * 0.35, 0.05, 1.0);
        const effectiveRubberLaps = totalSessionLaps * washoutFactor;

        const grooveGripBonusPct = clamp(effectiveRubberLaps * 0.045, 0, 5.2);
        const offlineMarbleRiskPct = clamp(Math.max(0, effectiveRubberLaps - 35) * 0.85, 0, 100);

        let trackState = 'GREEN_LOW_GRIP';
        if (grooveGripBonusPct >= 3.5) trackState = 'RUBBERED_IN_HIGH_GRIP';
        else if (grooveGripBonusPct >= 1.5) trackState = 'EVOLVING_GROOVE';

        return {
            grooveGripBonusPct: parseFloat(grooveGripBonusPct.toFixed(2)),
            offlineMarbleRiskPct: parseFloat(offlineMarbleRiskPct.toFixed(1)),
            trackState,
            overtakingAdvisory: offlineMarbleRiskPct > 55 ? 'HIGH_MARBLES_OFF_LINE_BRAKE_EARLY' : 'CLEAN_OFF_LINE_PASSES',
        };
    }
}
