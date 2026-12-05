/**
 * Natural Language Telemetry Shift Notes Generator
 */
export const generateTelemetrySummary = (lapMetrics) => {
  const { fastestLap = '1:44.2', topSpeedKmh = 286, totalLaps = 25, avgTireWearPct = 34 } = lapMetrics;

  return {
    summary: `Stint completed with ${totalLaps} laps. Fastest lap benchmark: ${fastestLap} at peak speed of ${topSpeedKmh} km/h. Tire degradation held at ${avgTireWearPct}%.`,
    generatedAt: new Date().toISOString(),
  };
};

export default generateTelemetrySummary;
