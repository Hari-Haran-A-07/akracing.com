/**
 * Computes clean-air merge margin when taking a joker loop or offset pit delta.
 */
export const evaluateJokerLapMerge = ({
  gapAheadSec = 4.2,
  jokerDeltaSec = 3.1,
  rivalStintAgeLaps = 14,
  minCleanGapSec = 1.1,
  overtakingDifficulty = 0.65,
} = {}) => {
  const predictedExitGapSec = parseFloat((gapAheadSec - jokerDeltaSec + (rivalStintAgeLaps * 0.04)).toFixed(2));
  const cleanRejoin = predictedExitGapSec >= minCleanGapSec;
  const trappedProbability = parseFloat(
    Math.min(1, Math.max(0, (minCleanGapSec - predictedExitGapSec) * 0.45 * overtakingDifficulty)).toFixed(2)
  );

  return {
    predictedExitGapSec,
    cleanRejoin,
    trappedProbability,
    call: cleanRejoin ? 'EXECUTE_JOKER_NOW' : 'HOLD_TRACK_POSITION',
  };
};

export default { evaluateJokerLapMerge };
