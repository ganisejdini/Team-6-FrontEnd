import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import InteractiveMap from '../components/InteractiveMap';
import { createExperience } from '../api/experiences';

export default function CreateExperiencePage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('2026-03-16');
  const [category, setCategory] = useState('coffee');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!location.trim() || !date.trim()) {
      setError('Please fill in all fields for your experience!');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        title: title.trim() || `Experience in ${location}`,
        location: location.trim(),
        date: date.trim(),
        category,
        visibility: 'public'
      };

      const res = await createExperience(payload);
      if (res?.data) {
        navigate('/home');
      } else {
        setError(res?.message || 'Failed to create experience');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Error connecting to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-exp-page-container">
      <Navbar />

      <SearchBar value="" onChange={() => {}} />

      {/* Interactive Map view */}
      <div style={{ margin: '0 16px 16px 16px' }}>
        <InteractiveMap experiences={[]} height="160px" zoom={13} />
      </div>

      <div className="card create-exp-card">
        <h2 className="create-exp-heading">Create new experience</h2>

        <form onSubmit={handleSubmit}>
          {/* Location field */}
          <div className="form-row-icon">
            <div className="field-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a237e" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="field-input-box">
              <label className="field-label">Location</label>
              <textarea
                className="input-field location-textarea"
                rows="2"
                placeholder="e.g. Hipsters Cafe, Thessaloniki"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          {/* Date field */}
          <div className="form-row-icon" style={{ marginTop: '16px' }}>
            <div className="field-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a237e" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="field-input-box">
              <label className="field-label">Date</label>
              <input
                type="date"
                className="input-field"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          {/* Category selection */}
          <div className="form-row-icon" style={{ marginTop: '16px' }}>
            <div className="field-icon">
              <span style={{ fontSize: '24px' }}>🏷️</span>
            </div>
            <div className="field-input-box">
              <label className="field-label">Category</label>
              <select
                className="input-field"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="coffee">Coffee</option>
                <option value="activities">Activities</option>
                <option value="sights">Sights</option>
                <option value="restaurants">Restaurants</option>
                <option value="bars">Bars</option>
                <option value="sports">Sports</option>
              </select>
            </div>
          </div>

          {/* Error notification matching Mockup M-3 */}
          {error && (
            <p className="error-text" style={{ textAlign: 'center', marginTop: '16px', fontWeight: 'bold' }}>
              {error}
            </p>
          )}

          {/* Action buttons matching Mockup M-2 */}
          <div className="create-exp-actions">
            <button
              type="submit"
              className="btn btn-blue"
              style={{ flex: 1, marginRight: '10px' }}
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add'}
            </button>
            <button
              type="button"
              className="btn btn-red"
              style={{ flex: 1 }}
              onClick={() => navigate('/home')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
