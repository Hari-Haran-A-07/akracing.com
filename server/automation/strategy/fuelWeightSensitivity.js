import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Fuel Load Mass & Lap-Time Sensitivity Calculator
 * Estimates qualifying & stint pace penalty per kilogram of onboard fuel across circuit profiles.
 */
export class FuelWeightSensitivity {
    constructor(fuelDensityKgPerL = 0.745) {
        this.fuelDensityKgPerL = fuelDensityKgPerL;
    }

    calculatePenalty(fuelLiters, circuitStopGoFactor = 1.0, totalStintLaps = 1) {
        const fuelMassKg = Math.max(0, fuelLiters) * this.fuelDensityKgPerL;
        // GT3 baseline sensitivity ~0.032s per kg on standard circuits, scaled by stop-and-go braking zones
        const secPerKg = 0.032 * clamp(circuitStopGoFactor, 0.65, 1.45);
        const singleLapPenaltySec = fuelMassKg * secPerKg;
        const cumulativeStintPenaltySec = singleLapPenaltySec * Math.max(1, totalStintLaps) * 0.55;

        return {
            fuelLiters: parseFloat(fuelLiters.toFixed(2)),
            fuelMassKg: parseFloat(fuelMassKg.toFixed(2)),
            secPerKg: parseFloat(secPerKg.toFixed(4)),
            singleLapPenaltySec: parseFloat(singleLapPenaltySec.toFixed(3)),
            cumulativeStintPenaltySec: parseFloat(cumulativeStintPenaltySec.toFixed(2)),
        };
    }
}
