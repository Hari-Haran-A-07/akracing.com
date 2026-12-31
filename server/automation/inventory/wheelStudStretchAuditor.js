/**
 * Ajith Kumar Racing - Centerlock Spindle & Wheel-Stud Torque Cycle Fatigue Auditor
 */
export class WheelStudStretchAuditor {
    constructor(maxGunCycles = 120) {
        this.maxGunCycles = maxGunCycles;
        this.cycles = 0;
    }

    recordWheelChange(gunImpacts = 1) {
        this.cycles += gunImpacts;
        return {
            cycles: this.cycles,
            replaceSpindleNut: this.cycles >= this.maxGunCycles,
        };
    }
}
