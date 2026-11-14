import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import ExperienceMap from '../components/ExperienceMap.jsx';
import ExperienceCard from '../components/ExperienceCard.jsx';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import useApi from '../hooks/useApi.js';
import { getExperiences } from '../api/experiencesApi.js';
import { CATEGORY_TILES } from '../utils/constants.js';

/**
 * M-1 / M-4: home page with search (R-7), category filter, map with pins (R-16)
 * and the list of experiences, optionally sorted by rating (R-8).
 */
export default function HomePage() {
  const [keyword, setKeyword] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortByRating, setSortByRating] = useState(true);

  const { data: experiences, loading, error } = useApi(
    () => getExperiences({ keyword: search || undefined, category: category || undefined, sortByRating }),
    [search, category, sortByRating],
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(keyword.trim());
  };

  return (
    <main className="page">
      <Header />
      <form className="search" onSubmit={handleSearch}>
        <span aria-hidden="true">🔍</span>
        <input
          placeholder="Search username, experience"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          aria-label="Search"
        />
        {search && <button type="button" className="link-btn" onClick={() => { setKeyword(''); setSearch(''); }}>Clear</button>}
      </form>

      <div className="tiles">
        {CATEGORY_TILES.map((t) => (
          <button
            key={t.value}
            type="button"
            className={`tile ${category === t.value ? 'active' : ''}`}
            style={{ background: t.color }}
            onClick={() => setCategory(category === t.value ? '' : t.value)}
          >
            <span className="tile-icon">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="section-head">
        <h2 className="title">Your PinStory</h2>
        <Link to="/experiences/new" className="btn btn-blue round" title="Add a new experience">＋</Link>
      </div>
      <ExperienceMap experiences={experiences || []} />

      <div className="section-head">
        <h2 className="title">Your Experiences</h2>
        <label className="small toggle">
          <input type="checkbox" checked={sortByRating} onChange={(e) => setSortByRating(e.target.checked)} />
          Best rated first
        </label>
      </div>
      {loading && <Loader />}
      <Message type="error">{error}</Message>
      {!loading && !error && experiences?.length === 0 && (
        <p className="muted">No experiences found. Tap ＋ to add your first one!</p>
      )}
      <div className="list">
        {experiences?.map((exp) => <ExperienceCard key={exp.id} experience={exp} />)}
      </div>
    </main>
  );
}
