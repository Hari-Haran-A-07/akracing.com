/**
 * Granular Dynamic CORS Policy Middleware
 */
const allowedOrigins = [
  /^https?:\/\/localhost(?::\d+)?$/i,
  /^https:\/\/(?:www\.)?ajithkumarracing\.com$/i,
  /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.akracing\.com$/i,
];

export const dynamicCorsPolicy = (req, res, next) => {
  const origin = req.headers?.origin;
  const isAllowedOrigin = typeof origin === 'string' && allowedOrigins.some((regex) => regex.test(origin));

  res.setHeader('Vary', 'Origin');

  if (isAllowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-API-Key, X-Request-ID');
  }

  if (req.method === 'OPTIONS') {
    if (origin && !isAllowedOrigin) {
      return res.status(403).json({ success: false, message: 'CORS origin not allowed' });
    }
    return res.status(204).end();
  }

  next();
};

export default dynamicCorsPolicy;
