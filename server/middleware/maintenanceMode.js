import crypto from 'crypto';

/**
 * Maintenance Mode Interceptor Middleware
 * Allows graceful offline servicing of the platform while allowing paddock engineers bypass via secret header.
 */
const safeEquals = (incoming, expected) => {
  if (typeof incoming !== 'string' || typeof expected !== 'string' || expected.length === 0) {
    return false;
  }
  const a = Buffer.from(incoming, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

export const maintenanceMode = (req, res, next) => {
  const isMaintenanceActive = process.env.MAINTENANCE_MODE === 'true';
  const bypassKey = req.headers?.['x-maintenance-bypass'];
  const configuredBypassKey = process.env.MAINTENANCE_BYPASS_KEY;

  if (isMaintenanceActive && !safeEquals(bypassKey, configuredBypassKey)) {
    res.setHeader('Retry-After', '300');
    return res.status(503).json({
      success: false,
      status: 'MAINTENANCE_IN_PROGRESS',
      message: 'AKR Motorsport Platform undergoing scheduled telemetry maintenance. Please check back shortly.',
      retryAfterSeconds: 300,
    });
  }

  next();
};

export default maintenanceMode;
