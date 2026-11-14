/**
 * Formats an ISO date as e.g. "Monday 16 March 2026".
 * @param {string} iso
 * @returns {string}
 */
export const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

/**
 * Returns the initials of a user, e.g. "KP".
 * @param {{name?: string, surname?: string, username?: string}} user
 * @returns {string}
 */
export const initials = (user) => {
  if (!user) return '?';
  const a = user.name?.[0] || user.username?.[0] || '?';
  const b = user.surname?.[0] || '';
  return (a + b).toUpperCase();
};

/**
 * Capitalises the first letter.
 * @param {string} s
 * @returns {string}
 */
export const capitalize = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');
