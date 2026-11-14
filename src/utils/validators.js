import { ALLOWED_IMAGE_TYPES } from './constants.js';

/**
 * Validates the "create experience" form (story S-3).
 * @param {{location: string, date: string, category: string}} form
 * @returns {string|null} error message or null
 */
export const validateExperienceForm = ({ location, date, category }) => {
  if (!location?.trim() || !date || !category) return 'Please fill in all fields for your experience!';
  return null;
};

/**
 * Validates the personal information form (story S-4).
 * @param {Object} form
 * @returns {string|null} error message or null
 */
export const validatePersonalInfo = (form) => {
  const checks = [
    ['name', 'Name is required'],
    ['surname', 'Surname is required'],
    ['dateOfBirth', 'Age is required'],
    ['nationality', 'Nationality is required'],
    ['gender', 'Gender is required'],
  ];
  const missing = checks.find(([field]) => !String(form[field] || '').trim());
  return missing ? missing[1] : null;
};

/**
 * True if the file is a .jpg or .png image (story S-1).
 * @param {File} file
 * @returns {boolean}
 */
export const isValidImage = (file) => Boolean(file) && ALLOWED_IMAGE_TYPES.includes(file.type);
