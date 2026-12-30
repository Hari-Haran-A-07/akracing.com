/**
 * Ajith Kumar Racing - Virtual Safety Car (VSC) Ending Random Window Buffer Monitor
 */
export class VscEndingBufferMonitor {
    evaluateTransition(vscEndingNotified, greenLightIlluminated, currentDeltaSec, throttlePct) {
        if (vscEndingNotified && !greenLightIlluminated) {
            const prematurePush = currentDeltaSec < 0.15 || throttlePct > 85.0;
            return {
                phase: 'VSC_ENDING_ARMED',
                compliant: currentDeltaSec >= 0,
                advice: prematurePush
                    ? 'HOLD_DELTA_POSITIVE_WAIT_FOR_GREEN_PANELS'
                    : 'PREPARE_RESTART_MAINTAIN_POSITIVE_DELTA',
            };
        }

        return {
            phase: greenLightIlluminated ? 'GREEN_FLAG_RESTART' : 'VSC_HOLD',
            compliant: true,
            advice: greenLightIlluminated ? 'FULL_THROTTLE_GREEN' : 'HOLD_VSC_TARGET_DELTA',
        };
    }
}
