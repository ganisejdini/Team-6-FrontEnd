import apiClient from './client';

/**
 * Get all users.
 * @returns {Promise<object>}
 */
export const getUsers = async () => {
  const response = await apiClient.get('/api/users');
  return response.data;
};

/**
 * Get a single user by ID.
 * @param {string} userID
 * @returns {Promise<object>}
 */
export const getUser = async (userID) => {
  const response = await apiClient.get(`/api/users/${userID}`);
  return response.data;
};

/**
 * Update user profile.
 * @param {string} userID
 * @param {object} data
 * @returns {Promise<object>}
 */
export const updateUser = async (userID, data) => {
  const response = await apiClient.put(`/api/users/${userID}`, data);
  return response.data;
};
