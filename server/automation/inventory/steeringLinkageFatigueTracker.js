import { clamp } from '../../utils/mathHelpers.js';

/**
 * Ajith Kumar Racing - Front Steering Tie-Rod & Spherical Joint Impact Fatigue Tracker
 */
export class SteeringLinkageFatigueTracker {
    constructor(maxImpulseBudget = 120.0) {
        this.maxImpulseBudget = maxImpulseBudget;
        this.accumulatedShock = 0;
        this.heavyContacts = 0;
    }

    logImpactEvents(curbLateralPeakG, contactImpulseG = 0) {
        if (contactImpulseG >= 4.0) {
            this.heavyContacts++;
        }
        const addedShock = Math.max(0, curbLateralPeakG - 2.2) * 1.4 + (contactImpulseG * 3.5);
        this.accumulatedShock += addedShock;

        const lifeRemainingPct = clamp(
            ((this.maxImpulseBudget - this.accumulatedShock) / this.maxImpulseBudget) * 100,
            0,
            100
        );

        return {
            heavyContacts: this.heavyContacts,
            lifeRemainingPct: parseFloat(lifeRemainingPct.toFixed(1)),
            alignmentCheckRequired: this.heavyContacts > 0 || lifeRemainingPct < 30,
            verdict: lifeRemainingPct < 15 ? 'REPLACE_TIE_RODS_AND_JOINTS' : 'LINKAGE_SERVICEABLE',
        };
    }
}
