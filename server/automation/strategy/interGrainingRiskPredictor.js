/**
 * Ajith Kumar Racing - Drying-Line Intermediate Tire Tread Graining Predictor
 */
export class InterGrainingRiskPredictor {
    predictTreadTear(interSurfaceTempC, trackDryPct) {
        const highTearRisk = trackDryPct >= 60.0 && interSurfaceTempC >= 86.0;
        return {
            highTearRisk,
            advice: highTearRisk ? 'COOL_INTERS_OFF_DRY_LINE_IN_DAMP_PATCHES' : 'INTER_TREAD_BLOCKS_STABLE',
        };
    }
}
