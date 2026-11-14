import axios from 'axios';
import { getStoredUserId } from '../utils/storage.js';

/** Base URL of the backend (from .env, default localhost:3001). */
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Shared axios instance. Adds the x-user-id header of the logged-in user
 * and turns backend errors into simple Error objects with the backend message.
 */
const client = axios.create({ baseURL: API_URL });

client.interceptors.request.use((config) => {
  const userId = getStoredUserId();
  if (userId) config.headers['x-user-id'] = userId;
  return config;
});

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message
      || (error.request && !error.response ? 'Cannot reach the server. Is the backend running?' : error.message);
    return Promise.reject(new Error(message));
  },
);

export default client;
