// Rate limiting configuration for AKR API endpoints
const rateLimitStore = new Map();

export const createRateLimiter = (options = {}) => {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    maxRequests = 100,
    message = 'Too many requests from this IP, please try again later.',
  } = options;

  return (req, res, next) => {
    const clientIp = req.ip || req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
    const now = Date.now();
    const windowStart = now - windowMs;

    const existing = rateLimitStore.get(clientIp) || [];
    const requests = existing.filter((t) => t > windowStart);

    if (requests.length >= maxRequests) {
      rateLimitStore.set(clientIp, requests);
      const retryAfterSec = Math.max(1, Math.ceil(windowMs / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        success: false,
        message,
        retryAfter: retryAfterSec,
      });
    }

    requests.push(now);
    rateLimitStore.set(clientIp, requests);
    res.setHeader('X-RateLimit-Limit', maxRequests);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, maxRequests - requests.length));
    next();
  };
};

// Cleanup stale entries every 30 minutes without blocking process exit
const cleanupTimer = setInterval(() => {
  const cutoff = Date.now() - 30 * 60 * 1000;
  for (const [ip, times] of rateLimitStore.entries()) {
    const filtered = times.filter((t) => t > cutoff);
    if (filtered.length === 0) rateLimitStore.delete(ip);
    else rateLimitStore.set(ip, filtered);
  }
}, 30 * 60 * 1000);

if (cleanupTimer.unref) {
  cleanupTimer.unref();
}
