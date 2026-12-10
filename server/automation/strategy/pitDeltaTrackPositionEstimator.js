/**
 * Ajith Kumar Racing - Pit-Lane Track Position Loss & Pack Re-Entry Estimator
 * Projects exact running position and car pack encountered after serving pit loss time.
 */
export class PitDeltaTrackPositionEstimator {
    estimatePositionDrop(currentPosition, pitLossSec, carsBehindGapsSec = []) {
        // carsBehindGapsSec: sorted array of positive gaps behind our car (e.g., [2.4, 8.1, 19.5, 25.0])
        const carsOvertakingUs = carsBehindGapsSec.filter((gap) => gap < pitLossSec);
        const projectedPosition = currentPosition + carsOvertakingUs.length;

        const closestBehindAfterStop = carsBehindGapsSec.find((gap) => gap >= pitLossSec);
        const bufferToCarBehindSec = closestBehindAfterStop !== undefined
            ? parseFloat((closestBehindAfterStop - pitLossSec).toFixed(2))
            : null;

        return {
            currentPosition,
            positionsLost: carsOvertakingUs.length,
            projectedPosition,
            bufferToCarBehindSec,
        };
    }
}
