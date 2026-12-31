/**
 * Ajith Kumar Racing - Mandatory Pit-Stop Transponder Margin Safety Buffer Calculator
 */
export class PitTimeSafetyBufferCalc {
    computeLollipopGreenDelay(mandatoryPitSeconds, elapsedPitSeconds, transponderBufferSec = 1.2) {
        const targetTotalSec = mandatoryPitSeconds + transponderBufferSec;
        const waitRemainingSec = Math.max(0, targetTotalSec - elapsedPitSeconds);
        return {
            releaseClear: waitRemainingSec === 0,
            waitRemainingSec: parseFloat(waitRemainingSec.toFixed(2)),
        };
    }
}
