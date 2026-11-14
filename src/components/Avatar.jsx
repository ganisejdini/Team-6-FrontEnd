import { initials } from '../utils/formatters.js';

const COLORS = ['#e9a46a', '#7bb3e0', '#9ad3a1', '#d99ad8', '#f2c94c', '#8d9be8'];

/**
 * Round avatar with the user's photo or initials.
 * @param {{user: Object, size?: number}} props
 */
export default function Avatar({ user, size = 40 }) {
  const color = COLORS[(user?.id || '').split('').reduce((s, ch) => s + ch.charCodeAt(0), 0) % COLORS.length];
  const style = { width: size, height: size, fontSize: size * 0.4, background: color };
  if (user?.profilePhoto) {
    return <img className="avatar" style={style} src={user.profilePhoto} alt={user.username} />;
  }
  return <span className="avatar" style={style} title={user?.username}>{initials(user)}</span>;
}
