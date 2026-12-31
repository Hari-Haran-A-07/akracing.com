/**
 * Formatting Utilities for AKR Motorsport Platform
 */

// Formats milliseconds into racing lap time format 'm:ss.SSS'
export const formatLapTime = (timeMs) => {
  if (!Number.isFinite(timeMs) || timeMs <= 0) return '--:--.---';
  const totalMs = Math.round(timeMs);
  const minutes = Math.floor(totalMs / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const millis = totalMs % 1000;
  return `${minutes}:${String(seconds).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
};

// Formats speed in km/h or mph
export const formatSpeed = (speedKmh, unit = 'km/h') => {
  if (!Number.isFinite(speedKmh)) return `0 ${unit}`;
  if (unit === 'mph') {
    return `${Math.round(speedKmh * 0.621371)} mph`;
  }
  return `${Math.round(speedKmh)} km/h`;
};

// Formats currency with motorsport precision
export const formatCurrency = (amount, currency = 'EUR', locale = 'en-US') => {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(safeAmount);
};

// Formats delta times with + / - prefixes
export const formatDelta = (deltaSec) => {
  if (!Number.isFinite(deltaSec)) return '0.000s';
  const sign = deltaSec > 0 ? '+' : '';
  return `${sign}${deltaSec.toFixed(3)}s`;
};

// Compact number formatting (e.g., 14.5k)
export const formatCompactNumber = (number) => {
  const safeNum = Number.isFinite(number) ? number : 0;
  return new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(safeNum);
};
