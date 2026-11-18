import axios from 'axios';
export const baseURL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const http = axios.create({ baseURL, timeout: 15000 });
http.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('pin-token');
  if (token) config.headers.Authorization = 'Bearer ' + token;
  return config;
});
/** Return the API payload or an error suitable for inline feedback. */
export async function api(method, url, data) {
  try {
    return (await http.request({ method, url, data })).data?.data;
  } catch (err) {
    if (err.response?.status === 401 && url !== '/sessions')
      window.dispatchEvent(new Event('session-expired'));
    throw new Error(
      err.response?.data?.message ||
        'Cannot reach PinStory. Check the connection and try again.',
    );
  }
}
/** Resolve seed media relative to the backend, retaining uploaded data URLs. */
export function media(url) {
  return new URL(url, new URL(baseURL, location.origin)).href;
}
export function inputData(form) {
  return Object.fromEntries(new FormData(form));
}
