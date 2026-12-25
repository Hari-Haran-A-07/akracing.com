/**
 * Ajith Kumar Racing - LiFePO4 Starter Battery Internal Impedance & Pit-Crank Monitor
 */
export class BatteryImpedanceMonitor {
    constructor(maxHealthyImpedanceMohm = 18.0) {
        this.maxHealthyImpedanceMohm = maxHealthyImpedanceMohm;
    }

    auditCrankDrop(restVoltageV, crankMinimumVoltageV, internalImpedanceMohm) {
        const voltageSag = restVoltageV - crankMinimumVoltageV;
        const weakCrank = crankMinimumVoltageV < 10.2 || internalImpedanceMohm > this.maxHealthyImpedanceMohm;

        return {
            voltageSagV: parseFloat(voltageSag.toFixed(2)),
            weakCrank,
            pitBoxDirective: weakCrank ? 'ATTACH_JUMP_PACK_AT_NEXT_PIT_STOP' : 'STARTER_BATTERY_HEALTHY',
        };
    }
}
