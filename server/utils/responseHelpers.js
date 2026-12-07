// Standardized API response utilities for AKR platform

export const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

export const sendError = (res, message = 'An error occurred', statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
  };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};

export const sendPaginated = (res, data, page, limit, total) => {
  const safePage = Math.max(1, parseInt(page, 10) || 1);
  const safeLimit = Math.max(1, parseInt(limit, 10) || 10);
  const safeTotal = Math.max(0, Number(total) || 0);
  const pages = safeTotal === 0 ? 0 : Math.ceil(safeTotal / safeLimit);

  return res.status(200).json({
    success: true,
    data,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total: safeTotal,
      pages,
      hasNext: safePage * safeLimit < safeTotal,
      hasPrev: safePage > 1 && pages > 0,
    },
    timestamp: new Date().toISOString(),
  });
};

export const sendCreated = (res, data, message = 'Resource created successfully') => {
  return sendSuccess(res, data, message, 201);
};

export const sendNoContent = (res) => {
  return res.status(204).end();
};
