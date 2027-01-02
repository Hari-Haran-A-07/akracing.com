/**
 * Quantifies ignition/fuel-cut pit limiter speed ripple amplitude and penalty risk.
 */
export const analyzePitLimiterRipple = ({
  targetLimitKmh = 60,
  sampledSpeedsKmh = [],
  cutFrequencyHz = 12,
} = {}) => {
  const samples = Array.isArray(sampledSpeedsKmh)
    ? sampledSpeedsKmh.filter((v) => typeof v === 'number' && Number.isFinite(v))
    : [];

  if (samples.length === 0) {
    return {
      peakSpeedKmh: 0,
      minSpeedKmh: 0,
      rippleAmplitudeKmh: 0,
      overshootMarginKmh: targetLimitKmh,
      penaltyRisk: false,
      limiterCalibration: 'NO_SAMPLES',
    };
  }

  const peakSpeedKmh = parseFloat(Math.max(...samples).toFixed(2));
  const minSpeedKmh = parseFloat(Math.min(...samples).toFixed(2));
  const rippleAmplitudeKmh = parseFloat((peakSpeedKmh - minSpeedKmh).toFixed(2));
  const overshootMarginKmh = parseFloat((targetLimitKmh - peakSpeedKmh).toFixed(2));
  const penaltyRisk = overshootMarginKmh < 0.2;

  return {
    peakSpeedKmh,
    minSpeedKmh,
    rippleAmplitudeKmh,
    overshootMarginKmh,
    penaltyRisk,
    limiterCalibration: penaltyRisk
      ? 'REDUCE_TARGET_BY_1KMH'
      : rippleAmplitudeKmh > 2.2 || cutFrequencyHz < 8
      ? 'SMOOTH_IGNITION_CUT'
      : 'OPTIMAL',
  };
};

export default { analyzePitLimiterRipple };
