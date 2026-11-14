import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Avatar from '../components/Avatar.jsx';
import StarRating from '../components/StarRating.jsx';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import useApi from '../hooks/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import {
  deleteExperience, deletePicture, getExperience, updateExperience, uploadPicture,
} from '../api/experiencesApi.js';
import { addComment, deleteComment, updateComment } from '../api/commentsApi.js';
import { createReport } from '../api/reportsApi.js';
import { isValidImage } from '../utils/validators.js';
import { capitalize, formatDate } from '../utils/formatters.js';

/**
 * M-6 / M-8 / M-10 / M-12: details of an experience.
 * Description (R-26), pictures (R-1, R-6), users (R-13), rating (R-27),
 * comments (R-4, R-11, R-12), report (R-23), delete (R-12).
 */
export default function ExperienceDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fileInput = useRef(null);
  const { data: exp, loading, error, reload, setData } = useApi(() => getExperience(id), [id]);

  const [description, setDescription] = useState('');
  const [newComment, setNewComment] = useState('');
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState(location.state?.message || null);
  const [actionError, setActionError] = useState(null);

  useEffect(() => { if (exp) setDescription(exp.description || ''); }, [exp]);

  if (loading && !exp) return <main className="page"><Header /><Loader /></main>;
  if (error) return <main className="page"><Header /><Message type="error">{error}</Message><Link to="/home">Back</Link></main>;
  if (!exp) return null;

  const isOwner = exp.ownerId === user.id;
  const isMember = exp.memberIds.includes(user.id);

  /** Runs an action, shows its message and reloads the experience. */
  const act = async (fn, { reloadAfter = true } = {}) => {
    setActionError(null);
    setMessage(null);
    try {
      const res = await fn();
      if (res?.message) setMessage(res.message);
      if (res?.data?.pictures) setData(res.data);
      else if (reloadAfter) await reload();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!isValidImage(file)) {
      setActionError('Invalid file format. Please upload a picture (.jpg or .png).');
      return;
    }
    act(() => uploadPicture(id, file));
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    act(async () => { const r = await addComment(id, newComment); setNewComment(''); return r; });
  };

  const handleReport = () => {
    // eslint-disable-next-line no-alert
    const reason = window.prompt('Why are you reporting this experience?');
    if (reason) act(() => createReport({ reason, experienceId: id }), { reloadAfter: false });
  };

  const handleDelete = async () => {
    // eslint-disable-next-line no-alert
    if (!window.confirm('Delete this experience?')) return;
    try {
      await deleteExperience(id);
      navigate('/home');
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <main className="page">
      <Header />
      <div className="section-head">
        <Link to="/home" className="link-btn">← Home</Link>
        <div className="row">
          {!isOwner && <button type="button" className="link-btn danger" onClick={handleReport}>⚑ Report</button>}
          {isOwner && <button type="button" className="link-btn danger" onClick={handleDelete}>🗑 Delete</button>}
        </div>
      </div>

      <h1 className="title big">{exp.title}</h1>
      <p className="muted">
        📍 {exp.location} · 📅 {formatDate(exp.date)} · <span className="chip">{capitalize(exp.category)}</span>
        {exp.visibility === 'private' && <span className="badge">🔒 Private</span>}
      </p>

      <Message type="success">{message}</Message>
      <Message type="error">{actionError}</Message>

      <section className="panel">
        <h2 className="title">Description</h2>
        {isOwner ? (
          <>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write the description here...." rows={3} />
            {description !== (exp.description || '') && (
              <button type="button" className="btn btn-blue small-btn" onClick={() => act(() => updateExperience(id, { description }))}>Save</button>
            )}
          </>
        ) : (
          <p>{exp.description || <span className="muted">No description yet.</span>}</p>
        )}
      </section>

      <section className="panel">
        <div className="section-head">
          <h2 className="title">Picture</h2>
          {isMember && (
            <button type="button" className="plus-btn" onClick={() => fileInput.current?.click()} title="Add picture">＋</button>
          )}
          <input ref={fileInput} type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" hidden onChange={handleFile} />
        </div>
        {exp.pictures.length === 0 && <p className="muted">No pictures yet.</p>}
        <div className="gallery">
          {exp.pictures.map((p) => (
            <div key={p.id} className="gallery-item">
              <img src={p.url} alt="Experience" />
              {(isOwner || p.uploaderId === user.id) && (
                <button type="button" className="remove" title="Delete picture" onClick={() => act(() => deletePicture(p.id))}>✕</button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <h2 className="title">Users in this experience</h2>
          {isOwner && <Link to={`/experiences/${id}/add-user`} className="btn btn-light small-btn">Add user</Link>}
        </div>
        <div className="row wrap">
          {exp.members.map((m) => (
            <span key={m.id} className="member"><Avatar user={m} size={32} /> {m.name}</span>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2 className="title">Rating</h2>
        <StarRating value={exp.rating} onChange={isOwner ? (n) => act(() => updateExperience(id, { rating: n })) : undefined} />
      </section>

      <section className="panel">
        <h2 className="title">Comment</h2>
        {exp.comments.map((c) => (
          <div key={c.id} className="comment">
            <Avatar user={c.user} size={30} />
            {editing?.id === c.id ? (
              <form
                className="comment-edit"
                onSubmit={(e) => { e.preventDefault(); act(async () => { const r = await updateComment(c.id, editing.text); setEditing(null); return r; }); }}
              >
                <input value={editing.text} onChange={(e) => setEditing({ ...editing, text: e.target.value })} />
                <button type="submit" className="link-btn">Save</button>
                <button type="button" className="link-btn" onClick={() => setEditing(null)}>Cancel</button>
              </form>
            ) : (
              <>
                <span className="comment-text"><strong>{c.user?.name}</strong> {c.text}</span>
                {c.userId === user.id && (
                  <button type="button" className="link-btn" onClick={() => setEditing({ id: c.id, text: c.text })}>Edit</button>
                )}
                {(c.userId === user.id || isOwner) && (
                  <button type="button" className="link-btn danger" onClick={() => act(() => deleteComment(c.id))}>Delete</button>
                )}
              </>
            )}
          </div>
        ))}
        <form className="comment-new" onSubmit={handleAddComment}>
          <input value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Write a comment..." aria-label="New comment" />
          <button type="submit" className="btn btn-blue small-btn">Send</button>
        </form>
      </section>
    </main>
  );
}
