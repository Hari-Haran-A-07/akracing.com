/**
 * Ajith Kumar Racing - Cold-Tire Out-Lap Defensive Line & Apex Advisor
 */
export class PitExitDefenseAdvisor {
    evaluateVulnerability(coldTireTempC, competitorGapAtExitSec, warmTireLapAdvantageSec = 1.6) {
        const coldDeficitRisk = coldTireTempC < 64.0 && competitorGapAtExitSec <= warmTireLapAdvantageSec;
        return {
            vulnerableTurn1: coldDeficitRisk,
            call: coldDeficitRisk ? 'PROTECT_INSIDE_DEFENSIVE_LINE_SECTOR_1' : 'NORMAL_RACING_LINE_WARM_UP',
        };
    }
}
