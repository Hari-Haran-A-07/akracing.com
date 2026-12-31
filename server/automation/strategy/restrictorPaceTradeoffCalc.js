/**
 * Ajith Kumar Racing - Air Restrictor Top-Speed Deficit vs Tow Recovery Calculator
 */
export class RestrictorPaceTradeoffCalc {
    evaluateTowBenefit(soloStraightLossSec, slipstreamGainSec) {
        const netStraightDeltaSec = slipstreamGainSec - soloStraightLossSec;
        return {
            netStraightDeltaSec: parseFloat(netStraightDeltaSec.toFixed(3)),
            tactic: netStraightDeltaSec >= 0 ? 'STAY_IN_DRAFT_OFFSET_BOP_DEFICIT' : 'SAVE_TIRES_CLEAN_CORNERS',
        };
    }
}
