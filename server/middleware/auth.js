import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'akr_motorsport_super_secure_jwt_secret_2026';

const constantTimeMatch = (incoming, expected) => {
  if (typeof incoming !== 'string' || typeof expected !== 'string') return false;
  const a = Buffer.from(incoming, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

const verifyHs256JwtFallback = (token, secret) => {
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Invalid JWT format');
  const [headerB64, payloadB64, sigB64] = parts;
  const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8'));
  if (header.alg !== 'HS256') throw new Error('Unsupported JWT algorithm');

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${headerB64}.${payloadB64}`)
    .digest('base64url');
  if (!constantTimeMatch(sigB64, expectedSig)) throw new Error('Invalid signature');

  const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
    throw new Error('Token expired');
  }
  return payload;
};

let cachedVerifyFn = null;
const verifyJwtToken = async (token, secret) => {
  if (!cachedVerifyFn) {
    try {
      const mod = await import('jsonwebtoken');
      const jwtLib = mod.default || mod;
      cachedVerifyFn = (tok, sec) => jwtLib.verify(tok, sec);
    } catch {
      cachedVerifyFn = verifyHs256JwtFallback;
    }
  }
  return cachedVerifyFn(token, secret);
};

export const protect = async (req, res, next) => {
  const authHeader = req.headers?.authorization;
  const adminKeyHeader = req.headers?.['x-admin-key'];
  const expectedAdminKey = process.env.ADMIN_API_KEY || 'akr-admin-2026';

  if (typeof adminKeyHeader === 'string' && constantTimeMatch(adminKeyHeader, expectedAdminKey)) {
    req.user = { id: 'usr-admin', name: 'AKR Race Director', role: 'admin', email: 'admin@ajithkumarracing.com' };
    return next();
  }

  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();

    if (process.env.NODE_ENV !== 'production' && token === 'akr-demo-token') {
      req.user = { id: 'usr-admin', name: 'AKR Race Director', role: 'admin', email: 'admin@ajithkumarracing.com' };
      return next();
    }

    try {
      const decoded = await verifyJwtToken(token, JWT_SECRET);
      req.user = decoded;
      return next();
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
};

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ success: false, message: 'Access denied: Requires Race Director / Admin authorization' });
};
