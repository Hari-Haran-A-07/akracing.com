/**
 * Ajith Kumar Racing - Barometric Pressure Drop & Convective Storm Detector
 */
export class BarometricStormDetector {
    detectRapidDrop(pressure30MinAgoHpa, currentPressureHpa) {
        const dropHpa = pressure30MinAgoHpa - currentPressureHpa;
        let stormAlert = 'PRESSURE_STEADY';
        if (dropHpa >= 3.0) stormAlert = 'RAPID_STORM_CELL_ARRIVAL_STAGE_WETS';
        else if (dropHpa >= 1.5) stormAlert = 'PRESSURE_FALLING_WATCH_RADAR';

        return {
            dropHpa: parseFloat(dropHpa.toFixed(2)),
            stormAlert,
        };
    }
}
