/**
 * Ajith Kumar Racing - Engine ECU Fuel Mixture & Map Auto-Selector
 * Optimizes between engine performance (MAP 1), standard race pace (MAP 2), and fuel saving (MAP 3).
 */
export class FuelMixtureSelector {
    selectMap(remainingFuelLiters, lapsRemaining, fuelTargetPerLapLiters, currentDeltaToP1Sec) {
        const availableFuelPerLap = remainingFuelLiters / Math.max(1, lapsRemaining);
        const fuelDeficit = fuelTargetPerLapLiters - availableFuelPerLap;

        let selectedMap = 'MAP_2_STANDARD';
        let lambdaTarget = 0.88;
        let revLimitRpm = 8800;

        if (fuelDeficit > 0.4) {
            selectedMap = 'MAP_3_EXTREME_SAVE';
            lambdaTarget = 0.96;
            revLimitRpm = 8200;
        } else if (fuelDeficit < -0.2 && Math.abs(currentDeltaToP1Sec) < 2.0) {
            selectedMap = 'MAP_1_ATTACK_OVERTAKE';
            lambdaTarget = 0.82;
            revLimitRpm = 9100;
        }

        return {
            selectedMap,
            lambdaTarget,
            revLimitRpm,
            availableFuelPerLap: parseFloat(availableFuelPerLap.toFixed(2)),
            fuelDeficit: parseFloat(fuelDeficit.toFixed(2)),
            pitWallInstruction: `SWITCH_TO_${selectedMap}`
        };
    }
}
