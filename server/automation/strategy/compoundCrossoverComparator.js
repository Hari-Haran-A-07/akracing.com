/**
 * Ajith Kumar Racing - Multi-Compound Total Stint Time & Degradation Comparator
 */
export class CompoundCrossoverComparator {
    compareStints(stintLaps, compounds = []) {
        // compounds: [{ name: 'SOFT', baseLapSec: 103.5, warmupLossSec: 0.4, degSlopeSec: 0.16, cliffLap: 14 }, ...]
        if (!compounds.length || stintLaps <= 0) return null;

        const evaluated = compounds.map((c) => {
            let totalSec = c.warmupLossSec || 0;
            for (let lap = 1; lap <= stintLaps; lap++) {
                const cliffPenalty = lap > c.cliffLap ? (lap - c.cliffLap) * 0.45 : 0;
                totalSec += c.baseLapSec + ((lap - 1) * c.degSlopeSec) + cliffPenalty;
            }
            return { name: c.name, totalStintSec: parseFloat(totalSec.toFixed(2)) };
        }).sort((a, b) => a.totalStintSec - b.totalStintSec);

        return {
            recommendedCompound: evaluated[0].name,
            bestTotalSec: evaluated[0].totalStintSec,
            ranking: evaluated,
        };
    }
}
