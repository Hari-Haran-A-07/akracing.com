/**
 * Telemetry Color Interpolation & Delta Utilities
 */

// Returns color hex for tire temperature (Optimal ~90C)
export const getTireTempColor = (tempC) => {
  if (!Number.isFinite(tempC)) return '#94a3b8'; // Unknown / Sensor offline
  if (tempC < 70) return '#3b82f6'; // Cold (Blue)
  if (tempC <= 100) return '#10b981'; // Optimal (Green)
  if (tempC <= 115) return '#f59e0b'; // Overheating (Amber)
  return '#ef4444'; // Blistering (Red)
};

// Returns color hex for sector delta times
export const getSectorDeltaColor = (deltaSec, isPurple = false) => {
  if (isPurple) return '#a855f7'; // Purple (Session fastest)
  if (!Number.isFinite(deltaSec)) return '#94a3b8'; // Missing sector delta
  if (deltaSec < 0) return '#10b981'; // Green (Personal best)
  return '#eab308'; // Yellow (Slower than PB)
};

// Returns color hex for remaining tire tread life (0-100%)
export const getTireWearColor = (remainingPct) => {
  if (!Number.isFinite(remainingPct)) return '#94a3b8';
  if (remainingPct >= 65) return '#10b981';
  if (remainingPct >= 35) return '#f59e0b';
  return '#ef4444';
};

export default { getTireTempColor, getSectorDeltaColor, getTireWearColor };
