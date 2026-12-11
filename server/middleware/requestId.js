// Assigns a unique request ID to every incoming API request for tracing
import { randomUUID } from 'crypto';

const SAFE_REQUEST_ID = /^[a-zA-Z0-9._-]{1,64}$/;

export const requestId = (req, res, next) => {
  const incoming = req.headers?.['x-request-id'];
  const id = typeof incoming === 'string' && SAFE_REQUEST_ID.test(incoming) ? incoming : randomUUID();
  req.requestId = id;
  res.setHeader('X-Request-ID', id);
  next();
};

export default requestId;
