// src/utils/api.js

import axios from 'axios';

const PROD_API_URL = 'https://letscodebrain-project.onrender.com';
const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const resolveBaseURL = () => {
  const raw = String(RAW_BASE_URL || '').trim();
  if (import.meta.env.DEV) {
    if (raw.startsWith('/')) return raw;
    return '/api';
  }
  if (raw) {
    if (raw.startsWith('/')) return raw;
    return raw;
  }
  if (typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname))
    return PROD_API_URL;
  return '/api';
};

const API_URL = resolveBaseURL().replace(/\/+$/, '');

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    let tokens = null;
    try {
      tokens = JSON.parse(localStorage.getItem('tokens'));
    } catch {
      tokens = null;
    }
    if (tokens?.access) config.headers['Authorization'] = `Bearer ${tokens.access}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
