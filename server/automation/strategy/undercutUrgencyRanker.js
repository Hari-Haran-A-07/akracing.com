/**
 * Ajith Kumar Racing - Rival Box Reaction-Lap Undercut Urgency Ranker
 */
export class UndercutUrgencyRanker {
    rankReactionUrgency(gapBeforeRivalPittedSec, rivalFreshOutlapGainSec, ourCurrentTireWearPct) {
        const projectedThreatSec = rivalFreshOutlapGainSec - gapBeforeRivalPittedSec;
        const urgentBox = projectedThreatSec >= -0.3 || ourCurrentTireWearPct >= 75;

        return {
            projectedThreatSec: parseFloat(projectedThreatSec.toFixed(2)),
            urgentBox,
            call: urgentBox ? 'BOX_IMMEDIATELY_COVER_UNDERCUT' : 'RUN_OVER_CUT_CLEAR_AIR',
        };
    }
}
