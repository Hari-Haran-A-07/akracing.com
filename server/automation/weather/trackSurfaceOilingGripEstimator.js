/**
 * Estimates asphalt grip recovery over laps after coolant/oil spill cement treatment.
 */
export const estimateOilingGripDecay = ({
  spillSeverity = 0.6,
  absorbentApplied = true,
  lapsSinceCleanup = 2,
  carsPassedSinceCleanup = 18,
  baseDryGripCoeff = 1.38,
} = {}) => {
  const severity = Math.min(1, Math.max(0, spillSeverity));
  const dustPenalty = absorbentApplied ? 0.12 : 0.0;
  const sweepProgress = Math.min(1, (lapsSinceCleanup * 0.16) + (carsPassedSinceCleanup * 0.014));
  const residualLoss = Math.max(0, (severity * 0.34 + dustPenalty) * (1 - sweepProgress));
  const effectiveGripCoeff = parseFloat(Math.max(0.55, baseDryGripCoeff - residualLoss).toFixed(3));

  return {
    effectiveGripCoeff,
    gripLossPct: parseFloat(((residualLoss / baseDryGripCoeff) * 100).toFixed(1)),
    offlineDustHazard: absorbentApplied && sweepProgress < 0.65,
    status: effectiveGripCoeff >= baseDryGripCoeff * 0.92 ? 'RACE_LINE_CLEAR' : 'CAUTION_LOW_GRIP',
  };
};

export default { estimateOilingGripDecay };
