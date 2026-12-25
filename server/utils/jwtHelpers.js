import crypto from 'crypto';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
let jwtLib = null;
try {
  jwtLib = require('jsonwebtoken');
} catch {
  jwtLib = null;
}

const JWT_SECRET = process.env.JWT_SECRET || 'akr_motorsport_super_secure_jwt_secret_2026';

const parseExpirySeconds = (expiresIn) => {
  if (typeof expiresIn === 'number' && Number.isFinite(expiresIn)) return expiresIn;
  if (typeof expiresIn === 'string') {
    const match = /^(\d+)([smhd])$/.exec(expiresIn.trim());
    if (match) {
      const value = Number(match[1]);
      const mult = { s: 1, m: 60, h: 3600, d: 86400 }[match[2]];
      return value * mult;
    }
  }
  return 7 * 86400;
};

export const signToken = (payload, expiresIn = '7d') => {
  if (jwtLib) {
    return jwtLib.sign(payload, JWT_SECRET, { expiresIn });
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const claims = { ...payload, iat: nowSec, exp: nowSec + parseExpirySeconds(expiresIn) };
  const headerB64 = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payloadB64 = Buffer.from(JSON.stringify(claims)).toString('base64url');
  const sigB64 = crypto.createHmac('sha256', JWT_SECRET).update(`${headerB64}.${payloadB64}`).digest('base64url');
  return `${headerB64}.${payloadB64}.${sigB64}`;
};

export const verifyToken = (token) => {
  if (jwtLib) {
    return jwtLib.verify(token, JWT_SECRET);
  }
  if (typeof token !== 'string') throw new Error('Invalid token');
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Malformed JWT');
  const [headerB64, payloadB64, sigB64] = parts;
  const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8'));
  if (header.alg !== 'HS256') throw new Error('Unsupported JWT algorithm');

  const expectedSig = crypto.createHmac('sha256', JWT_SECRET).update(`${headerB64}.${payloadB64}`).digest('base64url');
  const a = Buffer.from(sigB64, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    throw new Error('Invalid token signature');
  }

  const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  if (typeof decoded.exp === 'number' && decoded.exp * 1000 <= Date.now()) {
    throw new Error('Token expired');
  }
  return decoded;
};

export default { signToken, verifyToken };
