export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const errCode = Number.isInteger(err?.statusCode) ? err.statusCode : err?.status;
  const statusCode =
    Number.isInteger(errCode) && errCode >= 400 && errCode < 600
      ? errCode
      : (res.statusCode && res.statusCode !== 200 ? res.statusCode : 500);

  const isProd = process.env.NODE_ENV === 'production';
  console.error(`[AKR ERROR] ${req.method} ${req.originalUrl}:`, err?.message || 'Unknown error');

  const safeMessage = isProd && statusCode >= 500
    ? 'Internal Server Error'
    : (err?.message || 'Internal Server Error');

  return res.status(statusCode).json({
    success: false,
    message: safeMessage,
    stack: isProd ? null : (err?.stack || null),
  });
};
