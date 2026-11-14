import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Avatar from '../components/Avatar.jsx';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import useApi from '../hooks/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { addUserToExperience, getExperience } from '../api/experiencesApi.js';
import { getMutualFollowers } from '../api/usersApi.js';

/** M-9 / M-11: search mutual followers and add them to an experience (story S-2, R-13). */
export default function AddUserPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);

  const { data, loading, error: loadError } = useApi(
    async () => {
      const [exp, mutuals] = await Promise.all([getExperience(id), getMutualFollowers(user.id)]);
      return { exp, mutuals };
    },
    [id, user.id],
  );

  if (loading) return <main className="page"><Header /><Loader /></main>;
  if (loadError) return <main className="page"><Header /><Message type="error">{loadError}</Message></main>;

  const { exp, mutuals } = data;
  const available = mutuals.filter((m) => !exp.memberIds.includes(m.id));
  const q = query.trim().toLowerCase();
  const filtered = available.filter((m) => !q || `${m.name} ${m.surname} ${m.username}`.toLowerCase().includes(q));

  const add = async (userId) => {
    setError(null);
    try {
      const res = await addUserToExperience(id, userId);
      navigate(`/experiences/${id}`, { state: { message: res.message } });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <Header />
      <Link to={`/experiences/${id}`} className="link-btn">← {exp.title}</Link>
      <h2 className="title">Users in this experience</h2>
      <div className="search">
        <span aria-hidden="true">🔍</span>
        <input placeholder="Search mutual followers" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search mutual followers" />
      </div>
      {q && filtered.length === 0 && (
        <Message type="error">You cannot add users who you dont follow</Message>
      )}
      <Message type="error">{error}</Message>

      <h3 className="subtitle">Suggestions</h3>
      <div className="suggestions">
        {available.slice(0, 4).map((m) => (
          <button key={m.id} type="button" className={`suggestion ${selected === m.id ? 'active' : ''}`} onClick={() => setSelected(m.id)}>
            <Avatar user={m} size={52} />
            <span>{m.name}</span>
          </button>
        ))}
        {available.length === 0 && <p className="muted">All your mutual followers are already in this experience.</p>}
      </div>

      <h3 className="subtitle">All Mutual Followers</h3>
      <div className="list">
        {filtered.map((m) => (
          <div key={m.id} className="person">
            <Avatar user={m} size={44} />
            <div className="person-info">
              <strong>{m.name} {m.surname}</strong>
              <span className="muted small">@{m.username}</span>
            </div>
            <button type="button" className="btn btn-light small-btn" onClick={() => add(m.id)}>Add</button>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-blue round fab"
        title="Add selected user"
        disabled={!selected}
        onClick={() => add(selected)}
      >
        ✓
      </button>
    </main>
  );
}
