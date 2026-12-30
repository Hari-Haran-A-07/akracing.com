/**
 * Ajith Kumar Racing - Wet/Night Windshield Wiper & Anti-Fog Defroster Load Scheduler
 */
export class CockpitVisibilityScheduler {
    scheduleVisibilityLoads(rainIntensityMmPerHr, cabinDewSpreadC, alternatorHeadroomAmps) {
        let wiperSpeed = 'OFF';
        if (rainIntensityMmPerHr >= 12.0) wiperSpeed = 'FAST_CONTINUOUS';
        else if (rainIntensityMmPerHr >= 2.5) wiperSpeed = 'MEDIUM_CONTINUOUS';
        else if (rainIntensityMmPerHr > 0.2) wiperSpeed = 'INTERMITTENT';

        const defrosterNeeded = cabinDewSpreadC <= 2.5;
        const defrosterDutyPct = defrosterNeeded
            ? (alternatorHeadroomAmps >= 10.0 ? 100 : 50)
            : 0;

        return {
            wiperSpeed,
            defrosterNeeded,
            defrosterDutyPct,
        };
    }
}
