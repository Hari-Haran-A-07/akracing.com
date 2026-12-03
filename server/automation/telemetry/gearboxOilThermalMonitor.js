import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Sequential Transaxle Oil Thermal & Cooler Pump Monitor
 * Evaluates gearbox oil temperature and cooler circuit pressure under sustained shifting load.
 */
export class GearboxOilThermalMonitor {
    constructor(maxSafeTempC = 128.0, minPumpBar = 2.2) {
        this.maxSafeTempC = maxSafeTempC;
        this.minPumpBar = minPumpBar;
    }

    evaluateGearboxCircuit(oilTempC, pumpPressureBar, shiftsPerMinute = 26) {
        const thermalHeadroomC = this.maxSafeTempC - oilTempC;
        const pumpHealthy = pumpPressureBar >= this.minPumpBar;
        const heatLoadIndex = clamp(((oilTempC - 85) / 50) * 0.7 + (shiftsPerMinute / 45) * 0.3, 0, 1.5);

        let alertState = 'NOMINAL';
        let coolerFanOverride = false;

        if (!pumpHealthy || oilTempC >= this.maxSafeTempC + 6.0) {
            alertState = 'CRITICAL_BOX_TRANS_OIL';
            coolerFanOverride = true;
        } else if (thermalHeadroomC <= 4.0) {
            alertState = 'HIGH_TEMP_SHORT_SHIFT_ADVISED';
            coolerFanOverride = true;
        }

        return {
            oilTempC: parseFloat(oilTempC.toFixed(1)),
            pumpPressureBar: parseFloat(pumpPressureBar.toFixed(2)),
            thermalHeadroomC: parseFloat(thermalHeadroomC.toFixed(1)),
            heatLoadIndex: parseFloat(heatLoadIndex.toFixed(2)),
            coolerFanOverride,
            alertState,
        };
    }
}
