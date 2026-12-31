/**
 * Ajith Kumar Racing - Pre-Storm Slick-to-Wet Cut-Off Trigger
 */
export class PreStormSlickCutoffTrigger {
    shouldBoxPreemptively(rainArrivalMinutes, outLapTimeMinutes, slickPaceDropSec = 0) {
        const imminentImpact = rainArrivalMinutes <= outLapTimeMinutes + 1.0;
        return {
            boxPreemptively: imminentImpact || slickPaceDropSec >= 3.5,
            call: imminentImpact ? 'BOX_NOW_AHEAD_OF_SQUALL_AVOID_SPIN' : 'STAY_OUT_ONE_MORE_SLICK_LAP',
        };
    }
}
