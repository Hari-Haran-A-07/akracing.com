/**
 * Telemetry Ingestion Frame Validator
 * Ensures incoming 100Hz telemetry packets conform to GT3 sensor boundaries.
 */

export const validateTelemetryFrame = (frame) => {
  const errors = [];

  if (!frame || typeof frame !== 'object') {
    return { valid: false, errors: ['Frame payload must be an object'] };
  }

  // Speed bounds (0 to 360 km/h)
  if (!Number.isFinite(frame.speedKmh) || frame.speedKmh < 0 || frame.speedKmh > 360) {
    errors.push('speedKmh must be a finite number between 0 and 360');
  }

  // Engine RPM (0 to 9500)
  if (!Number.isFinite(frame.rpm) || frame.rpm < 0 || frame.rpm > 9500) {
    errors.push('rpm must be a finite number between 0 and 9500');
  }

  // Gear (-1 for R, 0 for N, 1-6)
  if (!Number.isInteger(frame.gear) || frame.gear < -1 || frame.gear > 6) {
    errors.push('gear must be an integer between -1 and 6');
  }

  // Throttle & Brake (0 to 100%)
  if (!Number.isFinite(frame.throttlePct) || frame.throttlePct < 0 || frame.throttlePct > 100) {
    errors.push('throttlePct must be a finite number between 0 and 100');
  }
  if (!Number.isFinite(frame.brakePct) || frame.brakePct < 0 || frame.brakePct > 100) {
    errors.push('brakePct must be a finite number between 0 and 100');
  }

  // G-Force limits (-5.5 to +5.5)
  if (frame.lateralG !== undefined && (!Number.isFinite(frame.lateralG) || Math.abs(frame.lateralG) > 5.5)) {
    errors.push('lateralG exceeds plausible limits (> 5.5G)');
  }
  if (frame.longitudinalG !== undefined && (!Number.isFinite(frame.longitudinalG) || Math.abs(frame.longitudinalG) > 5.5)) {
    errors.push('longitudinalG exceeds plausible limits (> 5.5G)');
  }

  return {
    valid: errors.length === 0,
    errors,
    sanitizedFrame: errors.length === 0 ? { ...frame, timestamp: frame.timestamp || Date.now() } : null,
  };
};

export default validateTelemetryFrame;
