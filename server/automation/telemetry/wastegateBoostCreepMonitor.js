/**
 * Evaluates external wastegate boost creep above ECU target ceiling at high RPM.
 */
export const analyzeWastegateBoostCreep = ({
  targetBoostKpa = 180,
  actualBoostKpa = 180,
  rpm = 7000,
  throttlePct = 100,
  wastegateDutyPct = 65,
} = {}) => {
  const overshootKpa = parseFloat((actualBoostKpa - targetBoostKpa).toFixed(2));
  const fullLoad = throttlePct >= 90 && rpm >= 6200;
  const severeCreep = fullLoad && overshootKpa >= 14;
  const mildCreep = fullLoad && overshootKpa >= 6 && overshootKpa < 14;

  const recommendedSpringPreloadDropMm = severeCreep
    ? 1.5
    : mildCreep
    ? 0.6
    : 0;

  return {
    overshootKpa,
    wastegateDutyPct,
    creepState: severeCreep ? 'CRITICAL_OVERBOOST' : mildCreep ? 'CREEP_WARNING' : 'CONTROLLED',
    overboostCutRisk: severeCreep || (overshootKpa >= 10 && wastegateDutyPct <= 15),
    recommendedSpringPreloadDropMm,
  };
};

export default { analyzeWastegateBoostCreep };
