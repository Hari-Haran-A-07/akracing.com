const API_BASE = '/api';

const hasStorage = () => typeof localStorage !== 'undefined';

export const getAuthToken = () => {
  if (!hasStorage()) return null;
  try {
    return localStorage.getItem('akr_auth_token');
  } catch {
    return null;
  }
};

export const setAuthToken = (token) => {
  if (!hasStorage()) return;
  try {
    if (!token) {
      localStorage.removeItem('akr_auth_token');
      return;
    }
    localStorage.setItem('akr_auth_token', String(token));
  } catch {
    // Ignore storage quota/privacy mode failures
  }
};

export const clearAuthToken = () => setAuthToken(null);

export const buildHeaders = (isMultipart = false, extra = {}) => {
  const h = {};
  if (!isMultipart) {
    h['Content-Type'] = 'application/json';
  }
  const token = getAuthToken();
  if (token) {
    h.Authorization = `Bearer ${token}`;
  }
  if (hasStorage()) {
    try {
      const adminKey = localStorage.getItem('akr_admin_key');
      if (adminKey) h['x-admin-key'] = adminKey;
    } catch {
      // Ignore storage read errors
    }
  }
  return { ...h, ...(extra && typeof extra === 'object' ? extra : {}) };
};

export const parseJsonResponse = async (res) => {
  if (!res) throw new Error('No HTTP response received');
  if (res.status === 204) return { success: true, data: null };
  const text = await res.text();
  let payload = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      throw new Error(`Invalid JSON response (${res.status})`);
    }
  }
  if (!res.ok) {
    const err = new Error(payload?.message || `HTTP ${res.status}`);
    err.status = res.status;
    err.payload = payload;
    throw err;
  }
  return payload ?? { success: true };
};

const requestJson = async (path, options = {}) => {
  const res = await fetch(`${API_BASE}${path}`, options);
  return parseJsonResponse(res);
};

export const api = {
  // Driver
  getDriver: () => requestJson('/driver'),
  getDrivers: () => requestJson('/driver/all'),
  getDriverById: (id) => requestJson(`/driver/${encodeURIComponent(id)}`),
  updateDriver: (data) => requestJson('/driver', {
    method: 'PUT',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),

  // Cars
  getCars: () => requestJson('/cars'),
  getCarById: (id) => requestJson(`/cars/${encodeURIComponent(id)}`),
  createCar: (data) => requestJson('/cars', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  updateCar: (id, data) => requestJson(`/cars/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  deleteCar: (id) => requestJson(`/cars/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: buildHeaders(),
  }),

  // Championships
  getChampionships: () => requestJson('/championships'),
  createChampionship: (data) => requestJson('/championships', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),

  // Races & Results
  getRaces: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return requestJson(q ? `/races?${q}` : '/races');
  },
  getResults: () => requestJson('/races/results'),
  createRace: (data) => requestJson('/races', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  createResult: (data) => requestJson('/races/results', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),

  // Telemetry
  getLiveTelemetry: () => requestJson('/telemetry/live'),

  // News
  getNews: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return requestJson(q ? `/news?${q}` : '/news');
  },
  getNewsBySlug: (slug) => requestJson(`/news/${encodeURIComponent(slug)}`),
  createNews: (data) => requestJson('/news', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  deleteNews: (id) => requestJson(`/news/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: buildHeaders(),
  }),

  // Stories
  getStories: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return requestJson(q ? `/stories?${q}` : '/stories');
  },
  getStoryBySlug: (slug) => requestJson(`/stories/${encodeURIComponent(slug)}`),

  // Media
  getMedia: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return requestJson(q ? `/media?${q}` : '/media');
  },
  createMedia: (data) => requestJson('/media', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  deleteMedia: (id) => requestJson(`/media/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: buildHeaders(),
  }),

  // Team
  getTeam: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return requestJson(q ? `/team?${q}` : '/team');
  },
  createTeamMember: (data) => requestJson('/team', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  deleteTeamMember: (id) => requestJson(`/team/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: buildHeaders(),
  }),

  // Partners & Experiences
  getPartners: () => requestJson('/partners'),
  getExperiences: () => requestJson('/experiences'),

  // Shop
  getProducts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return requestJson(q ? `/shop/products?${q}` : '/shop/products');
  },
  getProductBySlug: (slug) => requestJson(`/shop/products/${encodeURIComponent(slug)}`),
  createProduct: (data) => requestJson('/shop/products', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  createOrder: (data) => requestJson('/shop/orders', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(data),
  }),
  getOrders: () => requestJson('/shop/orders', {
    headers: buildHeaders(),
  }),

  // Contact & Newsletter
  sendMessage: (data) => requestJson('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  getMessages: () => requestJson('/contact', {
    headers: buildHeaders(),
  }),
  subscribeNewsletter: (email) => requestJson('/newsletter/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  }),

  // Auth & Admin
  login: (credentials) => requestJson('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  }),
  getAdminMetrics: () => requestJson('/admin/metrics', {
    headers: buildHeaders(),
  }),

  // Polyglot Microservices
  getPolyglotStatus: () => requestJson('/polyglot/status'),
  runPolyglotCode: (language, code = null, params = {}) => requestJson('/polyglot/run', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify({ language, code, params }),
  }),
  executeSqlQuery: (query) => requestJson('/polyglot/sql/query', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify({ query }),
  }),
  getSqlSchema: () => requestJson('/polyglot/sql/schema'),
  predictAiTelemetry: (mode = 'all') => requestJson('/polyglot/ai/predict', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify({ mode }),
  }),
  runMassiveAutomationPipeline: () => requestJson('/polyglot/automation/pipeline', {
    method: 'POST',
    headers: buildHeaders(),
  }),
};
