const KEY = 'pinstory-user';

/**
 * Reads the stored logged-in user (browser storage may be unavailable).
 * @returns {Object|null}
 */
export const getStoredUser = () => {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/** @returns {string|null} id of the logged-in user */
export const getStoredUserId = () => getStoredUser()?.id || null;

/**
 * Stores (or clears, with null) the logged-in user.
 * @param {Object|null} user
 */
export const setStoredUser = (user) => {
  try {
    if (user) window.localStorage.setItem(KEY, JSON.stringify(user));
    else window.localStorage.removeItem(KEY);
  } catch {
    /* storage not available: keep the user only in memory */
  }
};
