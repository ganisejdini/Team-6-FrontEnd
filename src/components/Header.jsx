import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import Avatar from './Avatar.jsx';

/**
 * Top bar with the logged-in user, profile link, theme toggle and logout.
 */
export default function Header() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="header">
      <Link to="/home" className="header-user">
        <Avatar user={user} size={42} />
        <span className="header-name">{user?.name || user?.username}</span>
      </Link>
      <div className="header-actions">
        <button type="button" className="icon-btn" onClick={toggleTheme} title="Light / dark mode">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <Link to="/profile" className="icon-btn" title="Personal information">👤</Link>
        <button
          type="button"
          className="icon-btn"
          title="Sign out"
          onClick={() => { logout(); navigate('/'); }}
        >
          ⎋
        </button>
      </div>
    </header>
  );
}
