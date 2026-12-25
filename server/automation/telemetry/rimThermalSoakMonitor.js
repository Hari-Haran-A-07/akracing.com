/**
 * Ajith Kumar Racing - Wheel Rim Heat Transfer & Tire Bead Thermal Soak Monitor
 */
export class RimThermalSoakMonitor {
    constructor(maxSafeRimTempC = 145.0) {
        this.maxSafeRimTempC = maxSafeRimTempC;
    }

    evaluateCornerSoak(corner, brakeDiscTempC, rimTempC, innerAirTempC) {
        const thermalGradient = rimTempC - innerAirTempC;
        const beadOverheat = rimTempC >= this.maxSafeRimTempC;
        const brakeRadiationHigh = brakeDiscTempC >= 820.0 && thermalGradient > 38.0;

        let soakStatus = 'RIM_THERMAL_NOMINAL';
        if (beadOverheat) {
            soakStatus = `CRITICAL_BEAD_SOAK_${corner.toUpperCase()}_PRESSURE_SPIKE_RISK`;
        } else if (brakeRadiationHigh) {
            soakStatus = `HIGH_CALIPER_RADIATION_${corner.toUpperCase()}_OPEN_DUCT`;
        }

        return {
            corner,
            thermalGradientC: parseFloat(thermalGradient.toFixed(1)),
            beadOverheat,
            soakStatus,
        };
    }
}
