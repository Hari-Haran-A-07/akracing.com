/**
 * Detects dry-sump scavenge return aeration and tank-level drawdown in sustained corners.
 */
export const analyzeOilScavengeAeration = ({
  galleryPressureBar = 4.8,
  scavengeReturnBar = 2.6,
  lateralG = 1.9,
  tankLevelPct = 78,
  oilTempC = 104,
} = {}) => {
  const pressureRatio = scavengeReturnBar > 0 ? galleryPressureBar / scavengeReturnBar : 0;
  const tempPenaltyPct = Math.max(0, (oilTempC - 110) * 0.45);
  const lateralPenaltyPct = Math.max(0, (Math.abs(lateralG) - 1.6) * 4.5);
  const tankDeficitPct = Math.max(0, (70 - tankLevelPct) * 0.6);

  const estimatedAerationPct = parseFloat(
    Math.min(100, tempPenaltyPct + lateralPenaltyPct + tankDeficitPct + (galleryPressureBar < 3.5 ? 6 : 0)).toFixed(2)
  );

  let state = 'NOMINAL';
  if (estimatedAerationPct >= 15 || galleryPressureBar < 2.8) {
    state = 'CAVITATION_ALARM';
  } else if (estimatedAerationPct >= 8 || pressureRatio < 1.3) {
    state = 'DEGAS_STRESS';
  }

  return {
    estimatedAerationPct,
    pressureRatio: parseFloat(pressureRatio.toFixed(2)),
    state,
    shortShiftSuggested: state === 'CAVITATION_ALARM',
  };
};

export default { analyzeOilScavengeAeration };
