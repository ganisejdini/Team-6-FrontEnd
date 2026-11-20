import apiClient from './client';

/**
 * Login with email and password.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<object>} user data
 */
export const login = async (email, password) => {
  const response = await apiClient.post('/api/auth/login', { email, password });
  return response.data;
};
