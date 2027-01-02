/**
 * Computes pass probability score for pit-wall driver coaching into heavy braking zones.
 */
export const scoreOvertakeOpportunity = ({
  speedDeltaKmh = 14,
  slipstreamGapMeters = 18,
  brakingAdvantageM = 9,
  defenderDefenseIndex = 0.4,
  tireLifeDeltaLaps = -5,
  wetTrack = false,
} = {}) => {
  let rawScore = 50;
  rawScore += Math.min(25, speedDeltaKmh * 1.35);
  rawScore += slipstreamGapMeters <= 25 ? (25 - slipstreamGapMeters) * 0.7 : -8;
  rawScore += Math.max(-12, Math.min(18, brakingAdvantageM * 1.5));
  rawScore += Math.max(-10, Math.min(15, -tireLifeDeltaLaps * 1.6));
  rawScore -= defenderDefenseIndex * 22;
  if (wetTrack) rawScore -= 10;

  const confidencePct = Math.round(Math.max(0, Math.min(100, rawScore)));
  const recommendation =
    confidencePct >= 72
      ? 'COMMIT_INSIDE_BRAKING'
      : confidencePct >= 48
      ? 'PRESSURE_FOR_EXIT_RUN'
      : 'CONSERVE_TIRES_WAIT';

  return {
    confidencePct,
    recommendation,
    highRiskMove: wetTrack && defenderDefenseIndex >= 0.7,
  };
};

export default { scoreOvertakeOpportunity };
