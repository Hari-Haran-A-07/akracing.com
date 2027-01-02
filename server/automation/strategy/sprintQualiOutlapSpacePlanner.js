/**
 * Calculates release window and clean spacing for sprint qualifying sessions.
 */
export const planSprintOutlapSpacing = ({
  sessionTimeRemainingSec = 310,
  outlapTimeSec = 112,
  pitlaneTimeSec = 19,
  trackCarCount = 24,
  circuitLengthKm = 5.4,
  targetGapMeters = 180,
} = {}) => {
  const minRequiredSec = outlapTimeSec + pitlaneTimeSec + 4;
  const lineBufferSec = parseFloat((sessionTimeRemainingSec - minRequiredSec).toFixed(1));
  const avgSpacingMeters = trackCarCount > 0 ? Math.round((circuitLengthKm * 1000) / trackCarCount) : 9999;

  return {
    lineBufferSec,
    feasibleBeforeFlag: lineBufferSec >= 0,
    avgSpacingMeters,
    cleanAirSufficient: avgSpacingMeters >= targetGapMeters,
    releaseCall:
      lineBufferSec < 0
        ? 'TOO_LATE_ABORT_RUN'
        : avgSpacingMeters >= targetGapMeters
        ? 'RELEASE_IMMEDIATELY'
        : 'RELEASE_AFTER_CLUSTER_GAP',
  };
};

export default { planSprintOutlapSpacing };
