/**
 * Ajith Kumar Racing - VSC Opportunistic Pit Delta Advantage Calculator
 * Calculates the exact track position delta saved when pitting under Virtual Safety Car vs Green Flag.
 */
export class VscPitAdvantageCalculator {
    constructor(greenPitLossSec = 22.8, vscLapSlowdownSec = 28.5) {
        this.greenPitLossSec = greenPitLossSec;
        this.vscLapSlowdownSec = vscLapSlowdownSec;
    }

    calculateTimeSavedUnderVsc(stationaryServiceSec = 18.0) {
        // Under VSC, competitors travel at a controlled delta, taking ~40% longer around the circuit.
        // Therefore, the pit stop time lost relative to cars on track is significantly compressed.
        const normalPitLossSec = this.greenPitLossSec + (stationaryServiceSec - 18.0);
        const vscPitLossSec = normalPitLossSec * 0.52; // VSC compression factor
        const deltaSavedSec = normalPitLossSec - vscPitLossSec;

        return {
            greenFlagPitLossSec: parseFloat(normalPitLossSec.toFixed(2)),
            vscPitLossSec: parseFloat(vscPitLossSec.toFixed(2)),
            deltaSavedSec: parseFloat(deltaSavedSec.toFixed(2)),
            recommendation: deltaSavedSec > 8.0 ? 'PIT_IMMEDIATELY_CHEAP_STOP' : 'STAY_OUT_ON_TRACK'
        };
    }
}
