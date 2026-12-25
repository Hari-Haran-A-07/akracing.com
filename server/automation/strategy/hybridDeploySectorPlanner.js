/**
 * Ajith Kumar Racing - Sector-Level Hybrid Energy Deployment Planner
 */
export class HybridDeploySectorPlanner {
    allocateEnergy(availableLapEnergyMj, overtakeModeActive = false) {
        const weights = overtakeModeActive
            ? { s1: 0.45, s2: 0.15, s3: 0.40 } // Boost main & back straights
            : { s1: 0.35, s2: 0.30, s3: 0.35 };

        return {
            s1Mj: parseFloat((availableLapEnergyMj * weights.s1).toFixed(3)),
            s2Mj: parseFloat((availableLapEnergyMj * weights.s2).toFixed(3)),
            s3Mj: parseFloat((availableLapEnergyMj * weights.s3).toFixed(3)),
            mode: overtakeModeActive ? 'OVERTAKE_STRAIGHT_BOOST' : 'BALANCED_LAP_TIME',
        };
    }
}
