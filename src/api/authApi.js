import client from './client.js';

/**
 * Signs in with email and password (POST /auth/login).
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} the user
 */
export const login = async (email, password) => (await client.post('/auth/login', { email, password })).data;
