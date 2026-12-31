/**
 * Ajith Kumar Racing - Circuit Crown Camber & Puddle Drainage Velocity Model
 */
export class PuddleDrainageVelocityModel {
    estimateDrainageMinutes(puddleDepthMm, bankingSlopePct = 2.5) {
        const drainRateMmPerMin = Math.max(0.15, bankingSlopePct * 0.14);
        return {
            drainRateMmPerMin: parseFloat(drainRateMmPerMin.toFixed(2)),
            estimatedClearMinutes: Math.ceil(Math.max(0, puddleDepthMm) / drainRateMmPerMin),
        };
    }
}
