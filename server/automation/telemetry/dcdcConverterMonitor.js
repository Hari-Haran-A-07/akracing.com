import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - High-Voltage to 12V DC-DC Converter Thermal & Ripple Monitor
 */
export class DcdcConverterMonitor {
    evaluateConverter(inputPowerW, outputPowerW, housingTempC, rippleMv) {
        const efficiencyPct = inputPowerW > 0 ? clamp((outputPowerW / inputPowerW) * 100.0, 0, 100) : 0;
        const fault = housingTempC > 95.0 || rippleMv > 250.0 || (inputPowerW > 100 && efficiencyPct < 86.0);

        return {
            efficiencyPct: parseFloat(efficiencyPct.toFixed(1)),
            fault,
            status: fault ? 'DCDC_DERATE_BACKUP_AGM_BATTERY_READY' : 'DCDC_CONVERSION_OPTIMAL',
        };
    }
}
