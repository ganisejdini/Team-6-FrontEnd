import { useState, useEffect } from 'react';
import { getUsers } from '../api/users';
import UserAvatar from './UserAvatar';

export default function AddUserModal({ isOpen, onClose, onAddUser, existingParticipants = [] }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [addedUsers, setAddedUsers] = useState(new Set(existingParticipants));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getUsers()
        .then((res) => {
          if (res?.data) {
            setUsers(res.data);
          }
        })
        .catch((err) => console.error('Failed to load users', err))
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const suggestions = users.slice(0, 4);

  const filteredUsers = users.filter((u) => {
    const full = `${u.name} ${u.surname}`.toLowerCase();
    return full.includes(search.toLowerCase());
  });

  const handleAdd = (userId) => {
    setAddedUsers((prev) => new Set([...prev, userId]));
    onAddUser(userId);
  };

  return (
    <div className="modal-backdrop">
      <div className="add-user-modal">
        <div className="modal-header">
          <h2 className="modal-title">Users in this experience</h2>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Search Input */}
        <div className="search-bar-container" style={{ margin: '12px 0' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search mutual followers"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Suggestions Row */}
        <div className="suggestions-section">
          <div className="suggestions-header">
            <span className="section-title">Suggestions</span>
            <span className="view-all-link">VIEW ALL</span>
          </div>
          <div className="suggestions-avatars-row">
            {suggestions.map((u) => (
              <div 
                key={u.id} 
                className="suggestion-avatar-item"
                onClick={() => handleAdd(u.id)}
              >
                <UserAvatar name={u.name} size="50px" />
                <span className="suggestion-name">{u.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* All Mutual Followers List */}
        <div className="followers-list-section">
          <h3 className="section-title">All Mutual Followers</h3>
          {loading ? (
            <p className="loading-spinner">Loading users...</p>
          ) : (
            <div className="followers-scroll-list">
              {filteredUsers.map((u) => {
                const isAdded = addedUsers.has(u.id);
                return (
                  <div key={u.id} className="follower-row-item">
                    <UserAvatar name={u.name} size="44px" />
                    <div className="follower-info">
                      <span className="follower-fullname">{u.name} {u.surname}</span>
                      <span className="follower-handle">@{u.name.toLowerCase()}_exp</span>
                    </div>
                    <button
                      className={`btn ${isAdded ? 'btn-green' : 'btn-blue'} btn-add-user`}
                      onClick={() => !isAdded && handleAdd(u.id)}
                      disabled={isAdded}
                    >
                      {isAdded ? 'Added' : 'Add'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Done / Checkmark Floating Button */}
        <div className="modal-footer-actions">
          <button className="modal-check-btn" onClick={onClose} title="Done">
            ✓
          </button>
        </div>
      </div>
    </div>
  );
}
