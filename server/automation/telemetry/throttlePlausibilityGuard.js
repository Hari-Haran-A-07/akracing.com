/**
 * Ajith Kumar Racing - Dual-Track Throttle Pedal Sensor (TPS) Plausibility Guard
 */
export class ThrottlePlausibilityGuard {
    constructor(maxTrackDeltaPct = 4.0) {
        this.maxTrackDeltaPct = maxTrackDeltaPct;
    }

    auditPedalTracks(trackAPct, trackBPct, brakeActive = false) {
        const trackDeltaPct = Math.abs(trackAPct - trackBPct);
        const sensorMismatch = trackDeltaPct > this.maxTrackDeltaPct;
        const brakeThrottleOverride = brakeActive && Math.min(trackAPct, trackBPct) > 25.0;

        let ecuState = 'TPS_PLAUSIBLE';
        if (sensorMismatch) ecuState = 'LIMP_HOME_TPS_TRACK_MISMATCH';
        else if (brakeThrottleOverride) ecuState = 'BRAKE_OVERRIDE_CUT_THROTTLE_TORQUE';

        return {
            trackDeltaPct: parseFloat(trackDeltaPct.toFixed(2)),
            sensorMismatch,
            brakeThrottleOverride,
            ecuState,
        };
    }
}
