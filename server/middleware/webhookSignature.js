/**
 * Cross-Repository Webhook HMAC Signature Verifier
 * Verifies authenticity of webhook payloads emitted from GitHub repositories and CI runners.
 */
import crypto from 'crypto';

export const verifyWebhookSignature = (secretKey) => {
  return (req, res, next) => {
    const signature = req.headers?.['x-akr-signature'] || req.headers?.['x-hub-signature-256'];
    if (typeof signature !== 'string' || signature.length === 0) {
      return res.status(401).json({ success: false, message: 'Missing webhook signature' });
    }

    const hmac = crypto.createHmac('sha256', secretKey || 'akr-ecosystem-secret-2026');
    const digest = 'sha256=' + hmac.update(JSON.stringify(req.body ?? {})).digest('hex');

    const sigBuf = Buffer.from(signature, 'utf8');
    const digestBuf = Buffer.from(digest, 'utf8');

    if (sigBuf.length !== digestBuf.length || !crypto.timingSafeEqual(sigBuf, digestBuf)) {
      return res.status(403).json({ success: false, message: 'Invalid webhook HMAC signature' });
    }

    next();
  };
};

export default verifyWebhookSignature;
