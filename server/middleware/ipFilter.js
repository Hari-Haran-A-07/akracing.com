/**
 * Race Director Control Room IP Whitelist Filter Middleware
 */
const normalizeIp = (ip) => {
  if (typeof ip !== 'string') return '';
  const trimmed = ip.trim();
  return trimmed.startsWith('::ffff:') ? trimmed.slice(7) : trimmed;
};

export const ipFilter = (req, res, next) => {
  const allowedIps = (process.env.CONTROL_ROOM_IPS || '127.0.0.1,::1')
    .split(',')
    .map(normalizeIp)
    .filter(Boolean);

  const rawIp = req.ip || req.socket?.remoteAddress || req.connection?.remoteAddress || '';
  const clientIp = normalizeIp(rawIp);

  if (process.env.NODE_ENV === 'production' && !allowedIps.includes(clientIp)) {
    return res.status(403).json({ success: false, message: 'Access forbidden: Control room authorization required' });
  }

  req.normalizedClientIp = clientIp;
  next();
};

export default ipFilter;
