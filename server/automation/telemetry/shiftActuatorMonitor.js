/**
 * Ajith Kumar Racing - Pneumatic Gearshift Actuator Pressure & Engagement Latency Monitor
 * Monitors shift cylinder air bottle pressure and detects slow shifts or neutral drop-outs.
 */
export class ShiftActuatorMonitor {
    constructor(minBottleBar = 5.8, maxShiftLatencyMs = 65) {
        this.minBottleBar = minBottleBar;
        this.maxShiftLatencyMs = maxShiftLatencyMs;
    }

    evaluateShiftEvent(bottlePressureBar, shiftLatencyMs, droppedToNeutral = false) {
        const lowAirPressure = bottlePressureBar < this.minBottleBar;
        const sluggishShift = shiftLatencyMs > this.maxShiftLatencyMs;

        let actuatorState = 'SHIFT_CRISP_NOMINAL';
        if (droppedToNeutral || lowAirPressure) {
            actuatorState = 'CRITICAL_PNEUMATIC_SHIFT_FAULT';
        } else if (sluggishShift) {
            actuatorState = 'ACTUATOR_LATENCY_HIGH_INSPECT_COMPRESSOR';
        }

        return {
            bottlePressureBar: parseFloat(bottlePressureBar.toFixed(2)),
            shiftLatencyMs,
            droppedToNeutral,
            actuatorState,
        };
    }
}
