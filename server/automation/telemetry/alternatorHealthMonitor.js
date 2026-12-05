/**
 * Ajith Kumar Racing - Alternator Stator Thermal & Rectifier Diode Ripple Monitor
 */
export class AlternatorHealthMonitor {
    constructor(maxStatorTempC = 148.0, maxRippleMv = 320.0) {
        this.maxStatorTempC = maxStatorTempC;
        this.maxRippleMv = maxRippleMv;
    }

    evaluateAlternator(statorTempC, acRippleMv, outputVoltageV) {
        const statorOverheat = statorTempC >= this.maxStatorTempC;
        const diodeFault = acRippleMv >= this.maxRippleMv;
        const regulatorDrop = outputVoltageV < 13.1;

        let healthState = 'ALTERNATOR_HEALTHY';
        if (diodeFault || (statorOverheat && regulatorDrop)) {
            healthState = 'RECTIFIER_OR_STATOR_FAILURE_IMMINENT';
        } else if (statorOverheat || regulatorDrop) {
            healthState = 'REDUCE_AUXILIARY_ELECTRICAL_LOAD';
        }

        return {
            statorTempC: parseFloat(statorTempC.toFixed(1)),
            acRippleMv: parseFloat(acRippleMv.toFixed(1)),
            outputVoltageV: parseFloat(outputVoltageV.toFixed(2)),
            diodeFaultDetected: diodeFault,
            healthState,
        };
    }
}
