/**
 * Ajith Kumar Racing - High-Pressure Fuel Rail Pulsation & Bank Lambda Trim Monitor
 */
export class FuelRailPulseMonitor {
    constructor(maxRailRippleBar = 6.5, maxBankTrimSpreadPct = 4.5) {
        this.maxRailRippleBar = maxRailRippleBar;
        this.maxBankTrimSpreadPct = maxBankTrimSpreadPct;
    }

    evaluateInjectionHealth(railRippleBar, bank1TrimPct, bank2TrimPct) {
        const bankSpreadPct = Math.abs(bank1TrimPct - bank2TrimPct);
        const damperFault = railRippleBar > this.maxRailRippleBar;
        const injectorImbalance = bankSpreadPct > this.maxBankTrimSpreadPct;

        let state = 'FUEL_INJECTION_BALANCED';
        if (damperFault && injectorImbalance) state = 'CRITICAL_RAIL_DAMPER_AND_INJECTOR_DRIFT';
        else if (damperFault) state = 'HIGH_PRESSURE_RAIL_PULSATION_FAULT';
        else if (injectorImbalance) state = 'BANK_TO_BANK_LAMBDA_IMBALANCE';

        return {
            bankSpreadPct: parseFloat(bankSpreadPct.toFixed(2)),
            damperFault,
            injectorImbalance,
            state,
        };
    }
}
