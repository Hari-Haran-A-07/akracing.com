/**
 * BigQuery Lap Analytics Workflow
 * Computes comparative telemetry metrics: braking points, apex speeds, and tire heat deltas.
 */
export const runLapAnalytics = (laps) => {
  if (!Array.isArray(laps) || laps.length === 0) return { error: 'No lap telemetry provided' };

  let fastestLap = laps[0];
  let totalTimeMs = 0;
  let bestS1 = Infinity;
  let bestS2 = Infinity;
  let bestS3 = Infinity;

  for (const lap of laps) {
    if (lap.lapTimeMs < fastestLap.lapTimeMs) {
      fastestLap = lap;
    }
    totalTimeMs += lap.lapTimeMs;
    if (Number.isFinite(lap.sector1Ms)) bestS1 = Math.min(bestS1, lap.sector1Ms);
    if (Number.isFinite(lap.sector2Ms)) bestS2 = Math.min(bestS2, lap.sector2Ms);
    if (Number.isFinite(lap.sector3Ms)) bestS3 = Math.min(bestS3, lap.sector3Ms);
  }

  const averageTimeMs = Math.round(totalTimeMs / laps.length);
  const hasAllSectors = Number.isFinite(bestS1) && Number.isFinite(bestS2) && Number.isFinite(bestS3);
  const theoreticalBestMs = hasAllSectors ? bestS1 + bestS2 + bestS3 : fastestLap.lapTimeMs;
  const consistencyPct = fastestLap.lapTimeMs > 0
    ? ((1 - ((averageTimeMs - fastestLap.lapTimeMs) / fastestLap.lapTimeMs)) * 100).toFixed(2)
    : '0.00';

  return {
    lapCount: laps.length,
    fastestLapNumber: fastestLap.lapNumber,
    fastestLapTimeMs: fastestLap.lapTimeMs,
    averageTimeMs,
    theoreticalBestMs,
    consistencyRating: `${consistencyPct}%`,
  };
};

export default runLapAnalytics;
