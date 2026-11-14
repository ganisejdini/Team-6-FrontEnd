import client from './client.js';

/** GET /users/:id */
export const getUser = async (id) => (await client.get(`/users/${id}`)).data;

/** PUT /users/:id - personal information */
export const updateUser = async (id, data) => client.put(`/users/${id}`, data);

/** PUT /users/:id/profileType */
export const updateProfileType = async (id, profileType) => client.put(`/users/${id}/profileType`, { profileType });

/** GET /users/:id/mutual-followers */
export const getMutualFollowers = async (id) => (await client.get(`/users/${id}/mutual-followers`)).data;
