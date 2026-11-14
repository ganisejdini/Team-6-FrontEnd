import client from './client.js';

/** POST /reports - report an experience or comment */
export const createReport = async (data) => client.post('/reports', data);
