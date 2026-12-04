/**
 * Ajith Kumar Racing - Inner / Middle / Outer (IMO) Tire Camber Thermal Gradient Analyzer
 * Diagnoses camber over-aggressiveness, under-inflation, or shoulder overheating from infrared tread strips.
 */
export class CamberGradientAnalyzer {
    analyzeTreadStrip(innerTempC, middleTempC, outerTempC) {
        const innerOuterSpreadC = innerTempC - outerTempC;
        const edgeAvgC = (innerTempC + outerTempC) / 2.0;
        const crownDeltaC = middleTempC - edgeAvgC;

        let setupDiagnosis = 'OPTIMAL_FLAT_CONTACT_PATCH';
        let alignmentRecommendation = 'HOLD_CAMBER_AND_PRESSURE';

        if (innerOuterSpreadC > 14.0) {
            setupDiagnosis = 'EXCESSIVE_NEGATIVE_CAMBER';
            alignmentRecommendation = 'REDUCE_NEGATIVE_CAMBER_+0.3_DEG';
        } else if (innerOuterSpreadC < -8.0) {
            setupDiagnosis = 'INSUFFICIENT_NEGATIVE_CAMBER_OUTER_SCRUB';
            alignmentRecommendation = 'ADD_NEGATIVE_CAMBER_-0.3_DEG';
        } else if (crownDeltaC > 7.5) {
            setupDiagnosis = 'CENTER_CROWN_OVERINFLATED';
            alignmentRecommendation = 'BLEED_COLD_PRESSURE_-0.6_PSI';
        } else if (crownDeltaC < -7.5) {
            setupDiagnosis = 'SHOULDER_HEATING_UNDERINFLATED';
            alignmentRecommendation = 'INCREASE_COLD_PRESSURE_+0.6_PSI';
        }

        return {
            innerOuterSpreadC: parseFloat(innerOuterSpreadC.toFixed(1)),
            crownDeltaC: parseFloat(crownDeltaC.toFixed(1)),
            setupDiagnosis,
            alignmentRecommendation,
        };
    }
}
