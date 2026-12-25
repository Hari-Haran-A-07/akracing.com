/**
 * Ajith Kumar Racing - Qualifying Out-Lap Sector 3 Congestion & Spacing Predictor
 */
export class QualiTowSpacingPredictor {
    assessOutlapPack(carsAheadInSector3, gapToCarAheadSec, minTargetGapSec = 4.0) {
        const congested = carsAheadInSector3 >= 4 && gapToCarAheadSec < minTargetGapSec;
        const delayBeforeTurn1Sec = congested ? parseFloat((minTargetGapSec - gapToCarAheadSec).toFixed(2)) : 0;

        return {
            congested,
            delayBeforeTurn1Sec,
            instruction: congested
                ? `BACK_OFF_${delayBeforeTurn1Sec}S_BEFORE_FINAL_CORNER`
                : 'BUILD_SPEED_CLEAN_START_LINE',
        };
    }
}
