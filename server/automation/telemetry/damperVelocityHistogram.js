/**
 * Ajith Kumar Racing - Suspension Damper Velocity Histogram Analyzer
 * Categorizes suspension potentiometer velocities into low-speed (handling) and high-speed (curbs/bumps) bins.
 */
export class DamperVelocityHistogram {
    constructor() {
        this.bins = {
            highRebound: 0,   // < -150 mm/s
            lowRebound: 0,    // -150 to 0 mm/s
            lowBump: 0,       // 0 to 150 mm/s
            highBump: 0       // > 150 mm/s
        };
        this.sampleCount = 0;
    }

    addVelocitySample(velocityMmPerSec) {
        this.sampleCount++;
        if (velocityMmPerSec < -150) {
            this.bins.highRebound++;
        } else if (velocityMmPerSec < 0) {
            this.bins.lowRebound++;
        } else if (velocityMmPerSec <= 150) {
            this.bins.lowBump++;
        } else {
            this.bins.highBump++;
        }
    }

    getDistribution() {
        if (this.sampleCount === 0) return { ...this.bins };
        return {
            highReboundPct: parseFloat(((this.bins.highRebound / this.sampleCount) * 100).toFixed(1)),
            lowReboundPct: parseFloat(((this.bins.lowRebound / this.sampleCount) * 100).toFixed(1)),
            lowBumpPct: parseFloat(((this.bins.lowBump / this.sampleCount) * 100).toFixed(1)),
            highBumpPct: parseFloat(((this.bins.highBump / this.sampleCount) * 100).toFixed(1)),
            totalSamples: this.sampleCount,
            chassisBalance: (this.bins.lowBump + this.bins.lowRebound) > (this.sampleCount * 0.70) ? 'BALANCED_RIDE' : 'EXCESSIVE_CURB_STRIKES'
        };
    }
}
