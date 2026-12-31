// Centralized API configuration for AKR platform

const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || 'http://localhost:5000/api';

const defaultHeaders = {
  'Content-Type': 'application/json',
};

const getAuthHeaders = () => {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('akr_token') : null;
  return token ? { ...defaultHeaders, Authorization: 'Bearer ' + token } : { ...defaultHeaders };
};

const handleResponse = async (response) => {
  if (response.status === 204) {
    return { success: true };
  }
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = { message: response.statusText || 'API request failed' };
  }
  if (!response.ok) {
    throw new Error(data?.message || 'API request failed');
  }
  return data;
};

export const apiClient = {
  get: async (endpoint) => {
    const response = await fetch(API_BASE_URL + endpoint, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  post: async (endpoint, body) => {
    const response = await fetch(API_BASE_URL + endpoint, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });
    return handleResponse(response);
  },

  put: async (endpoint, body) => {
    const response = await fetch(API_BASE_URL + endpoint, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });
    return handleResponse(response);
  },

  delete: async (endpoint) => {
    const response = await fetch(API_BASE_URL + endpoint, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

export default apiClient;
