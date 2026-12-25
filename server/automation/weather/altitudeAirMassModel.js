/**
 * Ajith Kumar Racing - Naturally Aspirated Engine Altitude Air-Mass Power Correction Model
 */
export class AltitudeAirMassModel {
    calculatePowerRetention(barometricHpa, intakeTempC, basePowerHp = 510) {
        const pressureFactor = barometricHpa / 1013.25;
        const tempFactor = Math.sqrt(293.15 / Math.max(230, intakeTempC + 273.15));
        const correctionMultiplier = pressureFactor * tempFactor;

        return {
            correctionMultiplier: parseFloat(correctionMultiplier.toFixed(3)),
            effectiveHorsepower: parseFloat((basePowerHp * correctionMultiplier).toFixed(1)),
        };
    }
}
