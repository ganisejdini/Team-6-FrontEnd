import client from './client.js';

/** POST /experiences/:expId/comments */
export const addComment = async (expId, text) => client.post(`/experiences/${expId}/comments`, { text });

/** PUT /comments/:id */
export const updateComment = async (id, text) => client.put(`/comments/${id}`, { text });

/** DELETE /comments/:id */
export const deleteComment = async (id) => client.delete(`/comments/${id}`);
