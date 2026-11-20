import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import UserAvatar from './UserAvatar';

export default function Navbar({ onAddUserClick }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-user" onClick={() => navigate('/personal-info')} title="Profile Information">
        <UserAvatar name={user?.name || 'Katie'} size="40px" />
        <span className="navbar-username">{user?.name || 'Katie'}</span>
      </div>
      <button 
        className="navbar-icon-btn" 
        onClick={onAddUserClick || (() => navigate('/personal-info'))}
        title="Add User"
        aria-label="Add User"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <line x1="20" y1="8" x2="20" y2="14" />
          <line x1="23" y1="11" x2="17" y2="11" />
        </svg>
      </button>
    </header>
  );
}
