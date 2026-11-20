import apiClient from './client';

/**
 * Add a comment to an experience.
 * @param {string} expID
 * @param {object} data – { userID, text, commentID }
 * @returns {Promise<object>}
 */
export const addComment = async (expID, data) => {
  const response = await apiClient.post(`/api/experiences/${expID}/comments`, data);
  return response.data;
};
