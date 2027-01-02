/**
 * Verifies VSC mini-sector delta limits and ensures positive net delta at VSC ending.
 */
export const auditVscMiniSectorCompliance = ({
  miniSectorDeltasSec = [],
  maxNegativeExcursionSec = -0.3,
  endDeltaSec = 0.2,
} = {}) => {
  const sectors = Array.isArray(miniSectorDeltasSec)
    ? miniSectorDeltasSec.filter((v) => typeof v === 'number' && Number.isFinite(v))
    : [];

  const worstSectorDelta = sectors.length ? Math.min(...sectors) : 0;
  const negativeSectorBreach = worstSectorDelta < maxNegativeExcursionSec;
  const endDeltaBreach = endDeltaSec < 0;
  const violation = negativeSectorBreach || endDeltaBreach;

  return {
    sectorsChecked: sectors.length,
    worstSectorDelta: parseFloat(worstSectorDelta.toFixed(3)),
    endDeltaSec: parseFloat(endDeltaSec.toFixed(3)),
    violation,
    penaltyRisk: endDeltaBreach ? 'FIVE_SEC_TIME_PENALTY' : negativeSectorBreach ? 'STEWARD_WARNING' : 'CLEAR',
  };
};

export default { auditVscMiniSectorCompliance };
