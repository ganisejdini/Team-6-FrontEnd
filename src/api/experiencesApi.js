import client from './client.js';

/** GET /categories */
export const getCategories = async () => (await client.get('/categories')).data;

/**
 * GET /experiences - search and list experiences.
 * @param {{keyword?: string, category?: string, ownerID?: string, sortByRating?: boolean}} params
 */
export const getExperiences = async (params = {}) => (await client.get('/experiences', { params })).data;

/** GET /experiences/:id */
export const getExperience = async (id) => (await client.get(`/experiences/${id}`)).data;

/** POST /experiences */
export const createExperience = async (data) => client.post('/experiences', data);

/** PUT /experiences/:id */
export const updateExperience = async (id, data) => client.put(`/experiences/${id}`, data);

/** DELETE /experiences/:id */
export const deleteExperience = async (id) => client.delete(`/experiences/${id}`);

/** POST /experiences/:id/pictures (multipart/form-data) */
export const uploadPicture = async (id, file) => {
  const form = new FormData();
  form.append('pictureFile', file);
  return client.post(`/experiences/${id}/pictures`, form);
};

/** DELETE /pictures/:pictureId */
export const deletePicture = async (pictureId) => client.delete(`/pictures/${pictureId}`);

/** POST /experiences/:id/users - add a mutual follower */
export const addUserToExperience = async (id, userID) => client.post(`/experiences/${id}/users`, { userID });
