/**
 * Ajith Kumar Racing - Rear Differential Cooler Thermostatic Bypass Monitor
 */
export class DiffCoolerBypassMonitor {
    auditBypassState(diffOilTempC, coolerOutTempC, bypassOpeningTempC = 85.0) {
        const shouldBypassBeOpen = diffOilTempC >= bypassOpeningTempC;
        const coolingDelta = diffOilTempC - coolerOutTempC;
        const valveStuckClosed = shouldBypassBeOpen && coolingDelta < 2.0 && diffOilTempC > 105.0;

        return {
            coolingDeltaC: parseFloat(coolingDelta.toFixed(1)),
            valveStuckClosed,
            alert: valveStuckClosed ? 'DIFF_THERMOSTAT_STUCK_CLOSED_OVERHEAT_RISK' : 'DIFF_COOLING_FLOW_OK',
        };
    }
}
