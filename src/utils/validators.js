/**
 * Validate an email address.
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Validate that a string is not empty.
 * @param {string} value
 * @returns {boolean}
 */
export const isNotEmpty = (value) => {
  return typeof value === 'string' && value.trim().length > 0;
};

/**
 * Validate date format DD/MM/YYYY.
 * @param {string} dateStr
 * @returns {boolean}
 */
export const isValidDate = (dateStr) => {
  return /^\d{2}\/\d{2}\/\d{4}$/.test(dateStr);
};
