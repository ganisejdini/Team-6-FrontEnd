import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Message from '../components/Message.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { updateProfileType } from '../api/usersApi.js';

/** M-17: choose a private or public profile (R-22). */
export default function ProfilePrivacyPage() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [choice, setChoice] = useState(user.profileType || 'public');
  const [error, setError] = useState(null);

  const handleComplete = async () => {
    setError(null);
    try {
      const res = await updateProfileType(user.id, choice);
      refreshUser(res.data);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <Header />
      <div className="card center">
        <h2 className="title">Profile privacy</h2>
        <p><strong>Customise your profile privacy</strong></p>
        <p className="muted">*Choose whether you want your profile to be private (visible only to your followers) or public (visible to anyone)</p>
        <div className="row center-row">
          <button type="button" className={`pill pill-green ${choice === 'private' ? 'active' : ''}`} onClick={() => setChoice('private')}>PRIVATE</button>
          <button type="button" className={`pill pill-teal ${choice === 'public' ? 'active' : ''}`} onClick={() => setChoice('public')}>PUBLIC</button>
        </div>
        <Message type="error">{error}</Message>
        <button type="button" className="btn btn-yellow" onClick={handleComplete}>Profile Completed</button>
      </div>
    </main>
  );
}
