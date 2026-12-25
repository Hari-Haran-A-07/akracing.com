/**
 * Ajith Kumar Racing - 12V Electrical Bus Voltage Spike & Surge Arrestor Monitor
 */
export class VoltageTransientMonitor {
    constructor(minSafeV = 11.8, maxSafeV = 15.2) {
        this.minSafeV = minSafeV;
        this.maxSafeV = maxSafeV;
        this.spikeCount = 0;
    }

    sampleBusVoltage(peakVoltageV, troughVoltageV) {
        const overVoltage = peakVoltageV > this.maxSafeV;
        const brownoutDip = troughVoltageV < this.minSafeV;
        if (overVoltage || brownoutDip) this.spikeCount++;

        let state = 'BUS_STABLE';
        if (overVoltage) state = 'OVERVOLTAGE_REGULATOR_FAULT_PROTECT_ECU';
        else if (brownoutDip) state = 'BROWNOUT_IGNITION_MISS_RISK';

        return {
            spikeCount: this.spikeCount,
            overVoltage,
            brownoutDip,
            state,
        };
    }
}
