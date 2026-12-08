/**
 * Payload Sanitization & Injection Prevention Middleware
 */
const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const sanitizeValue = (val) => {
  if (typeof val === 'string') {
    return val.replace(/[<>]/g, '').trim();
  }
  if (Array.isArray(val)) {
    return val.map(sanitizeValue);
  }
  if (val && typeof val === 'object') {
    const cleanObj = {};
    for (const key of Object.keys(val)) {
      if (DANGEROUS_KEYS.has(key)) continue;
      cleanObj[key] = sanitizeValue(val[key]);
    }
    return cleanObj;
  }
  return val;
};

export const sanitizePayload = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body);
  }
  next();
};

export default sanitizePayload;
