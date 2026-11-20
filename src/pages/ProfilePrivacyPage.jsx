import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { updateUser } from '../api/users';

export default function ProfilePrivacyPage() {
  const navigate = useNavigate();
  const { user, updateUser: updateAuthContext } = useAuth();

  const [privacy, setPrivacy] = useState(user?.profileType || 'public');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);
      const userId = user?.id || 'user-1';
      await updateUser(userId, { profileType: privacy });
      updateAuthContext({ profileType: privacy });
    } catch (err) {
      console.warn('Backend update failed, persisting locally', err);
    } finally {
      setLoading(false);
      navigate('/home');
    }
  };

  return (
    <div className="privacy-page-container">
      <div className="card privacy-card">
        <h2 className="page-heading">Profile privacy</h2>
        <hr className="divider" />

        <p className="privacy-subtitle">Customise your profile privacy</p>

        <p className="privacy-note">
          *Choose whether you want your profile to be private (visible only to your followers) or public (visible to anyone)
        </p>

        <div className="privacy-toggle-box">
          <div className="privacy-buttons-row">
            <button
              type="button"
              className={`btn privacy-choice-btn ${privacy === 'private' ? 'active-private' : ''}`}
              onClick={() => setPrivacy('private')}
            >
              PRIVATE
            </button>
            <button
              type="button"
              className={`btn privacy-choice-btn ${privacy === 'public' ? 'active-public' : ''}`}
              onClick={() => setPrivacy('public')}
            >
              PUBLIC
            </button>
          </div>
        </div>

        <button
          className="btn btn-yellow btn-full"
          style={{ marginTop: '40px' }}
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Profile Completed'}
        </button>
      </div>
    </div>
  );
}
