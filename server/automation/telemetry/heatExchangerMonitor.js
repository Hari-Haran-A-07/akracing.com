/**
 * Ajith Kumar Racing - Oil-to-Water Heat Exchanger & Grille Debris Fouling Monitor
 */
export class HeatExchangerMonitor {
    evaluateExchanger(oilTempC, coolantTempC, ambientTempC, speedKmh) {
        const oilCoolantDeltaC = oilTempC - coolantTempC;
        const coolingDeltaAboveAmbient = coolantTempC - ambientTempC;

        // Under high-speed airflow (> 200 km/h), excessive oil-coolant spread or elevated delta indicates duct fouling
        const airflowBlocked = speedKmh >= 200 && coolingDeltaAboveAmbient > 78.0;
        const exchangerSaturated = oilCoolantDeltaC > 24.0 && oilTempC > 122.0;

        let pitInstruction = 'COOLING_DUCTS_CLEAR';
        if (airflowBlocked && exchangerSaturated) {
            pitInstruction = 'CLEAR_RADIATOR_GRILLE_DEBRIS_NEXT_STOP';
        } else if (exchangerSaturated) {
            pitInstruction = 'LIFT_ON_STRAIGHTS_PROTECT_OIL_FILM';
        }

        return {
            oilCoolantDeltaC: parseFloat(oilCoolantDeltaC.toFixed(1)),
            coolingDeltaAboveAmbient: parseFloat(coolingDeltaAboveAmbient.toFixed(1)),
            airflowBlocked,
            exchangerSaturated,
            pitInstruction,
        };
    }
}
