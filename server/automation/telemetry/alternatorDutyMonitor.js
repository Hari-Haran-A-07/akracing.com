/**
 * Ajith Kumar Racing - Alternator Field-Excitation Duty Cycle Saturation Monitor
 */
export class AlternatorDutyMonitor {
    evaluateExcitation(fieldDutyPct, busVoltageV) {
        const saturated = fieldDutyPct >= 95.0;
        const voltageDrooping = busVoltageV < 13.4;

        return {
            saturated,
            status: saturated && voltageDrooping
                ? 'ALTERNATOR_AT_100PCT_MAX_CAPACITY_SHED_AUX'
                : (saturated ? 'HIGH_FIELD_DUTY_MONITOR_TEMP' : 'EXCITATION_HEADROOM_OK'),
        };
    }
}
