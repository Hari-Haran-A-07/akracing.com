import crypto from 'crypto';

/**
 * Rate Limiting Exemption Middleware for On-Board Telemetry Transponders
 */
const safeMatch = (incoming, expected) => {
  if (typeof incoming !== 'string' || typeof expected !== 'string' || expected.length === 0) {
    return false;
  }
  const a = Buffer.from(incoming, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

export const rateLimitExempt = (req, res, next) => {
  const deviceId = req.headers?.['x-transponder-device'];
  const deviceSecret = req.headers?.['x-transponder-secret'];
  const expectedSecret = process.env.TRANSPONDER_DEVICE_SECRET || 'akr-m150-secret-2026';

  if (deviceId === 'akr-onboard-m150' && safeMatch(deviceSecret, expectedSecret)) {
    req.isRateLimitExempt = true;
  }
  next();
};

export default rateLimitExempt;
