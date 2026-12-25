/**
 * Payload Compression & Gzip Configuration
 * Configures thresholds and filtering for high-volume API responses.
 */

export const compressionFilter = (req, res) => {
  if (req?.headers?.['x-no-compression']) {
    return false;
  }
  const contentType = typeof res?.getHeader === 'function' ? res.getHeader('Content-Type') : '';
  if (typeof contentType === 'string' && contentType.toLowerCase().includes('text/event-stream')) {
    return false;
  }
  return true;
};

export const compressionConfig = {
  level: 6,
  threshold: 1024, // only compress responses above 1KB
  filter: compressionFilter,
};

export default compressionConfig;
