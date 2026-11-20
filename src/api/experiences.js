import apiClient from './client';

/**
 * Fetch all experiences, optionally filtered.
 * @param {object} [params] – query params (keyword, experienceID, sortByRating)
 * @returns {Promise<object>}
 */
export const getExperiences = async (params = {}) => {
  const response = await apiClient.get('/api/experiences', { params });
  return response.data;
};

/**
 * Create a new experience.
 * @param {object} data – { title, location, date, visibility, category }
 * @returns {Promise<object>}
 */
export const createExperience = async (data) => {
  const response = await apiClient.post('/api/experiences', data);
  return response.data;
};

/**
 * Update an experience.
 * @param {string} expID
 * @param {object} data
 * @returns {Promise<object>}
 */
export const updateExperience = async (expID, data) => {
  const response = await apiClient.put(`/api/experiences/${expID}`, data);
  return response.data;
};

/**
 * Delete an experience.
 * @param {string} expID
 * @returns {Promise<object>}
 */
export const deleteExperience = async (expID) => {
  const response = await apiClient.delete(`/api/experiences/${expID}`);
  return response.data;
};

/**
 * Upload a picture to an experience.
 * @param {string} expID
 * @param {object} data – { pictureFile, pictureID }
 * @returns {Promise<object>}
 */
export const addPicture = async (expID, data) => {
  const response = await apiClient.post(`/api/experiences/${expID}/pictures`, data);
  return response.data;
};

/**
 * Add a user to an experience.
 * @param {string} expID
 * @param {string} userID
 * @returns {Promise<object>}
 */
export const addUserToExperience = async (expID, userID) => {
  const response = await apiClient.post(`/api/experiences/${expID}/users`, { userID });
  return response.data;
};
