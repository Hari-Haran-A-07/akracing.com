/**
 * Ajith Kumar Racing - Qualifying Track-Evolution Grip Ramp & Last-Run Timer
 */
export class QualiTrackEvolutionModel {
    planFinalRun(sessionRemainingSec, outLapSec, flyingLapSec, improvementSecPerMin = 0.08) {
        const minRequiredSec = outLapSec + flyingLapSec + 10.0; // 10s safety margin before chequered flag
        const windowSlackSec = sessionRemainingSec - minRequiredSec;

        if (windowSlackSec < 0) {
            return {
                canStartFlyingLap: false,
                expectedEvolutionGainSec: 0,
                pitWallCall: 'ABORT_GARAGE_RUN_INSUFFICIENT_TIME',
            };
        }

        const holdSeconds = Math.max(0, Math.floor(windowSlackSec - 15.0));
        const expectedEvolutionGainSec = (holdSeconds / 60.0) * improvementSecPerMin;

        return {
            canStartFlyingLap: true,
            optimalHoldSec: holdSeconds,
            expectedEvolutionGainSec: parseFloat(expectedEvolutionGainSec.toFixed(3)),
            pitWallCall: holdSeconds > 20
                ? `HOLD_${holdSeconds}S_FOR_MAXIMUM_TRACK_EVOLUTION`
                : 'DISPATCH_CAR_IMMEDIATELY_FOR_FINAL_FLYER',
        };
    }
}
