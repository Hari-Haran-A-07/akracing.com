/**
 * Ajith Kumar Racing - Mandatory Pit Window Traffic Gap Optimizer
 */
export class MandatoryPitWindowOptimizer {
    selectBestWindowLap(windowCandidates = []) {
        // windowCandidates: [{ lap: 18, expectedTrafficDelaySec: 2.8, tireDegLossSec: 0.4 }, ...]
        if (!windowCandidates.length) return null;

        let best = windowCandidates[0];
        let bestTotalCost = best.expectedTrafficDelaySec + best.tireDegLossSec;

        for (const cand of windowCandidates) {
            const cost = cand.expectedTrafficDelaySec + cand.tireDegLossSec;
            if (cost < bestTotalCost) {
                best = cand;
                bestTotalCost = cost;
            }
        }

        return {
            recommendedPitLap: best.lap,
            projectedTotalLossSec: parseFloat(bestTotalCost.toFixed(2)),
        };
    }
}
