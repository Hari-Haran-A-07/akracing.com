/**
 * Ajith Kumar Racing - Front Brake Duct Blanking Tape Percentage Optimizer
 */
export class BrakeDuctBlankingOptimizer {
    recommendBlankingPct(ambientTempC, avgRotorTempC) {
        let blankingPct = 25;
        if (ambientTempC < 15 && avgRotorTempC < 420) blankingPct = 75;
        else if (ambientTempC < 20 && avgRotorTempC < 520) blankingPct = 50;
        else if (avgRotorTempC > 740) blankingPct = 0;

        return {
            recommendedBlankingPct: blankingPct,
            targetWindow: '450C - 720C',
        };
    }
}
