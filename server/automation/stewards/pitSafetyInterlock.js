/**
 * Ajith Kumar Racing - Pit Box Hardware Safety Interlock & Green-Light Release Controller
 * Blocks pit release if fuel rig is connected, airjacks are active, or any centerlock gun is unlocked.
 */
export class PitSafetyInterlock {
    verifyReleaseReady(telemetry = {}) {
        const {
            fuelHoseDetached = false,
            airjacksRetracted = false,
            wheelGunsLocked = 0,
            pitLaneTrafficClear = false,
        } = telemetry;

        const missingChecks = [];
        if (!fuelHoseDetached) missingChecks.push('FUEL_RIG_CONNECTED');
        if (!airjacksRetracted) missingChecks.push('AIRJACKS_DEPLOYED');
        if (wheelGunsLocked < 4) missingChecks.push(`WHEEL_LOCKS_${wheelGunsLocked}_OF_4`);
        if (!pitLaneTrafficClear) missingChecks.push('INCOMING_PIT_TRAFFIC');

        const greenLightAuthorized = missingChecks.length === 0;

        return {
            greenLightAuthorized,
            missingChecks,
            lollipopSignal: greenLightAuthorized ? 'GREEN_RELEASE_NOW' : 'RED_HOLD_CAR',
        };
    }
}
