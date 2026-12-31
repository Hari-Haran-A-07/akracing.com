/**
 * Ajith Kumar Racing - Final-Lap Defensive Boost / ERS Energy Reserve Planner
 */
export class DefensiveEnergyReservePlanner {
    computeTargetReserve(gapBehindSec, rivalDrsEnabled = true) {
        const underThreat = gapBehindSec <= 1.2 || (rivalDrsEnabled && gapBehindSec <= 1.8);
        return {
            underThreat,
            minSocReservePct: underThreat ? 28.0 : 12.0,
            mode: underThreat ? 'RESERVE_DEPLOYMENT_FOR_DEFENSE_ZONES' : 'UNLIMITED_PACE_DEPLOY',
        };
    }
}
