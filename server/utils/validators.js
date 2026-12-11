// Input validation utilities for AKR API

export const validateEmail = (email) => {
  if (typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validateRequired = (fields = [], body = {}) => {
  const missing = [];
  const safeBody = body && typeof body === 'object' ? body : {};

  for (const field of fields) {
    const val = safeBody[field];
    if (val === undefined || val === null || (typeof val === 'string' && val.trim() === '')) {
      missing.push(field);
    }
  }
  return missing;
};

export const sanitizeString = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .trim();
};

export const validatePagination = (query = {}) => {
  const safeQuery = query && typeof query === 'object' ? query : {};
  const page = Math.max(1, parseInt(safeQuery.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(safeQuery.limit, 10) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

export const isValidObjectId = (id) => {
  return typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id);
};
