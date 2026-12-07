/**
 * Mutual TLS (mTLS) Certificate Verification Middleware
 * Secures high-speed inter-service communications between akr-polyglot-mesh nodes.
 */
export const verifyMTLSCertificate = (req, res, next) => {
  const clientCert = req.socket?.getPeerCertificate ? req.socket.getPeerCertificate() : null;
  const hasValidCert = Boolean(clientCert && typeof clientCert === 'object' && Object.keys(clientCert).length > 0);
  const socketAuthorized = req.socket?.authorized !== false;

  if (process.env.NODE_ENV === 'production' && (!hasValidCert || !socketAuthorized)) {
    return res.status(403).json({
      success: false,
      message: 'mTLS handshake failed: Peer certificate required for polyglot-mesh connection',
    });
  }

  req.mtlsVerified = true;
  next();
};

export default verifyMTLSCertificate;
