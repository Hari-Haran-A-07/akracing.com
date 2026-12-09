/**
 * Ajith Kumar Racing - Night Stint Auxiliary Lighting & Driver Cool-Suit Scheduler
 */
export class EnduranceThermalPowerScheduler {
    scheduleAuxiliaries(cockpitTempC, ambientLux, batteryMarginAmps) {
        const highBeamNightNeeded = ambientLux < 50;
        const driverHeatStress = cockpitTempC >= 42.0;

        let coolSuitDutyPct = driverHeatStress ? 100 : (cockpitTempC >= 35.0 ? 60 : 0);
        if (batteryMarginAmps < 6.0 && highBeamNightNeeded) {
            // Prioritize night headlights over full cool-suit compressor load when alternator headroom is tight
            coolSuitDutyPct = Math.min(coolSuitDutyPct, 40);
        }

        return {
            highBeamNightNeeded,
            coolSuitDutyPct,
            mode: batteryMarginAmps < 6.0 && highBeamNightNeeded
                ? 'NIGHT_HEADLIGHT_PRIORITY_DUTY_CYCLE'
                : 'FULL_ENDURANCE_COMFORT_ACTIVE',
        };
    }
}
