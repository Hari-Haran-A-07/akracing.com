import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Carbon Multi-Plate Clutch Glazing & Launch Energy Auditor
 */
export class ClutchPackFatigueAuditor {
    constructor(maxRatedEnergyKj = 18000.0) {
        this.maxRatedEnergyKj = maxRatedEnergyKj;
        this.accumulatedEnergyKj = 0;
        this.glazingIncidents = 0;
    }

    logLaunchSlip(slipDurationSec, avgSlipRpm, transmittedTorqueNm) {
        const slipRadPerSec = (avgSlipRpm * 2 * Math.PI) / 60.0;
        const heatEnergyKj = (transmittedTorqueNm * slipRadPerSec * slipDurationSec) / 1000.0;
        this.accumulatedEnergyKj += heatEnergyKj;

        // Instantaneous launch energy above 420 kJ risks carbon plate surface glazing
        const glazedThisLaunch = heatEnergyKj > 420.0;
        if (glazedThisLaunch) {
            this.glazingIncidents++;
        }

        const lifeRemainingPct = clamp(
            ((this.maxRatedEnergyKj - this.accumulatedEnergyKj) / this.maxRatedEnergyKj) * 100,
            0,
            100
        );

        return {
            launchEnergyKj: parseFloat(heatEnergyKj.toFixed(1)),
            accumulatedEnergyKj: parseFloat(this.accumulatedEnergyKj.toFixed(1)),
            glazingIncidents: this.glazingIncidents,
            lifeRemainingPct: parseFloat(lifeRemainingPct.toFixed(1)),
            serviceVerdict: this.glazingIncidents >= 3 || lifeRemainingPct < 15 ? 'REPLACE_CLUTCH_PACK' : 'CLUTCH_NOMINAL',
        };
    }
}
