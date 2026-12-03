import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Rear Driveshaft & CV Joint Torque Cycle Fatigue Tracker
 */
export class DriveshaftFatigueTracker {
    constructor(ratedStintKm = 3200.0) {
        this.ratedStintKm = ratedStintKm;
        this.equivalentWearKm = 0;
        this.launchStarts = 0;
    }

    logStintLoad(distanceKm, standingLaunches = 0, severeCurbImpacts = 0) {
        this.launchStarts += standingLaunches;
        const shockPenaltyKm = (standingLaunches * 38.0) + (severeCurbImpacts * 6.5);
        this.equivalentWearKm += distanceKm + shockPenaltyKm;

        const lifeRemainingPct = clamp(((this.ratedStintKm - this.equivalentWearKm) / this.ratedStintKm) * 100, 0, 100);

        return {
            equivalentWearKm: parseFloat(this.equivalentWearKm.toFixed(1)),
            lifeRemainingPct: parseFloat(lifeRemainingPct.toFixed(1)),
            launchStarts: this.launchStarts,
            inspectionRequired: lifeRemainingPct <= 20.0,
            status: lifeRemainingPct <= 10.0 ? 'REPLACE_DRIVESHAFT_NOW' : (lifeRemainingPct <= 20.0 ? 'GREASE_AND_CRACK_TEST' : 'NOMINAL'),
        };
    }
}
