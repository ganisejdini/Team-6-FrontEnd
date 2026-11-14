import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import ExperienceMap from '../components/ExperienceMap.jsx';
import Message from '../components/Message.jsx';
import useApi from '../hooks/useApi.js';
import { createExperience, getCategories } from '../api/experiencesApi.js';
import { validateExperienceForm } from '../utils/validators.js';
import { capitalize } from '../utils/formatters.js';

/** M-2 / M-3: create a new experience (story S-3, R-24, R-25, R-10). */
export default function CreateExperiencePage() {
  const navigate = useNavigate();
  const { data: categories } = useApi(getCategories, []);
  const [form, setForm] = useState({ title: '', location: '', date: '', category: '', visibility: 'public' });
  const [picked, setPicked] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateExperienceForm(form);
    if (validation) {
      setError(validation);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const payload = { ...form, ...(picked ? { lat: picked[0], lng: picked[1] } : {}) };
      const res = await createExperience(payload);
      navigate(`/experiences/${res.data.id}`, { state: { message: res.message } });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page">
      <Header />
      <p className="muted small">Tap on the map to place your pin (optional).</p>
      <ExperienceMap picked={picked} onPick={setPicked} height={180} />
      <h2 className="title">Create new experience</h2>
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Title</label>
        <input id="title" value={form.title} onChange={set('title')} placeholder="e.g. Coffee with friends" />
        <label htmlFor="location">📍 Location</label>
        <textarea id="location" value={form.location} onChange={set('location')} placeholder="e.g. Hipsters, Thessaloniki" rows={2} />
        <label htmlFor="date">📅 Date</label>
        <input id="date" type="date" value={form.date} onChange={set('date')} />
        <label htmlFor="category">Category</label>
        <select id="category" value={form.category} onChange={set('category')}>
          <option value="">Select a category</option>
          {categories?.map((c) => <option key={c} value={c}>{capitalize(c)}</option>)}
        </select>
        <span className="label">Visibility</span>
        <div className="segmented">
          {['public', 'private'].map((v) => (
            <button key={v} type="button" className={form.visibility === v ? 'active' : ''} onClick={() => setForm({ ...form, visibility: v })}>
              {capitalize(v)}
            </button>
          ))}
        </div>
        <Message type="error">{error}</Message>
        <div className="row">
          <button type="submit" className="btn btn-blue" disabled={busy}>{busy ? 'Adding...' : 'Add'}</button>
          <button type="button" className="btn btn-red" onClick={() => navigate('/home')}>Cancel</button>
        </div>
      </form>
    </main>
  );
}
