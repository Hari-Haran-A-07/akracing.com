/**
 * Ajith Kumar Racing - 4-Corner Weight Distribution & Cross-Weight Diagonal Analyzer
 */
export class CornerWeightAnalyzer {
    analyzeScales({ flKg, frKg, rlKg, rrKg }) {
        const totalKg = flKg + frKg + rlKg + rrKg;
        if (totalKg <= 0) {
            return { totalKg: 0, crossWeightPct: 0, frontWeightPct: 0, symmetric: false };
        }

        const crossWeightPct = ((frKg + rlKg) / totalKg) * 100.0;
        const frontWeightPct = ((flKg + frKg) / totalKg) * 100.0;
        const leftWeightPct = ((flKg + rlKg) / totalKg) * 100.0;
        const crossError = Math.abs(crossWeightPct - 50.0);

        return {
            totalKg: parseFloat(totalKg.toFixed(1)),
            crossWeightPct: parseFloat(crossWeightPct.toFixed(2)),
            frontWeightPct: parseFloat(frontWeightPct.toFixed(2)),
            leftWeightPct: parseFloat(leftWeightPct.toFixed(2)),
            symmetric: crossError <= 0.45,
            setupCall: crossError > 0.45
                ? 'ADJUST_PUSHROD_PERCHES_FOR_50_PERCENT_CROSS'
                : 'CORNER_WEIGHTS_BALANCED',
        };
    }
}
