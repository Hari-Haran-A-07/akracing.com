import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Brake Fluid Boil-Point & Pedal Travel Vapor-Lock Monitor
 * Monitors caliper soak temperatures vs DOT4 wet/dry boiling threshold and pedal stroke creep.
 */
export class BrakeFluidBoilMonitor {
    constructor(dryBoilTempC = 310.0, wetBoilTempC = 270.0) {
        this.dryBoilTempC = dryBoilTempC;
        this.wetBoilTempC = wetBoilTempC;
    }

    evaluateFluidMargin(caliperTempC, moistureAgeFactor = 0.25, pedalTravelCreepMm = 0) {
        const clampedMoisture = clamp(moistureAgeFactor, 0, 1);
        const effectiveBoilPointC = this.dryBoilTempC - (this.dryBoilTempC - this.wetBoilTempC) * clampedMoisture;
        const boilMarginC = effectiveBoilPointC - caliperTempC;

        let fadeStatus = 'FLUID_FIRM';
        if (boilMarginC <= 8.0 || pedalTravelCreepMm >= 14.0) {
            fadeStatus = 'CRITICAL_VAPOR_LOCK_BLEED_BRAKES';
        } else if (boilMarginC <= 22.0 || pedalTravelCreepMm >= 7.0) {
            fadeStatus = 'CALIPER_SOAK_HIGH_OPEN_BRAKE_DUCTS';
        }

        return {
            effectiveBoilPointC: parseFloat(effectiveBoilPointC.toFixed(1)),
            boilMarginC: parseFloat(boilMarginC.toFixed(1)),
            pedalTravelCreepMm: parseFloat(pedalTravelCreepMm.toFixed(1)),
            fadeStatus,
        };
    }
}
