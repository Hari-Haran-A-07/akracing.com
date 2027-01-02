/**
 * Motorsport Statistical and Mathematical Utilities
 */

const finiteSamples = (values) =>
  Array.isArray(values) ? values.filter((n) => typeof n === 'number' && Number.isFinite(n)) : [];

// Calculates mean (average) of finite numeric samples
export const calculateMean = (numbers = []) => {
  const valid = finiteSamples(numbers);
  if (valid.length === 0) return 0;
  return valid.reduce((sum, n) => sum + n, 0) / valid.length;
};

// Calculates sample standard deviation (driver lap consistency metric)
export const calculateStdDev = (lapTimesMs = []) => {
  const valid = finiteSamples(lapTimesMs);
  if (valid.length <= 1) return 0;
  const mean = calculateMean(valid);
  const variance = valid.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (valid.length - 1);
  return parseFloat(Math.sqrt(variance).toFixed(3));
};

// Computes exponential rolling average for smooth telemetry graphs
export const computeRollingAverage = (previousAvg, currentVal, smoothingFactor = 0.2) => {
  const current = Number.isFinite(currentVal) ? currentVal : 0;
  const alpha = Number.isFinite(smoothingFactor) ? Math.min(1, Math.max(0, smoothingFactor)) : 0.2;
  if (!Number.isFinite(previousAvg)) return parseFloat(current.toFixed(2));
  return parseFloat((alpha * current + (1 - alpha) * previousAvg).toFixed(2));
};

// Clamp value cleanly within [min, max]
export const clamp = (val, min, max) => {
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  if (!Number.isFinite(val)) return low;
  return Math.min(Math.max(val, low), high);
};

export default { calculateMean, calculateStdDev, computeRollingAverage, clamp };
