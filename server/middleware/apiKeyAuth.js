import crypto from 'crypto';

/**
 * API Key Authentication Middleware
 * Secures high-throughput telemetry ingestion endpoints from on-board hardware transponders.
 */
export const requireApiKey = (req, res, next) => {
  const rawKey = req.headers?.['x-api-key'] ?? req.query?.apiKey;
  if (typeof rawKey !== 'string' || rawKey.trim().length === 0) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Missing required X-API-Key header',
    });
  }

  const trimmedKey = rawKey.trim();
  const configuredKeys = (process.env.TELEMETRY_API_KEYS || 'akr-transponder-key-2026,akr-partner-key-gt3')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  const incomingBuf = Buffer.from(trimmedKey, 'utf8');
  let authenticated = false;

  for (const candidate of configuredKeys) {
    const candidateBuf = Buffer.from(candidate, 'utf8');
    if (incomingBuf.length === candidateBuf.length && crypto.timingSafeEqual(incomingBuf, candidateBuf)) {
      authenticated = true;
    }
  }

  if (!authenticated) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: Invalid API key credentials',
    });
  }

  req.apiClient = {
    key: trimmedKey.slice(0, 8) + '...',
    authenticatedAt: new Date().toISOString(),
  };

  next();
};

export default requireApiKey;
